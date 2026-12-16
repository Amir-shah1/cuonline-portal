// =====================================================================
//  seed-data.js — the demo records uploaded to Firestore.
// ---------------------------------------------------------------------
//  Collections:
//    students        5 docs, ID = "SP24-BCS-018" style roll number
//    library_books   15 shared books (Available / Reserved / Borrowed)
//    portal_config   1 doc "campus_info" (timetable, datesheet, fee office…)
//
//  Grades, SGPA, CGPA and fee balances are COMPUTED by the helpers below
//  from raw marks and amounts, so every number stays consistent.
// =====================================================================

// ---------- Grading helpers (COMSATS-style scale) ----------

const GRADE_SCALE = [
  { min: 95, lg: "A+", gp: 4.0 },
  { min: 85, lg: "A", gp: 4.0 },
  { min: 75, lg: "B+", gp: 3.33 },
  { min: 70, lg: "B", gp: 3.0 },
  { min: 65, lg: "C+", gp: 2.33 },
  { min: 60, lg: "C", gp: 2.0 },
  { min: 55, lg: "D+", gp: 1.33 },
  { min: 50, lg: "D", gp: 1.0 },
  { min: 0, lg: "F", gp: 0 }
];

function gradeFor(marks) {
  return GRADE_SCALE.find(g => marks >= g.min);
}

// Past-semester course lists (code, title, credit hours).
const SEMESTER_COURSES = {
  SP24: {
    title: "Result Semester: Spring 2024",
    courses: [
      ["CSC101", "Applications of Information and Communication Technologies", 3],
      ["CSC102", "Discrete Structures", 3],
      ["HUM104", "Functional English", 3],
      ["HUM112", "Islamic Studies", 2],
      ["HUM122", "Fundamentals of Psychology", 3],
      ["MTH101", "Pre-Calculus I", 3],
      ["PHY124", "Applied Physics", 3]
    ]
  },
  FA24: {
    title: "Result Semester: Fall 2024",
    courses: [
      ["CSC103", "Programming Fundamentals", 4],
      ["EEE241", "Fundamentals of Digital Logic Design", 3],
      ["HUM111", "Islamic and Constitutional Relations", 2],
      ["HUM102", "Report Writing", 2],
      ["MGT200", "Personal Development and Engagement", 2],
      ["MTH262", "Introduction to Statistics", 3],
      ["MTH102", "Pre-Calculus II", 3]
    ]
  },
  SP25: {
    title: "Result Semester: Spring 2025",
    courses: [
      ["CSC211", "Data Structures", 4],
      ["CSC241", "Object Oriented Programming", 4],
      ["CSC270", "Database Systems", 4],
      ["CSC275", "Computer Networks", 3],
      ["MTH105", "Multivariable Calculus", 3]
    ]
  },
  FA25: {
    title: "Result Semester: Fall 2025",
    courses: [
      ["CSC271", "Data Structures & Algorithms", 4],
      ["CSC291", "Software Engineering", 3],
      ["CSC301", "Design and Analysis of Algorithms", 3],
      ["CSC323", "Operating Systems", 3],
      ["CSC336", "Web Technologies", 3]
    ]
  },
  SP26: {
    title: "Result Semester: Spring 2026",
    courses: [
      ["CSC232", "Information Security", 3],
      ["CSC262", "Artificial Intelligence", 3],
      ["CSC325", "Computer Organization and Assembly Language", 3],
      ["CSC412", "Advanced Programming", 3],
      ["CSE305", "Software Requirement Engineering", 3]
    ]
  }
};

// Current semester (Fall 2026) — the same 6th-semester courses for the whole batch.
const CURRENT_COURSES = [
  { code: "AIC354", title: "Machine Learning Fundamentals", credits: "3 (2, 1)", faculty: "Dr. Ahmad Khan", hasLab: true },
  { code: "CSC303", title: "Mobile Application Development", credits: "3 (2, 1)", faculty: "Dr. Jawad Khan", hasLab: true },
  { code: "CSC312", title: "Theory of Automata", credits: "3 (3, 0)", faculty: "Laiba Noor", hasLab: false },
  { code: "CSC365", title: "HCI and Computer Graphics", credits: "3 (2, 1)", faculty: "Faiza Hameed", hasLab: true },
  { code: "EEE341", title: "Introduction to Computer Architecture", credits: "3 (2, 1)", faculty: "Muhammad Aftab", hasLab: true },
  { code: "MTH231", title: "Linear Algebra", credits: "3 (3, 0)", faculty: "Zahoor Muhammad", hasLab: false }
];

