// =====================================================================
//  seed-firestore.js — uploads the demo data in seed-data.js.
// ---------------------------------------------------------------------
//  Uses ONE writeBatch: all 21 documents (5 students + 15 books +
//  1 config doc) are written together, or none are if something fails.
//  Running it again resets every record to its original demo state.
// =====================================================================

import { getFirestoreDb } from "./firebase-service.js";
import { COLLECTIONS, CAMPUS_DOC_ID } from "./firebase-config.js";
import { SEED_STUDENTS, SEED_BOOKS, SEED_PORTAL_CONFIG } from "./seed-data.js";

export async function seedFirestore() {
  const { db, fs } = await getFirestoreDb();
  const batch = fs.writeBatch(db);

  SEED_STUDENTS.forEach(student => {
    batch.set(fs.doc(db, COLLECTIONS.students, student.id), student.data);
  });

  SEED_BOOKS.forEach(book => {
    batch.set(fs.doc(db, COLLECTIONS.books, book.id), book.data);
  });

  batch.set(fs.doc(db, COLLECTIONS.config, CAMPUS_DOC_ID), {
    ...SEED_PORTAL_CONFIG,
    seededAt: new Date().toISOString()
  });

  await batch.commit();

  return {
    students: SEED_STUDENTS.length,
    books: SEED_BOOKS.length,
    configDocs: 1
  };
}
