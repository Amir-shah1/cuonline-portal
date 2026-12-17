// =====================================================================
//  academic-calendar.js — Fall 2026 semester calendar (notice
//  CUI/ATD/DR(A)/001, 2 September 2026) and the date rules built on it.
// ---------------------------------------------------------------------
//  One file holds the official dates, so the Academic Calendar page and
//  the Faculty Feedback window (Courses & Marks) can never disagree.
//
//  Demo tip: add ?date=YYYY-MM-DD to any page URL to pretend "today" is
//  another day, e.g. courses.html?date=2026-10-15 shows feedback locked.
// =====================================================================

const ACADEMIC_CALENDAR = {
  term: "Fall 2026",
  notice: "CUI/ATD/DR(A)/001",
  issuedOn: "2026-09-02",
  issuedBy: "Jamil Ahmad, Deputy Registrar (A)",
  footnote:
    "If a gazetted holiday falls on a class day, the missed class is held on the next working day. " +
    "The campus may also hold make-up classes on weekends for time lost to holidays, or to complete " +
    "the credit hours required for deficiency courses.",

  // category: deadline (student must act) · academic · exam · result · faculty
  events: [
    { key: "registration",  title: "Registration Week",                                            start: "2026-09-02", end: "2026-09-11", category: "academic" },
    { key: "freeze",        title: "Last Date to Freeze the Semester",                             start: "2026-09-07", category: "deadline" },
    { key: "classes",       title: "Commencement of Classes",                                      start: "2026-09-07", week: 1,  category: "academic" },
    { key: "drop",          title: "Last Date to Drop Courses",                                    start: "2026-10-02", week: 4,  category: "deadline" },
    { key: "marks1",        title: "Marks Due (min. 2 quizzes/assignments, 1 lab assignment)", start: "2026-10-23", week: 7,  category: "faculty" },
    { key: "withdraw",      title: "Last Date to Withdraw from Courses / Semester",                start: "2026-10-23", week: 7,  category: "deadline" },
    { key: "midterm",       title: "Midterm Examination Week",                                     start: "2026-11-02", end: "2026-11-06", week: 9,  category: "exam" },
    { key: "studentWeek",   title: "Student Week",                                                 start: "2026-11-07", end: "2026-11-15", week: 9,  category: "academic" },
    { key: "midMarks",      title: "Midterm Marks Uploaded",                                       start: "2026-11-13", week: 10, category: "faculty" },
    { key: "marks2",        title: "Marks Due (min. 4 quizzes/assignments, 2 lab assignments)", start: "2026-12-21", week: 16, category: "faculty" },
    { key: "result50",      title: "50% Result Notification",                                      start: "2026-12-23", week: 16, category: "result" },
    { key: "fyp",           title: "Submit Final Year Project / Internship Reports",               start: "2026-12-28", week: 16, category: "deadline" },
    { key: "attendanceLock",title: "Last Day of Classes · Attendance Locked",                      start: "2026-12-28", week: 16, category: "deadline" },
    { key: "coupon",        title: "Exam Entry Coupons Issued",                                    start: "2026-12-29", category: "exam" },
    { key: "terminal",      title: "Terminal (Final) Exams Begin",                                 start: "2026-12-30", category: "exam" },
    { key: "finalMarks",    title: "Terminal Exam Marks Uploaded",                                 start: "2027-01-25", category: "faculty" },
    { key: "resultCampus",  title: "Results Declared at Campus",                                   start: "2027-01-28", category: "result" },
    { key: "frn",           title: "Final Result Notification (FRN)",                              start: "2027-02-15", category: "result" }
  ]
};

const PortalCalendar = (() => {
  const DAY = 86400000;

  // "2026-11-07" → local midnight Date (avoids time-zone shifts of new Date("2026-11-07"))
  function parse(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function today() {
    const override = new URLSearchParams(location.search).get("date");
    if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return parse(override);
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function addDays(date, n) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
  }

  function daysBetween(from, to) {
    return Math.round((to - from) / DAY);
  }

  function format(date, opts = { weekday: "short", day: "2-digit", month: "short", year: "numeric" }) {
    return date.toLocaleDateString("en-US", opts);
  }

  function event(key) {
    return ACADEMIC_CALENDAR.events.find(e => e.key === key);
  }

  // past · current (happening today) · upcoming
  function status(ev, now = today()) {
    const start = parse(ev.start);
    const end = parse(ev.end || ev.start);
    if (now > end) return "past";
    if (now >= start) return "current";
    return "upcoming";
  }

  // Week of the semester (classes start = week 1), clamped to 1..16
  function teachingWeek(now = today()) {
    const start = parse(event("classes").start);
    const week = Math.floor(daysBetween(start, now) / 7) + 1;
    return Math.min(Math.max(week, 0), 16);
  }

  // Faculty feedback is open from the day after midterm week ends
  // until the day before terminal exams start.
  function feedbackWindow(now = today()) {
    const opens = addDays(parse(event("midterm").end), 1);
    const closes = addDays(parse(event("terminal").start), -1);
    let state = "open";
    if (now < opens) state = "notYet";
    else if (now > closes) state = "closed";
    return {
      state,
      opens,
      closes,
      daysLeft: daysBetween(now, closes) + 1,   // counts today
      daysUntilOpen: daysBetween(now, opens)
    };
  }

  return { parse, today, addDays, daysBetween, format, event, status, teachingWeek, feedbackWindow };
})();