// marksBySession: { SP24: [81, 88, null, ...] } — null = Non Credit Course.
function buildResults(marksBySession) {
  const semesters = Object.entries(SEMESTER_COURSES).map(([session, sem]) => {
    const marks = marksBySession[session];
    let points = 0;
    let credits = 0;

    const courses = sem.courses.map(([code, title, credit], i) => {
      const m = marks[i];
      if (m === null) {
        return { code, title, credit, marks: "Non Credit Course", lg: "Non Credit Course", gp: "Non Credit Course" };
      }
      const g = gradeFor(m);
      points += g.gp * credit;
      credits += credit;
      return { code, title, credit, marks: m, lg: g.lg, gp: g.gp };
    });

    const sgpa = credits ? points / credits : 0;
    return {
      session,
      title: sem.title,
      sgpa: Number(sgpa.toFixed(2)),
      status: sgpa >= 2.0 ? "Good" : "Probation",
      creditsEarned: credits,
      qualityPoints: Number(points.toFixed(2)),
      courses
    };
  });

  // Current semester: registered but not graded yet.
  semesters.push({
    session: "FA26",
    title: "Result Semester: Fall 2026",
    sgpa: "-",
    status: "-",
    courses: CURRENT_COURSES.map(c => ({ code: c.code, title: c.title, credit: 3, marks: "-", lg: "-", gp: "-" }))
  });
  return semesters;
}

function computeCgpa(results) {
  const graded = results.filter(s => typeof s.sgpa === "number");
  const points = graded.reduce((sum, s) => sum + s.qualityPoints, 0);
  const credits = graded.reduce((sum, s) => sum + s.creditsEarned, 0);
  return (points / credits).toFixed(2);
}

// rows: [lectures, presents, labPct|null] in CURRENT_COURSES order.
function buildAttendance(rows) {
  return CURRENT_COURSES.map((c, i) => {
    const [lectures, presents, labPct] = rows[i];
    return { code: c.code, lectures, presents, labPct };
  });
}

// ---------- Fee helpers ----------

const SEMESTER_DUES = [
  ["Spring 2024", "SP24-BCS-Prog-Sem-1st", 143150],
  ["Fall 2024", "FA24-BCS-Prog-Sem-2nd", 133000],
  ["Spring 2025", "SP25-BCS-Prog-Sem-3rd", 133000],
  ["Fall 2025", "FA25-BCS-Prog-Sem-4th", 146000],
  ["Spring 2026", "SP26-BCS-Prog-Sem-5th", 146000],
  ["Fall 2026", "FA26-BCS-Prog-Sem-6th", 160500]
];

// overrides: { "Fall 2026": { paid: 100000 } } — anything not listed is fully paid.
function buildFeeHistory(overrides = {}) {
  let carried = 0;
  return SEMESTER_DUES.map(([session, feeType, semDues], i) => {
    const o = overrides[session] || {};
    const prevDues = carried;
    const assistance = o.assistance || 0;
    const owed = prevDues + semDues - assistance;
    const duesPaid = o.paid !== undefined ? o.paid : owed;
    const refund = Math.max(0, duesPaid - owed);
    const balance = Math.max(0, owed - duesPaid);
    carried = balance;
    return {
      sr: i + 1,
      session,
      feeType,
      prevDues,
      semDues,
      assistance,
      assistancePaid: assistance,
      duesPaid,
      refund,
      balance
    };
  });
}

function buildChallans(digits, feeHistory) {
  const challans = [{ sr: 1, session: "SP24", feeType: "Student Semester Fee", appType: "NA", challanNo: `6369${digits}`, status: "Paid" }];
  feeHistory.filter(r => r.balance > 0).forEach(r => {
    challans.push({
      sr: challans.length + 1,
      session: r.feeType.slice(0, 4),
      feeType: "Outstanding Semester Balance",
      appType: "NA",
      challanNo: `7712${digits}${r.sr}`,
      status: `Unpaid — PKR ${r.balance.toLocaleString("en-US")}`
    });
  });
  return challans;
}

function cloSeries(prefix, arrays) {
  return arrays.map((values, i) => ({ clo: `${prefix} ${i + 1}`, values }));
}

// ---------- Student factory ----------

