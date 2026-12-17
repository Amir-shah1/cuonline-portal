// =====================================================================
//  Firebase project configuration
// ---------------------------------------------------------------------
//  1. Firebase Console → Project Overview → Web app (</>) → copy the
//     firebaseConfig object it shows you.
//  2. Paste the values below, replacing every "PASTE_..." placeholder.
//  3. Open login.html and click "Seed Firestore" once to upload the
//     demo students, library books and campus config.
// =====================================================================

export const firebaseConfig = {
  apiKey: "AIzaSyAeDerqM3wYUzPWOOzd8iU629b1tVgu0Rk",
  authDomain: "comsats-cuonline-hci.firebaseapp.com",
  projectId: "comsats-cuonline-hci",
  storageBucket: "comsats-cuonline-hci.firebasestorage.app",
  messagingSenderId: "325421384865",
  appId: "1:325421384865:web:a353870dfd0abcd3ab9ce0",
  measurementId: "G-JBGN8HT8FC" // only used by Analytics, which this portal does not load
};

// Firebase Web SDK version loaded from Google's ESM CDN.
export const FIREBASE_SDK_VERSION = "11.0.2";

// Firestore collection names (kept in one place so they match everywhere).
export const COLLECTIONS = {
  students: "students",
  books: "library_books",
  config: "portal_config",
  feedback: "faculty_feedback"
};

// The shared campus document inside portal_config.
export const CAMPUS_DOC_ID = "campus_info";

// True once real keys have been pasted above.
export function isFirebaseConfigured() {
  return Object.values(firebaseConfig).every(
    value => typeof value === "string" && value.length > 0 && !value.includes("PASTE_")
  );
}
