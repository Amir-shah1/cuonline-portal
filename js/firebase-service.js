// =====================================================================
//  firebase-service.js — every Firestore read/write the portal makes.
// ---------------------------------------------------------------------
//  The Firebase SDK is loaded with a *dynamic* import, so if the CDN is
//  unreachable (offline lab PC) the pages still open and fall back to
//  js/data.js instead of crashing on a failed static import.
// =====================================================================

import {
  firebaseConfig,
  isFirebaseConfigured,
  FIREBASE_SDK_VERSION,
  COLLECTIONS,
  CAMPUS_DOC_ID
} from "./firebase-config.js";

const SDK_BASE = `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}`;
const REQUEST_TIMEOUT_MS = 8000;

let firestorePromise = null;

// Returns { db, fs } where fs holds the Firestore functions (doc, getDoc, ...).
export function getFirestoreDb() {
  if (!firestorePromise) {
    firestorePromise = (async () => {
      if (!isFirebaseConfigured()) {
        throw new Error("NOT_CONFIGURED");
      }
      const { initializeApp } = await import(`${SDK_BASE}/firebase-app.js`);
      const fs = await import(`${SDK_BASE}/firebase-firestore.js`);
      const app = initializeApp(firebaseConfig);
      return { db: fs.getFirestore(app), fs };
    })();
    // Allow a retry later if the first attempt failed (e.g. no internet).
    firestorePromise.catch(() => { firestorePromise = null; });
  }
  return firestorePromise;
}

// Rejects if Firestore takes too long (offline clients otherwise wait ~10s+).
function withTimeout(promise, ms = REQUEST_TIMEOUT_MS) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("TIMEOUT")), ms))
  ]);
}

// Turns technical errors into one sentence a student can act on.
export function describeFirebaseError(err) {
  const code = err && (err.code || err.message);
  if (code === "NOT_CONFIGURED") return "Firebase keys have not been pasted into js/firebase-config.js yet.";
  if (code === "TIMEOUT") return "Firestore did not respond in time. Check your internet connection.";
  if (code === "permission-denied") return "Firestore rules blocked the request. Make sure the database is in Test mode.";
  if (code === "unavailable") return "Firestore is unreachable (you appear to be offline).";
  return `Firestore error: ${err && err.message ? err.message : err}`;
}

// ---------- Students ----------

// Document IDs look like "SP24-BCS-018" (session-program-digits).
export function buildStudentDocId(session, program, digits) {
  return `${session}-${program}-${String(digits).padStart(3, "0")}`;
}

export async function fetchStudent(studentId) {
  const { db, fs } = await getFirestoreDb();
  const snap = await withTimeout(fs.getDoc(fs.doc(db, COLLECTIONS.students, studentId)));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

export async function countStudents() {
  const { db, fs } = await getFirestoreDb();
  const snap = await withTimeout(fs.getDocs(fs.collection(db, COLLECTIONS.students)));
  return snap.size;
}

// Adds the newest login to the top of the student's loginHistory (max 10).
export async function recordLogin(studentId, previousHistory = []) {
  const { db, fs } = await getFirestoreDb();
  const now = new Date();
  const entry = {
    time: now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    date: now.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "2-digit", year: "numeric" }),
    ip: "Web portal (this device)"
  };
  const history = [entry, ...previousHistory].slice(0, 10).map((row, i) => ({ ...row, sn: i + 1 }));
  await withTimeout(fs.updateDoc(fs.doc(db, COLLECTIONS.students, studentId), { loginHistory: history }));
  return history;
}

// ---------- Shared collections ----------

export async function fetchPortalConfig() {
  const { db, fs } = await getFirestoreDb();
  const snap = await withTimeout(fs.getDoc(fs.doc(db, COLLECTIONS.config, CAMPUS_DOC_ID)));
  return snap.exists() ? snap.data() : null;
}

export async function fetchLibraryBooks() {
  const { db, fs } = await getFirestoreDb();
  const snap = await withTimeout(fs.getDocs(fs.collection(db, COLLECTIONS.books)));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// Reserves a book inside a transaction, so two students can never
// reserve the same copy: the book status and the student's
// reservedBooks list are updated together or not at all.
export async function reserveBook(studentId, bookId) {
  const { db, fs } = await getFirestoreDb();
  const bookRef = fs.doc(db, COLLECTIONS.books, bookId);
  const studentRef = fs.doc(db, COLLECTIONS.students, studentId);

  return withTimeout(fs.runTransaction(db, async (tx) => {
    const bookSnap = await tx.get(bookRef);
    const studentSnap = await tx.get(studentRef);
    if (!bookSnap.exists()) throw new Error("This book no longer exists in the catalog.");
    if (!studentSnap.exists()) throw new Error("Student record not found.");

    const book = bookSnap.data();
    const student = studentSnap.data();
    if (!student.profile || !student.profile.libraryMember) {
      throw new Error("Only active library members can reserve books.");
    }
    if (book.status !== "Available") {
      throw new Error(`"${book.title}" is already ${book.status.toLowerCase()}.`);
    }

    const reservation = {
      bookId,
      isbn: book.isbn,
      title: book.title,
      requestedOn: new Date().toLocaleDateString("en-CA"),
      status: "Pending Approval"
    };
    const reservedBooks = [...(student.reservedBooks || []), reservation];

    tx.update(bookRef, { status: "Reserved", reservedBy: studentId });
    tx.update(studentRef, { reservedBooks });
    return reservedBooks;
  }));
}

// Saves one faculty evaluation. The ratings go to faculty_feedback
// WITHOUT the student's ID (anonymous for teachers); the student's own
// record only remembers which courses are done, so a course cannot be
// rated twice. Both writes succeed together or not at all (batch).
export async function submitFacultyFeedback(studentId, entry) {
  const { db, fs } = await getFirestoreDb();
  const batch = fs.writeBatch(db);
  batch.set(fs.doc(fs.collection(db, COLLECTIONS.feedback)), {
    course: entry.course,
    teacher: entry.teacher,
    term: entry.term,
    ratings: entry.ratings,
    average: entry.average,
    comment: entry.comment,
    submittedOn: new Date().toLocaleDateString("en-CA")
  });
  batch.update(fs.doc(db, COLLECTIONS.students, studentId), {
    feedbackSubmitted: fs.arrayUnion(entry.course)
  });
  return withTimeout(batch.commit());
}