function makeStudent(s) {
  const digits = s.digits;
  const id = `SP24-BCS-${digits}`;
  const results = buildResults(s.marks);
  const feeHistory = buildFeeHistory(s.fees);

  return {
    id,
    data: {
      regNo: `CIIT/${id}/ATD`,
      rollParts: { session: "SP24", program: "BCS", digits },
      password: s.password,
      profile: {
        name: s.name,
        fatherName: s.fatherName,
        program: "BS Computer Science (BCS)",
        section: s.section,
        advisor: s.advisor,
        dob: s.dob,
        cnic: s.cnic,
        cgpa: computeCgpa(results),
        totalRegisteredCourses: 36,
        thesisTitle: "NA",
        standingNote: s.standingNote,
        standingOk: s.standingOk,
        pendingAssignments: s.pendingAssignments,
        examSeat: digits,
        libraryMember: s.library.member,
        libraryStatus: s.library.status,
        libraryCardNo: s.library.cardNo || "",
        contact: s.contact
      },
      courses: CURRENT_COURSES,
      attendance: buildAttendance(s.attendance),
      results,
      obe: {
        ploAttainment: s.obe.plo,
        cloOverall: s.obe.clo,
        currentTheoryClo: cloSeries("CLO", s.obe.theory),
        currentLabClo: cloSeries("Lab CLO", s.obe.lab)
      },
      feeHistory,
      challans: buildChallans(digits, feeHistory),
      scholarships: s.scholarships || [],
      reservedBooks: s.library.reserved || [],
      borrowHistory: s.library.borrowed || [],
      loginHistory: s.loginHistory
    }
  };
}

// ---------- The 5 demo students ----------

