// =====================================================================
//  live-sync.js — keeps the cached student record fresh.
// ---------------------------------------------------------------------
//  Each page first renders instantly from the sessionStorage cache
//  (portal-loader.js). This module then re-reads the student document
//  and campus config from Firestore in the background. If anything
//  changed (e.g. you edited a value in the Firebase Console), the cache
//  is updated and the page reloads once to show the new data.
// =====================================================================

import { fetchStudent, fetchPortalConfig } from "./firebase-service.js";

const RELOAD_GUARD_KEY = "cuonline_last_sync_reload";

async function syncActiveStudent() {
  const session = window.PortalSession && window.PortalSession.get();
  if (!session || session.source !== "firestore") return;

  try {
    const [student, config] = await Promise.all([
      fetchStudent(session.studentId),
      fetchPortalConfig()
    ]);
    if (!student) return; // record deleted — keep the cached copy

    const { password, ...safeStudent } = student;
    const changed =
      JSON.stringify(sortKeys(safeStudent)) !== JSON.stringify(sortKeys(session.student)) ||
      JSON.stringify(sortKeys(config)) !== JSON.stringify(sortKeys(session.config));
    if (!changed) return;

    window.PortalSession.save("firestore", student, config);

    // Reload at most once every 10 seconds, so a page can never loop.
    const lastReload = Number(sessionStorage.getItem(RELOAD_GUARD_KEY) || 0);
    if (Date.now() - lastReload > 10000) {
      sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
      window.location.reload();
    }
  } catch (err) {
    // Offline or not configured: the cached copy keeps the page working.
    console.info("[live-sync] Using cached student data:", err.message || err);
  }
}

// Stable key order so two equal objects always stringify the same way.
function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.keys(value).sort().reduce((out, k) => {
      out[k] = sortKeys(value[k]);
      return out;
    }, {});
  }
  return value;
}

syncActiveStudent();
