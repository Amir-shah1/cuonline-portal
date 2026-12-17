// =====================================================================
//  portal-loader.js — turns the signed-in student's Firestore record
//  into the PORTAL_DATA object that every page already renders.
// ---------------------------------------------------------------------
//  Load order on every page:
//    data.js           → default/fallback data (PORTAL_DATA)
//    portal-loader.js  → overlays the active student's data (this file)
//    shell.js          → sidebar + topbar
//    page script       → renders tables/charts from PORTAL_DATA
//
//  At login, the student document and the shared portal_config doc are
//  fetched from Firestore and cached in sessionStorage. This file reads
//  that cache synchronously, so pages render instantly with no flicker.
//  No session (or an offline visit) → data.js is shown unchanged.
// =====================================================================

(function () {
  const SESSION_KEY = "cuonline_session";

  // ---------- Session helpers (used by login.html and shell.js) ----------

  const PortalSession = {
    get() {
      try {
        return JSON.parse(sessionStorage.getItem(SESSION_KEY));
      } catch (err) {
        return null;
      }
    },
    // source: "firestore" (live) or "offline" (local copy of the seed data)
    save(source, student, config) {
      const { password, ...safeStudent } = student; // never cache the password
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        source,
        studentId: student.id,
        student: safeStudent,
        config: config || null,
        savedAt: Date.now()
      }));
    },
    clear() {
      sessionStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem("cuonline_active_roll");
    }
  };
  window.PortalSession = PortalSession;

  // ---------- Small shared utilities (also used by page scripts) ----------

  // Attendance rule used on every page (one place to change it):
  //   80% or more  -> Eligible        (green)
  //   75% to 79%   -> Near eligible   (amber)
  //   below 75%    -> Short           (red)
  const ATTENDANCE_MIN = 80;
  const ATTENDANCE_NEAR = 75;
  const ATTENDANCE_COLORS = { ok: "#15803d", warn: "#d97706", danger: "#b91c1c" };

  function attendanceStatus(pct) {
    if (pct === null || isNaN(pct)) return { label: "—", cls: "text-secondary", icon: "bi-dash-circle", color: "#6c7a8c" };
    if (pct >= ATTENDANCE_MIN) return { label: "Eligible", cls: "att-ok", icon: "bi-check-circle-fill", color: ATTENDANCE_COLORS.ok };
    if (pct >= ATTENDANCE_NEAR) return { label: `Near eligible (< ${ATTENDANCE_MIN}%)`, cls: "att-warn", icon: "bi-exclamation-triangle-fill", color: ATTENDANCE_COLORS.warn };
    return { label: `Short (< ${ATTENDANCE_NEAR}%)`, cls: "att-danger", icon: "bi-x-octagon-fill", color: ATTENDANCE_COLORS.danger };
  }

  function money(n) {
    return Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Student photos in assets/images/, keyed by the 3-digit roll number.
  // Add a student by adding one line. Missing photo → initials are shown.
  const PROFILE_PHOTOS = {
    "018": "assets/images/amir.jpg",
    "034": "assets/images/haider.jpg",
    "042": "assets/images/ayesha.jpg",
    "055": "assets/images/bilal.jpg",
    "089": "assets/images/sadeeque.jpg"
  };
  function photoFor(rollNo) {
    const digits = (String(rollNo).match(/-(\d{3})/) || [])[1];
    return PROFILE_PHOTOS[digits] || null;
  }

  function initials(name) {
    return String(name || "").split(" ").filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  }

  window.PortalUtil = { attendanceStatus, money, photoFor, initials, ATTENDANCE_MIN, ATTENDANCE_NEAR, ATTENDANCE_COLORS };

  // Default label when no one is signed in.
  PORTAL_DATA.dataSource = { mode: "demo", label: "Demo data (js/data.js)" };

  // Courses whose faculty feedback is already submitted (demo mode keeps it in this tab only)
  PORTAL_DATA.feedbackSubmitted = JSON.parse(sessionStorage.getItem("cuonline_demo_feedback") || "[]");

  const session = PortalSession.get();
  if (!session || !session.student) return; // fallback: keep data.js as-is

  applyStudent(session.student, session.config || {});
  PORTAL_DATA.dataSource = session.source === "firestore"
    ? { mode: "live", label: "Live · Cloud Firestore" }
    : { mode: "offline", label: "Offline copy of seed data" };

  // ======================================================================
  //  Mapper: Firestore student document  →  PORTAL_DATA sections
  // ======================================================================

  function applyStudent(st, config) {
    const p = st.profile || {};
    const courses = st.courses || [];
    const attendance = st.attendance || [];
    const results = st.results || [];
    // Below the 80% minimum = barred on the exam entry coupon
    const minAttendance = ATTENDANCE_MIN;
    PORTAL_DATA.feedbackSubmitted = st.feedbackSubmitted || [];

    // Join current courses with their attendance numbers.
    const courseRows = courses.map(c => {
      const a = attendance.find(x => x.code === c.code) || { lectures: 0, presents: 0, labPct: null };
      const pct = a.lectures ? Math.round((a.presents / a.lectures) * 100) : 0;
      return { ...c, ...a, pct };
    });

    // ---- Profile, header & KPIs ----
    const feeRows = st.feeHistory || [];
    const outstanding = feeRows.length ? feeRows[feeRows.length - 1].balance : 0;
    const className = (p.section || "").replace(/^([A-Z]+)-(\d)([A-Z])$/, "$1 $2 $3"); // BCS-6A → BCS 6 A

    Object.assign(PORTAL_DATA.student, {
      name: p.name,
      fatherName: p.fatherName,
      rollNo: st.regNo,
      program: p.program,
      section: p.section,
      advisor: p.advisor,
      dob: p.dob,
      cnic: p.cnic,
      registeredCourses: courseRows.length + 2, // + 2 virtual courses
      totalRegisteredCourses: p.totalRegisteredCourses,
      thesisTitle: p.thesisTitle,
      standingNote: p.standingNote,
      standingOk: p.standingOk !== false
    });

    PORTAL_DATA.kpis = {
      cgpa: p.cgpa,
      pendingAssignments: p.pendingAssignments,
      outstandingDues: `PKR ${money(outstanding)}`
    };

    // ---- Dashboard charts ----
    PORTAL_DATA.overallAttendance = {
      labels: courseRows.map(c => c.code),
      courses: courseRows.map(c => c.title),
      values: courseRows.map(c => c.pct)
    };

    const graded = results.filter(s => typeof s.sgpa === "number");
    PORTAL_DATA.semesterGpa = {
      labels: graded.map(s => s.session),
      values: graded.map(s => s.sgpa)
    };
    PORTAL_DATA.sessionPerformance = {
      sessions: graded.map(s => s.session),
      items: graded.flatMap(s => s.courses
        .filter(c => typeof c.marks === "number")
        .map(c => ({ session: s.session, code: c.code, subject: c.title, score: c.marks })))
    };

    // ---- Result card ----
    const gradeLabels = ["A+", "A", "B+", "B", "C+", "C", "D+", "D", "F", "Non-Credit"];
    const gradeCounts = gradeLabels.map(() => 0);
    results.forEach(s => s.courses.forEach(c => {
      const key = c.lg === "Non Credit Course" ? "Non-Credit" : c.lg;
      const idx = gradeLabels.indexOf(key);
      if (idx >= 0) gradeCounts[idx] += 1;
    }));
    PORTAL_DATA.resultCard = {
      gradeLabels,
      gradeCounts,
      semesters: results.map(s => ({
        title: s.title,
        sgpa: typeof s.sgpa === "number" ? s.sgpa.toFixed(2) : s.sgpa,
        status: s.status,
        courses: s.courses.map(c => ({
          ...c,
          gp: typeof c.gp === "number" ? c.gp.toFixed(2) : c.gp
        }))
      }))
    };

    // ---- Courses & attendance ----
    const cm = PORTAL_DATA.coursesModule;
    const virtualRows = cm.summary.filter(r => r.faculty === "Virtual");
    cm.summary = [
      ...courseRows.map(c => ({
        title: c.title,
        className,
        faculty: c.faculty,
        lectures: c.lectures,
        p: c.presents,
        a: c.lectures - c.presents,
        thyPct: `${c.pct}%`,
        labPct: c.hasLab && c.labPct !== null ? `${c.labPct}%` : "N/A"
      })),
      ...virtualRows
    ].map((row, i) => ({ ...row, sn: i + 1 }));

    const topicTemplate = {};
    Object.entries(cm.proceedingsByCourse).forEach(([title, data]) => {
      topicTemplate[title] = {};
      data.logs.forEach(l => { topicTemplate[title][l.lec] = l.topic; });
    });
    cm.proceedingsByCourse = {};
    courseRows.forEach(c => {
      cm.proceedingsByCourse[c.title] = buildProceedings(c, topicTemplate[c.title] || {});
    });

    // ---- Date sheet & entry coupon ----
    const ds = config.datesheet;
    if (ds) {
      PORTAL_DATA.datesheet.examTitle = ds.examTitle;
      PORTAL_DATA.datesheet.note = ds.note;
      PORTAL_DATA.entryCoupon.examLabel = ds.examLabel;
    }
    const examRows = ds ? ds.rows : PORTAL_DATA.datesheet.rows;
    const barred = code => {
      const c = courseRows.find(x => x.code === code);
      return c && c.pct < minAttendance;
    };

    PORTAL_DATA.datesheet.rows = examRows.map(r => {
      const c = courseRows.find(x => x.code === r.code);
      return {
        ...r,
        credits: c ? c.credits : r.credits,
        seat: barred(r.code) ? "Barred (attendance)" : p.examSeat
      };
    });

    PORTAL_DATA.entryCoupon.sessionHeading = `${st.rollParts.session}-${className.replace(/ \d /, " ")}`;
    PORTAL_DATA.entryCoupon.subjects = examRows.map((r, i) => {
      const c = courseRows.find(x => x.code === r.code) || {};
      const isBarred = barred(r.code);
      return {
        sn: i + 1,
        subject: r.title,
        teacher: c.faculty || "-",
        date: r.date,
        day: r.day.slice(0, 3),
        time: r.timing.split(" –")[0],
        venue: isBarred ? "—" : r.room.split(" ")[0],
        seat: isBarred ? `Barred (${c.pct}% attendance)` : p.examSeat
      };
    });

    // ---- Timetable (Firestore stores classes as a list; pages expect a map by slot) ----
    if (config.timetable) {
      PORTAL_DATA.timetable = {
        slots: config.timetable.slots,
        days: config.timetable.days.map(d => ({
          day: d.day,
          classes: Object.fromEntries(d.classes.map(c => [c.slot, { course: c.course, room: c.room, teacher: c.teacher }]))
        }))
      };
    }

    // ---- OBE ----
    const obe = st.obe;
    if (obe) {
      const om = PORTAL_DATA.obeModule;
      om.currentSemesterClo.theorySeries = obe.currentTheoryClo.map(s => s.values);
      om.currentSemesterClo.labSeries = obe.currentLabClo.map(s => s.values);
      om.semesterWiseClo.overall = obe.cloOverall.map((avg, i) => ({ sn: i + 1, clo: `CLO${i + 1}`, avg }));
      om.ploAchievement.attainment = obe.ploAttainment;
      const below = obe.ploAttainment
        .map((v, i) => ({ plo: `PLO${i + 1}`, v }))
        .filter(x => x.v !== null && x.v < 50);
      om.ploAchievement.below50Note = below.length
        ? `${below.length} PLO(s) below the 50% threshold: ${below.map(x => `${x.plo} (${x.v}%)`).join(", ")}. Please meet your advisor.`
        : "No PLO currently below 50% threshold.";
    }

    // ---- Fee ----
    const fm = PORTAL_DATA.feeModule;
    if (config.feeContact) Object.assign(fm.contact, config.feeContact);
    fm.contact.note = `Contact the Accounts / Fee office with your registration number (${st.regNo}) and Challan No for 1Bill or fee ledger queries.`;
    fm.challans = st.challans || [];
    fm.totalRefundAmount = money(feeRows.reduce((sum, r) => sum + r.refund, 0));
    fm.semesterFeeRows = feeRows.map(r => ({
      sr: r.sr,
      session: r.session,
      feeType: r.feeType,
      prevDues: money(r.prevDues),
      semDues: money(r.semDues),
      assistance: money(r.assistance),
      assistancePaid: money(r.assistancePaid),
      duesPaid: money(r.duesPaid),
      refund: money(r.refund),
      balance: money(r.balance),
      balanceRaw: r.balance
    }));

    // ---- Scholarships ----
    const ssm = PORTAL_DATA.scholarshipSiblingModule;
    ssm.awards = st.scholarships || [];
    if (config.scholarshipPrograms) ssm.availablePrograms = config.scholarshipPrograms;

    // ---- Library (books themselves are loaded live on boarding-library.html) ----
    const bl = PORTAL_DATA.boardingLibraryModule;
    bl.libraryMember = !!p.libraryMember;
    bl.libraryStatus = p.libraryStatus;
    bl.libraryCardNo = p.libraryCardNo;
    bl.initialReservations = st.reservedBooks || [];
    bl.initialBorrowHistory = st.borrowHistory || [];
    if (config.library) {
      bl.filterCategories = config.library.filterCategories;
      bl.filterStatuses = config.library.filterStatuses;
      bl.boardingNote = config.library.boardingNote;
    }

    // ---- Settings ----
    if (p.contact) PORTAL_DATA.settingsModule.profile = { ...p.contact };
    PORTAL_DATA.settingsModule.loginHistory = st.loginHistory || [];

    // ---- Login defaults (quick-fill uses the active student) ----
    PORTAL_DATA.loginModule.defaultDigits = st.rollParts.digits;
  }

  // Builds a lecture-by-lecture log whose P/A counts match the attendance totals.
  function buildProceedings(c, topics) {
    const n = c.lectures;
    const absents = n - c.presents;
    const start = new Date(2026, 8, 8); // Sep 08, 2026 (semester start)
    const spanDays = 87;                // ... to Dec 04, 2026
    const logs = [];

    for (let lec = 1; lec <= n; lec++) {
      // Spread absences evenly through the semester.
      const isAbsent = Math.floor((lec * absents) / n) !== Math.floor(((lec - 1) * absents) / n);
      const date = new Date(start);
      date.setDate(start.getDate() + Math.round(((lec - 1) * spanDays) / Math.max(1, n - 1)));
      logs.push({
        lec,
        date: date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "2-digit", year: "numeric" }),
        topic: topics[lec] || `Lecture ${lec}`,
        status: isAbsent ? "A" : "P"
      });
    }

    return {
      faculty: c.faculty,
      totalClasses: n,
      presents: c.presents,
      absents,
      percentage: c.pct,
      logs: logs.reverse() // newest first, like the original portal
    };
  }
})();