export const SEED_STUDENTS = [
  makeStudent({
    digits: "018",
    password: "Amir@018",
    name: "Amir Ali Shah",
    fatherName: "Syed Qaim Ali Shah",
    section: "BCS-6A",
    advisor: "Faiza Hameed",
    dob: "Mar 28, 2004",
    cnic: "13202-4679746-3",
    standingNote: "No Missing Documents / Disciplinary Case",
    standingOk: true,
    pendingAssignments: 3,
    // Strong, consistent student: B+/A grades, high attendance (one 100%).
    marks: {
      SP24: [81, 88, 79, 86, 79, null, 71],
      FA24: [92, 85, 85, 85, 85, 78, null],
      SP25: [89, 85, 81, 81, 72],
      FA25: [84, 87, 85, 85, 86],
      SP26: [85, 78, 72, 87, 85]
    },
    attendance: [[50, 43, 71], [43, 41, 89], [26, 24, null], [52, 48, 96], [48, 42, 77], [30, 30, null]],
    obe: {
      plo: [84, 78, 71, null, null, null, null, 76, 88, 81, null, 79],
      clo: [90, 73.67, 80, 87.25, 73.5, 87.75, 90],
      theory: [[34, 44, 40, 60, 48, 24], [0, 44, 50, 60, 54, 17], [0, 21, 80, 30, 0, 0]],
      lab: [[93, 90, 83, 91], [0, 0, 93, 0]]
    },
    fees: {},
    library: {
      member: true,
      status: "Active",
      cardNo: "LIB-ATD-24-018",
      reserved: [
        { bookId: "978-1119547259", isbn: "978-1119547259", title: "Interaction Design: Beyond Human-Computer Interaction", requestedOn: "2026-12-08", status: "Pending Approval" }
      ],
      borrowed: [
        { isbn: "978-0134092669", title: "Computer Systems: A Programmer's Perspective", issuedOn: "2026-12-01", dueOn: "2026-12-22", returnedOn: "", status: "Issued" },
        { isbn: "978-0465050659", title: "The Design of Everyday Things", issuedOn: "2026-10-05", dueOn: "2026-10-26", returnedOn: "2026-10-20", status: "Returned" }
      ]
    },
    contact: {
      cellPrefix: "0319", cellNumber: "0964392", cellType: "Personal",
      email: "amirshah191623@gmail.com", alternateEmail: "", emergencyContact: "",
      mailingAddress: "Sarban Chowk, Abbottabad", notifySms: true, notifyEmail: true
    },
    loginHistory: [
      { sn: 1, time: "6:13 PM", date: "Monday, Dec 14, 2026", ip: "103.229.190.178" },
      { sn: 2, time: "4:12 PM", date: "Monday, Dec 14, 2026", ip: "103.229.190.178" },
      { sn: 3, time: "12:31 PM", date: "Sunday, Dec 13, 2026", ip: "103.229.190.178" }
    ]
  }),

  makeStudent({
    digits: "034",
    password: "Haider@034",
    name: "Haider Tahir",
    fatherName: "Muhammad Tahir Mehmood",
    section: "BCS-6A",
    advisor: "Faiza Hameed",
    dob: "Jul 11, 2004",
    cnic: "13101-5823914-7",
    standingNote: "Fee balance pending for Fall 2026",
    standingOk: false,
    pendingAssignments: 5,
    // Average student: mid-range attendance (65% / 78% / 88%), C/D grades, one F.
    marks: {
      SP24: [72, 66, 80, 74, 70, null, 58],
      FA24: [76, 61, 78, 82, 70, 52, null],
      SP25: [68, 74, 63, 77, 45],
      FA25: [71, 79, 66, 62, 85],
      SP26: [73, 64, 57, 70, 80]
    },
    attendance: [[50, 39, 80], [43, 28, 62], [26, 23, null], [52, 52, 100], [48, 36, 74], [30, 21, null]],
    obe: {
      plo: [61, 55, 47, null, null, null, null, 58, 70, 44, null, 62],
      clo: [68, 59, 72, 64, 51, 66, 70],
      theory: [[52, 38, 61, 70, 49, 33], [40, 35, 58, 74, 44, 29], [0, 18, 63, 55, 0, 0]],
      lab: [[72, 64, 70, 95], [0, 0, 66, 0]]
    },
    fees: { "Fall 2026": { paid: 100000 } },
    library: { member: false, status: "Not a member" },
    contact: {
      cellPrefix: "0312", cellNumber: "5567321", cellType: "Personal",
      email: "sp24-bcs-034@cuiatd.edu.pk", alternateEmail: "", emergencyContact: "0300-1122334",
      mailingAddress: "Jinnahabad, Abbottabad", notifySms: true, notifyEmail: false
    },
    loginHistory: [
      { sn: 1, time: "9:42 PM", date: "Sunday, Dec 13, 2026", ip: "39.45.112.20" },
      { sn: 2, time: "11:05 AM", date: "Thursday, Dec 10, 2026", ip: "121.52.150.210" }
    ]
  }),

  makeStudent({
    digits: "089",
    password: "Sadeeque@089",
    name: "Sadeeque Malik",
    fatherName: "Abdul Ghafoor Malik",
    section: "BCS-6B",
    advisor: "Dr. Abdul Nasir Khan",
    dob: "Jan 03, 2005",
    cnic: "13101-9034512-1",
    standingNote: "Dean's Honour List — No Disciplinary Case",
    standingOk: true,
    pendingAssignments: 1,
    // Top performer: A/A+ grades, near-perfect attendance, merit scholarship.
    marks: {
      SP24: [96, 91, 88, 90, 80, null, 89],
      FA24: [98, 93, 90, 88, 92, 96, null],
      SP25: [97, 95, 91, 89, 82],
      FA25: [93, 96, 99, 88, 91],
      SP26: [95, 90, 89, 97, 94]
    },
    attendance: [[50, 50, 100], [43, 43, 100], [26, 26, null], [52, 51, 100], [48, 47, 96], [30, 30, null]],
    obe: {
      plo: [96, 93, 90, null, null, null, null, 91, 95, 89, null, 94],
      clo: [97, 94, 92, 96, 90, 95, 98],
      theory: [[88, 92, 95, 90, 87, 91], [85, 90, 93, 94, 89, 88], [0, 86, 97, 92, 0, 0]],
      lab: [[98, 97, 99, 100], [0, 0, 96, 0]]
    },
    fees: {
      "Fall 2025": { assistance: 73000 },
      "Spring 2026": { assistance: 73000 },
      "Fall 2026": { assistance: 80250 }
    },
    scholarships: [
      { sn: 1, scholarship: "CUI Merit Scholarship (Top 5%)", date: "15/09/2026", session: "Fall 2026", fee: "80,250", meal: "0", boarding: "0", stipend: "0", bookAllowance: "0", total: "80,250", chequeNo: "CUI/ATD/MS/2026-089", remarks: "50% tuition waiver for semester GPA 3.9+" },
      { sn: 2, scholarship: "CUI Merit Scholarship (Top 5%)", date: "12/03/2026", session: "Spring 2026", fee: "73,000", meal: "0", boarding: "0", stipend: "0", bookAllowance: "0", total: "73,000", chequeNo: "CUI/ATD/MS/2026-041", remarks: "50% tuition waiver" },
      { sn: 3, scholarship: "CUI Merit Scholarship (Top 5%)", date: "10/10/2025", session: "Fall 2025", fee: "73,000", meal: "0", boarding: "0", stipend: "0", bookAllowance: "0", total: "73,000", chequeNo: "CUI/ATD/MS/2025-112", remarks: "50% tuition waiver" }
    ],
    library: {
      member: true,
      status: "Active",
      cardNo: "LIB-ATD-24-089",
      reserved: [
        { bookId: "978-0134610993", isbn: "978-0134610993", title: "Artificial Intelligence: A Modern Approach", requestedOn: "2026-12-10", status: "Pending Approval" }
      ],
      borrowed: [
        { isbn: "978-0387310732", title: "Pattern Recognition and Machine Learning", issuedOn: "2026-12-03", dueOn: "2026-12-24", returnedOn: "", status: "Issued" },
        { isbn: "978-0262035613", title: "Deep Learning", issuedOn: "2026-11-02", dueOn: "2026-11-23", returnedOn: "2026-11-21", status: "Returned" },
        { isbn: "978-0321982384", title: "Linear Algebra and Its Applications", issuedOn: "2026-09-20", dueOn: "2026-10-11", returnedOn: "2026-10-09", status: "Returned" }
      ]
    },
    contact: {
      cellPrefix: "0345", cellNumber: "9081276", cellType: "Personal",
      email: "sp24-bcs-089@cuiatd.edu.pk", alternateEmail: "", emergencyContact: "0333-5098712",
      mailingAddress: "Supply Bazar, Abbottabad", notifySms: true, notifyEmail: true
    },
    loginHistory: [
      { sn: 1, time: "8:20 AM", date: "Tuesday, Dec 15, 2026", ip: "103.229.190.186" },
      { sn: 2, time: "7:55 PM", date: "Monday, Dec 14, 2026", ip: "103.229.190.186" },
      { sn: 3, time: "10:02 AM", date: "Saturday, Dec 12, 2026", ip: "121.52.150.210" }
    ]
  }),

  makeStudent({
    digits: "042",
    password: "Ayesha@042",
    name: "Ayesha Noor",
    fatherName: "Noor Muhammad Awan",
    section: "BCS-6B",
    advisor: "Dr. Abdul Nasir Khan",
    dob: "Oct 19, 2004",
    cnic: "13101-7741206-8",
    standingNote: "No Missing Documents / Disciplinary Case",
    standingOk: true,
    pendingAssignments: 2,
    // Good student: mixed B/B+/A, one lab under 75%, need-based scholarship, a refund.
    marks: {
      SP24: [85, 79, 90, 88, 82, null, 74],
      FA24: [83, 77, 86, 91, 88, 71, null],
      SP25: [80, 82, 76, 73, 66],
      FA25: [78, 88, 72, 84, 90],
      SP26: [86, 81, 74, 81, 92]
    },
    attendance: [[50, 44, 90], [43, 35, 82], [26, 20, null], [52, 46, 85], [48, 31, 60], [30, 24, null]],
    obe: {
      plo: [78, 72, 66, null, null, null, null, 80, 74, 69, null, 83],
      clo: [82, 77, 70, 85, 68, 79, 84],
      theory: [[70, 66, 59, 78, 52, 61], [64, 71, 55, 82, 48, 58], [0, 60, 62, 75, 0, 0]],
      lab: [[85, 62, 80, 88], [0, 0, 79, 0]]
    },
    fees: {
      "Spring 2025": { paid: 138000 },
      "Spring 2026": { assistance: 25000 },
      "Fall 2026": { assistance: 40000 }
    },
    scholarships: [
      { sn: 1, scholarship: "HEC Need-Based Scholarship", date: "18/09/2026", session: "Fall 2026", fee: "40,000", meal: "0", boarding: "0", stipend: "12,000", bookAllowance: "3,000", total: "55,000", chequeNo: "HEC/ATD/NB/90142", remarks: "Approved by Financial Aid Committee" },
      { sn: 2, scholarship: "HEC Need-Based Scholarship", date: "12/03/2026", session: "Spring 2026", fee: "25,000", meal: "0", boarding: "0", stipend: "12,000", bookAllowance: "3,000", total: "40,000", chequeNo: "HEC/ATD/NB/88412", remarks: "First award" }
    ],
    library: {
      member: true,
      status: "Active",
      cardNo: "LIB-ATD-24-042",
      reserved: [
        { bookId: "978-0078022159", isbn: "978-0078022159", title: "Database System Concepts", requestedOn: "2026-12-11", status: "Pending Approval" }
      ],
      borrowed: [
        { isbn: "978-1259676512", title: "Discrete Mathematics and Its Applications", issuedOn: "2026-11-28", dueOn: "2026-12-19", returnedOn: "", status: "Issued" }
      ]
    },
    contact: {
      cellPrefix: "0331", cellNumber: "4409817", cellType: "Personal",
      email: "sp24-bcs-042@cuiatd.edu.pk", alternateEmail: "", emergencyContact: "0301-7788990",
      mailingAddress: "Mandian, Abbottabad", notifySms: false, notifyEmail: true
    },
    loginHistory: [
      { sn: 1, time: "3:47 PM", date: "Monday, Dec 14, 2026", ip: "39.45.98.14" }
    ]
  }),

  makeStudent({
    digits: "055",
    password: "Bilal@055",
    name: "Bilal Ahmed Khan",
    fatherName: "Ahmed Nawaz Khan",
    section: "BCS-6A",
    advisor: "Faiza Hameed",
    dob: "May 07, 2003",
    cnic: "13101-3365410-5",
    standingNote: "Academic Probation — meet your advisor",
    standingOk: false,
    pendingAssignments: 7,
    // At-risk student: 10% in Linear Algebra but 100% in HCI, F grades, dues outstanding.
    marks: {
      SP24: [66, 48, 70, 72, 61, null, 58],
      FA24: [63, 46, 67, 74, 65, 56, null],
      SP25: [60, 66, 44, 71, 62],
      FA25: [68, 58, 55, 63, 72],
      SP26: [64, 57, 61, 70, 76]
    },
    attendance: [[50, 22, 50], [43, 28, 58], [26, 20, null], [52, 52, 100], [48, 30, 55], [30, 3, null]],
    obe: {
      plo: [46, 39, 31, null, null, null, null, 52, 48, 35, null, 41],
      clo: [52, 41, 47, 55, 38, 49, 58],
      theory: [[30, 45, 22, 81, 36, 12], [25, 40, 18, 77, 31, 8], [0, 33, 15, 70, 0, 0]],
      lab: [[48, 52, 45, 92], [0, 0, 40, 0]]
    },
    fees: {
      "Spring 2026": { paid: 120000 },
      "Fall 2026": { paid: 50000 }
    },
    library: { member: false, status: "Membership expired" },
    contact: {
      cellPrefix: "0300", cellNumber: "6612094", cellType: "Personal",
      email: "sp24-bcs-055@cuiatd.edu.pk", alternateEmail: "", emergencyContact: "",
      mailingAddress: "Kakul Road, Abbottabad", notifySms: true, notifyEmail: true
    },
    loginHistory: [
      { sn: 1, time: "1:15 AM", date: "Wednesday, Dec 09, 2026", ip: "39.45.112.77" }
    ]
  })
];

// ---------- Shared library catalog ----------

function book(isbn, callNo, title, author, category, year, status, holder = "") {
  return {
    id: isbn,
    data: {
      isbn, callNo, title, author, category, year, status,
      reservedBy: status === "Reserved" ? holder : "",
      borrowedBy: status === "Borrowed" ? holder : ""
    }
  };
}

const CS = "Computer Science & IT";
const AI = "Artificial Intelligence & Machine Learning";
const SE = "Software Engineering & HCI";
const NET = "Networks & Security";
const MATH = "Mathematics & Statistics";

export const SEED_BOOKS = [
  book("978-0262046305", "QA76.6 .C662", "Introduction to Algorithms", "Thomas H. Cormen et al.", CS, 2022, "Available"),
  book("978-0134092669", "QA76.5 .B795", "Computer Systems: A Programmer's Perspective", "Randal E. Bryant, David R. O'Hallaron", CS, 2015, "Borrowed", "SP24-BCS-018"),
  book("978-0078022159", "QA76.9 .D3 S5637", "Database System Concepts", "Abraham Silberschatz, Henry F. Korth, S. Sudarshan", CS, 2019, "Reserved", "SP24-BCS-042"),
  book("978-0134610993", "Q335 .R86", "Artificial Intelligence: A Modern Approach", "Stuart Russell, Peter Norvig", AI, 2020, "Reserved", "SP24-BCS-089"),
  book("978-1098125974", "Q325.5 .G47", "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow", "Aurélien Géron", AI, 2022, "Available"),
  book("978-0387310732", "Q327 .B52", "Pattern Recognition and Machine Learning", "Christopher M. Bishop", AI, 2006, "Borrowed", "SP24-BCS-089"),
  book("978-0262035613", "Q325.5 .G66", "Deep Learning", "Ian Goodfellow, Yoshua Bengio, Aaron Courville", AI, 2016, "Available"),
  book("978-0133943030", "QA76.758 .S657", "Software Engineering", "Ian Sommerville", SE, 2015, "Available"),
  book("978-0132350884", "QA76.76 .M37", "Clean Code: A Handbook of Agile Software Craftsmanship", "Robert C. Martin", SE, 2008, "Borrowed", "Faculty"),
  book("978-0465050659", "TS171.4 .N67", "The Design of Everyday Things", "Don Norman", SE, 2013, "Available"),
  book("978-1119547259", "QA76.9 .H85 R64", "Interaction Design: Beyond Human-Computer Interaction", "Yvonne Rogers, Helen Sharp, Jenny Preece", SE, 2019, "Reserved", "SP24-BCS-018"),
  book("978-0136681557", "TK5105.875 .K87", "Computer Networking: A Top-Down Approach", "James F. Kurose, Keith W. Ross", NET, 2021, "Available"),
  book("978-0134444284", "TK5105.59 .S713", "Cryptography and Network Security", "William Stallings", NET, 2016, "Available"),
  book("978-0321982384", "QA184.2 .L39", "Linear Algebra and Its Applications", "David C. Lay", MATH, 2015, "Available"),
  book("978-1259676512", "QA39.3 .R67", "Discrete Mathematics and Its Applications", "Kenneth H. Rosen", MATH, 2018, "Borrowed", "SP24-BCS-042")
];

// ---------- Shared campus configuration ----------

export const SEED_PORTAL_CONFIG = {
  campusName: "COMSATS University Islamabad, Abbottabad Campus",
  attendancePolicy: { minimumPercent: 75, warningPercent: 80 },
  gradingScale: GRADE_SCALE,
  feeContact: {
    officeName: "Accounts & Fee Section — COMSATS University Islamabad, Abbottabad Campus",
    phone: "0992-383591-6",
    email: "accounts.fee@cuiatd.edu.pk"
  },
  scholarshipPrograms: [
    { name: "CUI Merit Scholarship", coverage: "Up to 50%–100% Tuition Fee Waiver", eligibility: "Top semester GPA holders in each batch/section at CUI Abbottabad" },
    { name: "HEC Need-Based Scholarship", coverage: "Tuition Fee + Monthly Stipend", eligibility: "Demonstrated financial need verified by Institutional Scholarship Award Committee" },
    { name: "Prime Minister's Fee Reimbursement / Honhaar", coverage: "Full Tuition Fee Coverage", eligibility: "Eligible domicile & minimum CGPA criteria per government notification" },
    { name: "Kinship / Sibling Fee Concession", coverage: "10%–25% Tuition Fee Rebate", eligibility: "Two or more real brothers/sisters enrolled concurrently at COMSATS University" }
  ],
  timetable: {
    slots: ["09:00 To 10:30", "10:30 To 12:00", "12:00 To 13:30", "13:30 To 15:00", "15:00 To 16:30", "16:30 To 18:00", "18:00 To 19:30", "19:30 To 21:00"],
    // Each class is a map (Firestore does not allow arrays inside arrays).
    days: [
      { day: "Monday", classes: [
        { slot: "13:30 To 15:00", course: "Mobile Application Development", room: "C203(50M)", teacher: "Dr. Jawad Khan" },
        { slot: "15:00 To 16:30", course: "Linear Algebra", room: "C106 (50M)", teacher: "Zahoor Muhammad" }
      ]},
      { day: "Tuesday", classes: [
        { slot: "09:00 To 10:30", course: "HCI and Computer Graphics", room: "S203(60M)", teacher: "Faiza Hameed" },
        { slot: "10:30 To 12:00", course: "Linear Algebra", room: "S203(60M)", teacher: "Zahoor Muhammad" },
        { slot: "12:00 To 13:30", course: "Machine Learning Fundamentals", room: "S107(45M)", teacher: "Dr. Ahmad Khan" },
        { slot: "13:30 To 15:00", course: "Introduction to Computer Architecture", room: "S107(45M)", teacher: "Muhammad Aftab" },
        { slot: "15:00 To 16:30", course: "Introduction to Computer Architecture", room: "S107(45M)", teacher: "Muhammad Aftab" },
        { slot: "16:30 To 18:00", course: "Theory of Automata", room: "S204 (61M)", teacher: "Laiba Noor" }
      ]},
      { day: "Wednesday", classes: [
        { slot: "09:00 To 10:30", course: "Machine Learning Fundamentals", room: "C202 (46M)", teacher: "Dr. Ahmad Khan" },
        { slot: "10:30 To 12:00", course: "Mobile Application Development", room: "S206 (56M)", teacher: "Dr. Jawad Khan" },
        { slot: "15:00 To 16:30", course: "HCI and Computer Graphics", room: "S206 (56M)", teacher: "Faiza Hameed" },
        { slot: "16:30 To 18:00", course: "Theory of Automata", room: "S205 (80M)", teacher: "Laiba Noor" }
      ]},
      { day: "Thursday", classes: [
        { slot: "09:00 To 10:30", course: "Introduction to Computer Architecture", room: "Computer LAB 02 (S-102)(40M)", teacher: "Muhammad Aftab" },
        { slot: "10:30 To 12:00", course: "Introduction to Computer Architecture", room: "Computer LAB 02 (S-102)(40M)", teacher: "Muhammad Aftab" },
        { slot: "15:00 To 16:30", course: "Machine Learning Fundamentals", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Ahmad Khan" },
        { slot: "16:30 To 18:00", course: "Machine Learning Fundamentals", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Ahmad Khan" }
      ]},
      { day: "Friday", classes: [
        { slot: "09:00 To 10:30", course: "HCI and Computer Graphics", room: "Computer LAB 01 (S-108)(50M)", teacher: "Faiza Hameed" },
        { slot: "10:30 To 12:00", course: "HCI and Computer Graphics", room: "Computer LAB 01 (S-108)(50M)", teacher: "Faiza Hameed" },
        { slot: "15:00 To 16:30", course: "Mobile Application Development", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Jawad Khan" },
        { slot: "16:30 To 18:00", course: "Mobile Application Development", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Jawad Khan" }
      ]},
      { day: "Saturday", classes: [] }
    ]
  },
  datesheet: {
    examTitle: "Terminal Examination — Fall 2026",
    examLabel: "Final Exam Entry Coupon Fall 2026",
    note: "Please verify your room assignment and bring your Student E-Card and Exam Entry Coupon.",
    rows: [
      { code: "CSC365", title: "HCI and Computer Graphics", date: "Jan 12, 2027", day: "Tuesday", timing: "09:00 AM – 12:00 PM", room: "S-203 (Main Academic Block)" },
      { code: "MTH231", title: "Linear Algebra", date: "Jan 14, 2027", day: "Thursday", timing: "09:00 AM – 12:00 PM", room: "C-106 (C-Block)" },
      { code: "AIC354", title: "Machine Learning Fundamentals", date: "Jan 16, 2027", day: "Saturday", timing: "09:00 AM – 12:00 PM", room: "S-107 (Main Academic Block)" },
      { code: "EEE341", title: "Introduction to Computer Architecture", date: "Jan 19, 2027", day: "Tuesday", timing: "02:00 PM – 05:00 PM", room: "S-204 (Main Academic Block)" },
      { code: "CSC303", title: "Mobile Application Development", date: "Jan 21, 2027", day: "Thursday", timing: "09:00 AM – 12:00 PM", room: "C-203 (C-Block)" },
      { code: "CSC312", title: "Theory of Automata", date: "Jan 23, 2027", day: "Saturday", timing: "09:00 AM – 12:00 PM", room: "S-205 (Main Academic Block)" }
    ]
  },
  library: {
    filterCategories: ["All Categories", CS, AI, SE, NET, MATH, "General & Reference"],
    filterStatuses: ["All Statuses", "Available", "Reserved", "Borrowed"],
    boardingNote: "Hostel / boarding allotment and accommodation requests are managed through Campus Student Affairs & Boarding Office."
  }
};

// Login cards shown on login.html for quick testing.
export const DEMO_ACCOUNTS = SEED_STUDENTS.map(s => ({
  id: s.id,
  name: s.data.profile.name,
  regNo: s.data.regNo,
  rollParts: s.data.rollParts,
  password: s.data.password,
  cgpa: s.data.profile.cgpa
}));
