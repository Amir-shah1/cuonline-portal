const PORTAL_DATA = {
  student: {
    name: "Amir Ali Shah",
    fatherName: "Syed Qaim Ali Shah",
    rollNo: "CIIT/SP24-BCS-018/ATD",
    program: "BS Computer Science (BCS)",
    section: "BCS-6A",
    advisor: "Faiza Hameed",
    dob: "Mar 28, 2004",
    cnic: "13202-4679746-3",
    registeredCourses: 8,
    totalRegisteredCourses: 36,
    thesisTitle: "NA",
    standingNote: "No Missing Documents / Disciplinary Case",
    standingOk: true
  },
  kpis: {
    cgpa: "3.52",
    pendingAssignments: 3,
    outstandingDues: "PKR 0.00"
  },
  overallAttendance: {
    labels: ["AIC354", "CSC303", "CSC312", "CSC365", "EEE341", "MTH231"],
    courses: [
      "Machine Learning Fundamentals",
      "Mobile Application Development",
      "Theory of Automata",
      "HCI and Computer Graphics",
      "Introduction to Computer Architecture",
      "Linear Algebra"
    ],
    values: [86, 95, 92.31, 92.31, 87.5, 91.67]
  },
  sessionPerformance: {
    sessions: ["SP24", "FA24", "SP25", "FA25", "SP26"],
    items: [
      { session: "SP24", code: "CSC101", subject: "Applications of Information and Communication Technologies", score: 85 },
      { session: "SP24", code: "CSC102", subject: "Discrete Structures", score: 85 },
      { session: "SP24", code: "HUM104", subject: "Functional English", score: 64 },
      { session: "SP24", code: "HUM122", subject: "Fundamentals of Psychology", score: 71 },
      { session: "SP24", code: "MTH104", subject: "Calculus and Analytic Geometry", score: 70 },
      { session: "SP24", code: "PHY124", subject: "Applied Physics", score: 69 },

      { session: "FA24", code: "CSC103", subject: "Programming Fundamentals", score: 92 },
      { session: "FA24", code: "EEE241", subject: "Fundamentals of Digital Logic Design", score: 85 },
      { session: "FA24", code: "HUM111", subject: "Islamic and Constitutional Relations", score: 85 },
      { session: "FA24", code: "HUM102", subject: "Report Writing", score: 85 },
      { session: "FA24", code: "MGT200", subject: "Personal Development and Engagement", score: 78 },
      { session: "FA24", code: "MTH262", subject: "Introduction to Statistics", score: 56 },

      { session: "SP25", code: "CSC211", subject: "Data Structures", score: 89 },
      { session: "SP25", code: "CSC241", subject: "Object Oriented Programming", score: 85 },
      { session: "SP25", code: "CSC270", subject: "Database Systems", score: 81 },
      { session: "SP25", code: "CSC275", subject: "Computer Networks", score: 85 },
      { session: "SP25", code: "MTH105", subject: "Multivariable Calculus", score: 52 },

      { session: "FA25", code: "CSC271", subject: "Data Structures & Algorithms", score: 85 },
      { session: "FA25", code: "CSC291", subject: "Software Engineering", score: 90 },
      { session: "FA25", code: "CSC301", subject: "Design and Analysis of Algorithms", score: 87 },
      { session: "FA25", code: "CSC323", subject: "Operating Systems", score: 80 },
      { session: "FA25", code: "CSC336", subject: "Web Technologies", score: 85 },

      { session: "SP26", code: "CSC232", subject: "Information Security", score: 85 },
      { session: "SP26", code: "CSC325", subject: "Computer Organization and Assembly Language", score: 72 },
      { session: "SP26", code: "CSC412", subject: "Advanced Programming", score: 87 },
      { session: "SP26", code: "CSE305", subject: "Software Requirement Engineering", score: 85 },
      { session: "SP26", code: "MTH231", subject: "Linear Algebra", score: 75 },
      { session: "SP26", code: "REP001", subject: "Repeated Course Attempt", score: 26 }
    ]
  },
  semesterGpa: {
    labels: ["SP24", "FA24", "SP25", "FA25", "WS26", "SP26"],
    values: [3.35, 3.63, 3.49, 3.6, 0, 3.48]
  },
  timetable: {
    slots: [
      "09:00 To 10:30",
      "10:30 To 12:00",
      "12:00 To 13:30",
      "13:30 To 15:00",
      "15:00 To 16:30",
      "16:30 To 18:00",
      "18:00 To 19:30",
      "19:30 To 21:00"
    ],
    days: [
      {
        day: "Monday",
        classes: {
          "13:30 To 15:00": { course: "Mobile Application Development", room: "C203(50M)", teacher: "Dr. Jawad Khan" },
          "15:00 To 16:30": { course: "Linear Algebra", room: "C106 (50M)", teacher: "Zahoor Muhammad" }
        }
      },
      {
        day: "Tuesday",
        classes: {
          "09:00 To 10:30": { course: "HCI and Computer Graphics", room: "S203(60M)", teacher: "Faiza Hameed" },
          "10:30 To 12:00": { course: "Linear Algebra", room: "S203(60M)", teacher: "Zahoor Muhammad" },
          "12:00 To 13:30": { course: "Machine Learning Fundamentals", room: "S107(45M)", teacher: "Dr. Ahmad Khan" },
          "13:30 To 15:00": { course: "Introduction to Computer Architecture", room: "S107(45M)", teacher: "Muhammad Aftab" },
          "15:00 To 16:30": { course: "Introduction to Computer Architecture", room: "S107(45M)", teacher: "Muhammad Aftab" },
          "16:30 To 18:00": { course: "Theory of Automata", room: "S204 (61M)", teacher: "Laiba Noor" }
        }
      },
      {
        day: "Wednesday",
        classes: {
          "09:00 To 10:30": { course: "Machine Learning Fundamentals", room: "C202 (46M)", teacher: "Dr. Ahmad Khan" },
          "10:30 To 12:00": { course: "Mobile Application Development", room: "S206 (56M)", teacher: "Dr. Jawad Khan" },
          "15:00 To 16:30": { course: "HCI and Computer Graphics", room: "S206 (56M)", teacher: "Faiza Hameed" },
          "16:30 To 18:00": { course: "Theory of Automata", room: "S205 (80M)", teacher: "Laiba Noor" }
        }
      },
      {
        day: "Thursday",
        classes: {
          "09:00 To 10:30": { course: "Introduction to Computer Architecture", room: "Computer LAB 02 (S-102)(40M)", teacher: "Muhammad Aftab" },
          "10:30 To 12:00": { course: "Introduction to Computer Architecture", room: "Computer LAB 02 (S-102)(40M)", teacher: "Muhammad Aftab" },
          "15:00 To 16:30": { course: "Machine Learning Fundamentals", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Ahmad Khan" },
          "16:30 To 18:00": { course: "Machine Learning Fundamentals", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Ahmad Khan" }
        }
      },
      {
        day: "Friday",
        classes: {
          "09:00 To 10:30": { course: "HCI and Computer Graphics", room: "Computer LAB 01 (S-108)(50M)", teacher: "Faiza Hameed" },
          "10:30 To 12:00": { course: "HCI and Computer Graphics", room: "Computer LAB 01 (S-108)(50M)", teacher: "Faiza Hameed" },
          "15:00 To 16:30": { course: "Mobile Application Development", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Jawad Khan" },
          "16:30 To 18:00": { course: "Mobile Application Development", room: "Computer LAB 11 (S-208) [30M]", teacher: "Dr. Jawad Khan" }
        }
      },
      {
        day: "Saturday",
        classes: {}
      }
    ]
  },
  datesheet: {
    examTitle: "Terminal Examination — Spring / Fall Session",
    note: "Please verify your room assignment and bring your Student E-Card and Exam Entry Coupon.",
    rows: [
      {
        code: "CSC365",
        title: "HCI and Computer Graphics",
        credits: "3 (2, 1)",
        date: "Jan 12, 2027",
        day: "Tuesday",
        timing: "09:00 AM – 12:00 PM",
        room: "S-203 (Main Academic Block)",
        seat: "18"
      },
      {
        code: "MTH231",
        title: "Linear Algebra",
        credits: "3 (3, 0)",
        date: "Jan 14, 2027",
        day: "Thursday",
        timing: "09:00 AM – 12:00 PM",
        room: "C-106 (C-Block)",
        seat: "12"
      },
      {
        code: "AIC354",
        title: "Machine Learning Fundamentals",
        credits: "3 (2, 1)",
        date: "Jan 16, 2027",
        day: "Saturday",
        timing: "09:00 AM – 12:00 PM",
        room: "S-107 (Main Academic Block)",
        seat: "21"
      },
      {
        code: "EEE341",
        title: "Introduction to Computer Architecture",
        credits: "3 (2, 1)",
        date: "Jan 19, 2027",
        day: "Tuesday",
        timing: "02:00 PM – 05:00 PM",
        room: "S-204 (Main Academic Block)",
        seat: "09"
      },
      {
        code: "CSC303",
        title: "Mobile Application Development",
        credits: "3 (2, 1)",
        date: "Jan 21, 2027",
        day: "Thursday",
        timing: "09:00 AM – 12:00 PM",
        room: "C-203 (C-Block)",
        seat: "15"
      },
      {
        code: "CSC312",
        title: "Theory of Automata",
        credits: "3 (3, 0)",
        date: "Jan 23, 2027",
        day: "Saturday",
        timing: "09:00 AM – 12:00 PM",
        room: "S-205 (Main Academic Block)",
        seat: "27"
      }
    ]
  },
  entryCoupon: {
    sessionHeading: "SP24-BCS A",
    examLabel: "Final Exam Entry Coupon Fall 2026",
    subjects: [
      {
        sn: 1,
        subject: "HCI and Computer Graphics",
        teacher: "Faiza Hameed",
        date: "12 Jan 27",
        day: "Tue",
        time: "09:00",
        venue: "S203",
        seat: "18"
      },
      {
        sn: 2,
        subject: "Linear Algebra",
        teacher: "Zahoor Muhammad",
        date: "14 Jan 27",
        day: "Thu",
        time: "09:00",
        venue: "C106",
        seat: "12"
      },
      {
        sn: 3,
        subject: "Machine Learning Fundamentals",
        teacher: "Dr. Ahmad Khan",
        date: "16 Jan 27",
        day: "Sat",
        time: "09:00",
        venue: "S107",
        seat: "21"
      },
      {
        sn: 4,
        subject: "Introduction to Computer Architecture",
        teacher: "Muhammad Aftab",
        date: "19 Jan 27",
        day: "Tue",
        time: "14:00",
        venue: "S204",
        seat: "09"
      },
      {
        sn: 5,
        subject: "Mobile Application Development",
        teacher: "Dr. Jawad Khan",
        date: "21 Jan 27",
        day: "Thu",
        time: "09:00",
        venue: "C203",
        seat: "15"
      },
      {
        sn: 6,
        subject: "Theory of Automata",
        teacher: "Laiba Noor",
        date: "23 Jan 27",
        day: "Sat",
        time: "09:00",
        venue: "S205",
        seat: "27"
      }
    ],
    instructions: [
      "Students are required to print their exam entry coupon and bring a printed copy of the exam entry coupon and original university card along with them to the examination hall/room.",
      "No student will be allowed in the Examination Hall without this Exam Entry Coupon. Display of Student Identity Card is mandatory.",
      "Students must reach the Exam Hall 15 minutes before the start of the paper. No student shall be permitted to enter the examination hall after 30 minutes of start of exams and no student shall be allowed to leave before the expiry of half time.",
      "Students will not be allowed to go to the washrooms during the examination time; hence students are directed to use washrooms before start of examinations.",
      "Mobile phones, smart watches, electronic devices, books, and any other helping material are strictly prohibited in the examination hall. If found in possession of any student during the paper/exam, the devices/gadgets will be confiscated and sent to the Unfair Means Committee.",
      "Students shall leave belongings outside the Examination Hall at their own risk. Any student found in any illegal activity will be dealt with severely as per CUI Rules and Regulations."
    ]
  },
  coursesModule: {
    summary: [
      { sn: 1, title: "HCI and Computer Graphics", className: "BCS 6 A", faculty: "Faiza Hameed", lectures: 52, p: 48, a: 4, thyPct: "88%", labPct: "96%" },
      { sn: 2, title: "Introduction to Computer Architecture", className: "BCS 6 A", faculty: "Muhammad Aftab", lectures: 48, p: 42, a: 6, thyPct: "100%", labPct: "77%" },
      { sn: 3, title: "Linear Algebra", className: "BCS 6 A", faculty: "Zahoor Muhammad", lectures: 12, p: 11, a: 1, thyPct: "92%", labPct: "N/A" },
      { sn: 4, title: "Machine Learning Fundamentals", className: "BCS 6 A", faculty: "Dr. Ahmad Khan", lectures: 50, p: 43, a: 7, thyPct: "97%", labPct: "71%" },
      { sn: 5, title: "Mobile Application Development", className: "BCS 6 A", faculty: "Dr. Jawad Khan", lectures: 43, p: 40, a: 3, thyPct: "96%", labPct: "89%" },
      { sn: 6, title: "Seerah of Holy Prophet S.A.W.", className: "BCS 6 A", faculty: "Virtual", lectures: 0, p: 0, a: 0, thyPct: "N/A", labPct: "N/A" },
      { sn: 7, title: "Theory of Automata", className: "BCS 5 Rep", faculty: "Laiba Noor", lectures: 26, p: 24, a: 2, thyPct: "92%", labPct: "N/A" },
      { sn: 8, title: "Understanding Quran", className: "BCS 7 B", faculty: "Virtual", lectures: 0, p: 0, a: 0, thyPct: "N/A", labPct: "N/A" }
    ],
    proceedingsByCourse: {
      "HCI and Computer Graphics": {
        faculty: "Faiza Hameed",
        totalClasses: 52,
        presents: 48,
        absents: 4,
        percentage: 92,
        logs: [
          { lec: 52, date: "Friday, Dec 04, 2026", topic: "lab task 11", status: "P" },
          { lec: 51, date: "Friday, Dec 04, 2026", topic: "lab task 11", status: "P" },
          { lec: 50, date: "Wednesday, Dec 02, 2026", topic: "A/B testing", status: "P" },
          { lec: 49, date: "Tuesday, Dec 01, 2026", topic: "Analytics", status: "P" },
          { lec: 48, date: "Monday, Nov 30, 2026", topic: "lecture", status: "P" },
          { lec: 47, date: "Friday, Nov 27, 2026", topic: "Lab task 9", status: "P" },
          { lec: 46, date: "Friday, Nov 27, 2026", topic: "Lab task 9", status: "P" },
          { lec: 45, date: "Wednesday, Nov 26, 2026", topic: "Controlled Experiment", status: "P" },
          { lec: 44, date: "Tuesday, Nov 24, 2026", topic: "Evaluation with user", status: "P" },
          { lec: 43, date: "Friday, Nov 20, 2026", topic: "Student Week", status: "P" },
          { lec: 42, date: "Friday, Nov 20, 2026", topic: "Student Week", status: "P" },
          { lec: 41, date: "Wednesday, Nov 18, 2026", topic: "Student Week", status: "P" },
          { lec: 40, date: "Tuesday, Nov 17, 2026", topic: "Student Week", status: "P" },
          { lec: 39, date: "Friday, Nov 13, 2026", topic: "lab task 8", status: "P" },
          { lec: 38, date: "Friday, Nov 13, 2026", topic: "lab task 8", status: "P" },
          { lec: 37, date: "Wednesday, Nov 11, 2026", topic: "Evaluation without Users, Heuristic Evaluation, Cognitive and Walkthrough", status: "A" },
          { lec: 36, date: "Friday, Nov 06, 2026", topic: "Mid Term Exam", status: "P" },
          { lec: 35, date: "Friday, Nov 06, 2026", topic: "Mid Term Exam", status: "P" },
          { lec: 34, date: "Wednesday, Nov 04, 2026", topic: "Mid Term Exam", status: "P" },
          { lec: 33, date: "Tuesday, Nov 03, 2026", topic: "Mid Term Exam", status: "P" },
          { lec: 32, date: "Friday, Oct 30, 2026", topic: "Lab mid", status: "P" },
          { lec: 31, date: "Friday, Oct 30, 2026", topic: "Lab mid", status: "P" },
          { lec: 30, date: "Wednesday, Oct 28, 2026", topic: "Agile UX, Design Patterns, and Data Visualization", status: "A" },
          { lec: 29, date: "Tuesday, Oct 27, 2026", topic: "Prototyping Types & Techniques", status: "P" },
          { lec: 28, date: "Friday, Oct 23, 2026", topic: "lab assignment 1", status: "P" },
          { lec: 27, date: "Friday, Oct 23, 2026", topic: "Lab assignment 1", status: "P" },
          { lec: 26, date: "Wednesday, Oct 21, 2026", topic: "Principles of GUIs, Elements of Visual Design, and User Interface Standards", status: "P" },
          { lec: 25, date: "Tuesday, Oct 20, 2026", topic: "lecture", status: "P" },
          { lec: 24, date: "Friday, Oct 16, 2026", topic: "Lab task 6 and quiz 2", status: "P" },
          { lec: 23, date: "Friday, Oct 16, 2026", topic: "Lab task 6 and quiz 2", status: "P" },
          { lec: 22, date: "Wednesday, Oct 14, 2026", topic: "Scenarios: Writing Scenarios, and Extracting Requirements", status: "P" },
          { lec: 21, date: "Tuesday, Oct 13, 2026", topic: "Personas: Persona Creation, and Types of Personas", status: "A" },
          { lec: 20, date: "Friday, Oct 09, 2026", topic: "lab task 5", status: "P" },
          { lec: 19, date: "Friday, Oct 09, 2026", topic: "lab task 5", status: "P" },
          { lec: 18, date: "Wednesday, Oct 07, 2026", topic: "Quantitative & Qualitative Data, and Analysis of Data", status: "P" },
          { lec: 17, date: "Tuesday, Oct 06, 2026", topic: "Quantitative & Qualitative Data, and Analysis of Data", status: "P" },
          { lec: 16, date: "Friday, Oct 02, 2026", topic: "lab task 4", status: "P" },
          { lec: 15, date: "Friday, Oct 02, 2026", topic: "lab task 4", status: "A" },
          { lec: 14, date: "Wednesday, Sep 30, 2026", topic: "quiz 1", status: "P" },
          { lec: 13, date: "Tuesday, Sep 29, 2026", topic: "Data Gathering Techniques: Interviews, Focus Groups", status: "P" },
          { lec: 12, date: "Friday, Sep 25, 2026", topic: "lab task 3", status: "P" },
          { lec: 11, date: "Friday, Sep 25, 2026", topic: "lab task 3", status: "P" },
          { lec: 10, date: "Wednesday, Sep 23, 2026", topic: "Universal Design: Accessibility and Design for Different Age Groups", status: "P" },
          { lec: 9, date: "Tuesday, Sep 22, 2026", topic: "PACT Analysis: People, Activities, Context, and Technologies", status: "P" },
          { lec: 8, date: "Friday, Sep 18, 2026", topic: "lab task 2", status: "P" },
          { lec: 7, date: "Friday, Sep 18, 2026", topic: "lab task 2", status: "P" },
          { lec: 6, date: "Wednesday, Sep 16, 2026", topic: "Interface Metaphors & Interaction Types, and Paradigms", status: "P" },
          { lec: 5, date: "Tuesday, Sep 15, 2026", topic: "conceptualizing and conceptual models", status: "P" },
          { lec: 4, date: "Friday, Sep 11, 2026", topic: "Lab task 1", status: "P" },
          { lec: 3, date: "Friday, Sep 11, 2026", topic: "lab task 1", status: "P" },
          { lec: 2, date: "Wednesday, Sep 09, 2026", topic: "Usability & User Experience Goals, Process, and Evaluation Measures", status: "P" },
          { lec: 1, date: "Tuesday, Sep 08, 2026", topic: "Introduction to HCI", status: "P" }
        ]
      }
    },
    marksByCourse: {
      "HCI and Computer Graphics (2+1)": {
        faculty: "Faiza Hameed",
        chartLabels: ["Assignment", "Lab Assignment", "MidTerm", "MidTerm Lab", "Quiz"],
        chartValues: [90, 85, 85, 92.5, 76.92],
        quiz: [
          { sn: 1, date: "Oct 07, 2026", topic: "Quiz1", total: 10, obtained: 7, pct: 70 },
          { sn: 2, date: "Oct 21, 2026", topic: "Quiz2", total: 13, obtained: 10, pct: 76.92 },
          { sn: "-", date: "-", topic: "-", total: 23, obtained: 17, pct: 73.91 },
          { sn: "-", date: "-", topic: "Projected Obtained:", total: 15, obtained: 11.09, pct: 73.93 }
        ],
        assignments: [
          { sn: 1, date: "Oct 05, 2026", topic: "Assign1", total: 10, obtained: 8, pct: 80 },
          { sn: 2, date: "Oct 19, 2026", topic: "Assign2", total: 10, obtained: 8, pct: 80 },
          { sn: "-", date: "-", topic: "-", total: 20, obtained: 16, pct: 80 },
          { sn: "-", date: "-", topic: "Projected Obtained:", total: 10, obtained: 8, pct: 80 }
        ],
        midterm: [
          { sn: 1, date: "Nov 02, 2026", topic: "MidTerm", total: 25, obtained: 21.5, pct: 86 },
          { sn: "-", date: "-", topic: "-", total: 25, obtained: 21.5, pct: 86 },
          { sn: "-", date: "-", topic: "Projected Obtained:", total: 25, obtained: 21.5, pct: 86 }
        ],
        labAssignments: [
          { sn: 1, date: "Oct 23, 2026", topic: "LabAssign1", total: 10, obtained: 8.5, pct: 85 },
          { sn: "-", date: "-", topic: "-", total: 10, obtained: 8.5, pct: 85 },
          { sn: "-", date: "-", topic: "Projected Obtained:", total: 25, obtained: 21.25, pct: 85 }
        ],
        midtermLab: [
          { sn: 1, date: "Oct 28, 2026", topic: "MidTerm Lab", total: 20, obtained: 18.5, pct: 92.5 },
          { sn: "-", date: "-", topic: "-", total: 20, obtained: 18.5, pct: 92.5 },
          { sn: "-", date: "-", topic: "Projected Obtained:", total: 25, obtained: 23.13, pct: 92.48 }
        ],
        formula: "Forecast = ((Theory Total / Theorycredits) + (Lab Total / Labcredits)) / ((Theorycredits + Labcredits))"
      }
    }
  },

  coursePortal: {
    pendingAssignments: [
      { sn: 1, course: "HCI and Computer Graphics", title: "Assignment 3 and 4", deadline: "Dec 10 ,2026 23:59" },
      { sn: 2, course: "HCI and Computer Graphics", title: "Assignment 3", deadline: "Dec 09 ,2026 23:59" },
      { sn: 3, course: "Machine Learning Fundamentals", title: "Assignment 3", deadline: "Dec 09 ,2026 23:59" }
    ],
    assignmentsSummary: [
      { sn: 1, course: "HCI and Computer Graphics", title: "Assignment 3 and 4", startDate: "04 Dec,2026", deadline: "Dec 10 ,2026 23:59", submission: "Pending", status: "Open", canSubmit: true },
      { sn: 2, course: "HCI and Computer Graphics", title: "Assignment 3", startDate: "25 Nov,2026", deadline: "Dec 09 ,2026 23:59", submission: "Pending", status: "Open", canSubmit: true },
      { sn: 3, course: "Machine Learning Fundamentals", title: "Assignment 3", startDate: "30 Nov,2026", deadline: "Dec 09 ,2026 23:59", submission: "Pending", status: "Open", canSubmit: true },
      { sn: 4, course: "HCI and Computer Graphics", title: "Lab task 10", startDate: "04 Dec,2026", deadline: "Dec 04 ,2026 12:00", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 5, course: "Introduction to Computer Architecture", title: "lab assignment 02", startDate: "03 Dec,2026", deadline: "Dec 03 ,2026 11:59", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 6, course: "HCI and Computer Graphics", title: "Lab 9", startDate: "27 Nov,2026", deadline: "Nov 27 ,2026 23:59", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 7, course: "Mobile Application Development", title: "Lab Mid term", startDate: "13 Nov,2026", deadline: "Nov 13 ,2026 23:59", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 8, course: "HCI and Computer Graphics", title: "Lab 8", startDate: "13 Nov,2026", deadline: "Nov 13 ,2026 12:00", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 9, course: "HCI and Computer Graphics", title: "Lab Mid", startDate: "30 Oct,2026", deadline: "Oct 30 ,2026 10:00", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 10, course: "Mobile Application Development", title: "Assignment 2", startDate: "19 Oct,2026", deadline: "Oct 23 ,2026 23:59", submission: "NotSubmitted", status: "Closed", canSubmit: false },
      { sn: 11, course: "HCI and Computer Graphics", title: "Lab Assignment 1", startDate: "23 Oct,2026", deadline: "Oct 23 ,2026 12:00", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 12, course: "Theory of Automata", title: "Assignment 2", startDate: "18 Oct,2026", deadline: "Oct 20 ,2026 23:59", submission: "NotSubmitted", status: "Closed", canSubmit: false },
      { sn: 13, course: "HCI and Computer Graphics", title: "Assignment 2", startDate: "12 Oct,2026", deadline: "Oct 19 ,2026 23:59", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 14, course: "Mobile Application Development", title: "Assignment 1", startDate: "15 Oct,2026", deadline: "Oct 19 ,2026 23:59", submission: "NotSubmitted", status: "Closed", canSubmit: false },
      { sn: 15, course: "HCI and Computer Graphics", title: "Lab task 6", startDate: "16 Oct,2026", deadline: "Oct 16 ,2026 12:00", submission: "NotSubmitted", status: "Closed", canSubmit: false },
      { sn: 16, course: "Machine Learning Fundamentals", title: "Assignment 2", startDate: "05 Oct,2026", deadline: "Oct 14 ,2026 23:59", submission: "NotSubmitted", status: "Closed", canSubmit: false },
      { sn: 17, course: "Machine Learning Fundamentals", title: "Assignment 1", startDate: "01 Oct,2026", deadline: "Oct 14 ,2026 23:59", submission: "NotSubmitted", status: "Closed", canSubmit: false },
      { sn: 18, course: "HCI and Computer Graphics", title: "Lab task 5", startDate: "09 Oct,2026", deadline: "Oct 09 ,2026 23:55", submission: "NotSubmitted", status: "Closed", canSubmit: false },
      { sn: 19, course: "Theory of Automata", title: "Assignment 1", startDate: "05 Oct,2026", deadline: "Oct 07 ,2026 23:59", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 20, course: "HCI and Computer Graphics", title: "Assignment 1", startDate: "28 Sep,2026", deadline: "Oct 05 ,2026 23:59", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 21, course: "HCI and Computer Graphics", title: "Lab task 4", startDate: "02 Oct,2026", deadline: "Oct 02 ,2026 12:00", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 22, course: "HCI and Computer Graphics", title: "lab task 3", startDate: "25 Sep,2026", deadline: "Sep 25 ,2026 23:55", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 23, course: "Introduction to Computer Architecture", title: "Lab Assignment 01", startDate: "17 Sep,2026", deadline: "Sep 21 ,2026 23:59", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 24, course: "HCI and Computer Graphics", title: "lab task 2", startDate: "18 Sep,2026", deadline: "Sep 18 ,2026 12:00", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 25, course: "HCI and Computer Graphics", title: "Lab task 1", startDate: "11 Sep,2026", deadline: "Sep 11 ,2026 12:00", submission: "Submitted", status: "Closed", canSubmit: true },
      { sn: 26, course: "Introduction to Computer Architecture", title: "lab task 1", startDate: "10 Sep,2026", deadline: "Sep 10 ,2026 11:59", submission: "Submitted", status: "Closed", canSubmit: true }
    ],
    contentsByCourse: {
      "Machine Learning Fundamentals": [
        { sn: 1, title: "K-means clustering", desc: "K-means clustering", date: "07 Dec,2026" },
        { sn: 2, title: "Lab: Ensemble Learning", desc: "Lab: Ensemble Learning", date: "03 Dec,2026" },
        { sn: 3, title: "Practice Questions SVM, Naive Bayes and Ensemble Learning", desc: "Practice Questions SVM, Naive Bayes and Ensemble Learning", date: "30 Nov,2026" },
        { sn: 4, title: "Ensemble Learning (Slides)", desc: "Ensemble Learning (Slides)", date: "30 Nov,2026" },
        { sn: 5, title: "Ensemble Learning (Notes)", desc: "Ensemble Learning (Notes)", date: "30 Nov,2026" },
        { sn: 6, title: "SVM Lecture-notes", desc: "SVM Lecture-notes", date: "25 Nov,2026" },
        { sn: 7, title: "SVM Lecture-Slides", desc: "SVM Lecture-Slides", date: "25 Nov,2026" },
        { sn: 8, title: "Naive Bayes Classification", desc: "Naive Bayes Classification", date: "11 Nov,2026" },
        { sn: 9, title: "Practice Questions: KNN+DT+EvalMetrics", desc: "Practice Questions: KNN+DT+EvalMetrics", date: "31 Oct,2026" },
        { sn: 10, title: "Lab MidExam Preparation Materials", desc: "Lab MidExam Preparation Materials", date: "29 Oct,2026" },
        { sn: 11, title: "Decision Trees (Regression)", desc: "Decision Trees (Regression)", date: "26 Oct,2026" },
        { sn: 12, title: "Decision Trees (Classification)", desc: "Decision Trees (Classification)", date: "26 Oct,2026" },
        { sn: 13, title: "K-NN", desc: "K-NN", date: "14 Oct,2026" },
        { sn: 14, title: "Performance Metrics for classification and regression", desc: "Performance Metrics for classification and regression", date: "12 Oct,2026" },
        { sn: 15, title: "Lab: ANN", desc: "Lab: ANN", date: "06 Oct,2026" },
        { sn: 16, title: "Neural Networks", desc: "Neural Networks", date: "05 Oct,2026" },
        { sn: 17, title: "Lab: Logistic Regression", desc: "Lab: Logistic Regression", date: "01 Oct,2026" },
        { sn: 18, title: "Practice Questions: Linear and Logistic Regression", desc: "Practice Questions: Linear and Logistic Regression", date: "01 Oct,2026" },
        { sn: 19, title: "Course Outlines", desc: "Course Outlines", date: "01 Oct,2026" },
        { sn: 20, title: "Regularization", desc: "Regularization", date: "23 Sep,2026" },
        { sn: 21, title: "Logistic Regression", desc: "Logistic Regression", date: "21 Sep,2026" },
        { sn: 22, title: "Lab: Regression", desc: "Lab: Regression", date: "17 Sep,2026" },
        { sn: 23, title: "Multi-variables linear regression", desc: "Multi-variables linear regression", date: "16 Sep,2026" },
        { sn: 24, title: "One variable linear regression", desc: "One variable linear regression", date: "16 Sep,2026" },
        { sn: 25, title: "Introduction to ML, types, applications and challenges", desc: "Introduction to ML, types, applications and challenges", date: "15 Sep,2026" },
        { sn: 26, title: "Python Tutorial", desc: "https://www.w3schools.com/python/", date: "10 Sep,2026" }
      ],
      "HCI and Computer Graphics": [
        { sn: 1, title: "A/B Testing & Controlled Experiments", desc: "Lecture slides and evaluation checklist", date: "02 Dec,2026" },
        { sn: 2, title: "Visual Design & Prototyping Notes", desc: "UI layout principles and wireframe techniques", date: "27 Oct,2026" }
      ]
    },
    mcqTests: [
      { sn: 1, testTitle: "Quiz-4", courseTitle: "Information Security(CSC232 )", start: "Jul 14 ,2026 12:40 PM", end: "Jul 14 ,2026 12:45 PM" },
      { sn: 2, testTitle: "quiz-3", courseTitle: "Information Security(CSC232 )", start: "Jul 07 ,2026 12:55 PM", end: "Jul 07 ,2026 1:00 PM" },
      { sn: 3, testTitle: "Quiz-2", courseTitle: "Information Security(CSC232 )", start: "May 14 ,2026 12:50 PM", end: "May 14 ,2026 1:00 PM" },
      { sn: 4, testTitle: "Quiz#1", courseTitle: "Information Security(CSC232 )", start: "Apr 28 ,2026 4:50 PM", end: "Apr 28 ,2026 4:57 PM" }
    ],
    subjectiveTestsEmptyMessage: "No Assignment Found For Registered Courses"
  },

  resultCard: {
    gradeLabels: ["A", "A+", "B", "B+", "C", "C+", "D", "D+", "F"],
    gradeCounts: [12, 1, 1, 3, 1, 1, 1, 1, 1],
    semesters: [
      {
        title: "Result Semester: Spring 2024",
        sgpa: "3.35",
        status: "Good",
        courses: [
          { code: "CSC101", title: "Applications of Information and Communication Technologies", credit: "3", marks: "81", lg: "B+", gp: "3.33" },
          { code: "CSC102", title: "Discrete Structures", credit: "3", marks: "88", lg: "A", gp: "4" },
          { code: "HUM104", title: "Functional English", credit: "3", marks: "79", lg: "B+", gp: "3.33" },
          { code: "HUM112", title: "Islamic Studies", credit: "2", marks: "86", lg: "A", gp: "4" },
          { code: "HUM122", title: "Fundamentals of Psychology", credit: "3", marks: "79", lg: "B+", gp: "3.33" },
          { code: "MTH101", title: "Pre-Calculus I", credit: "3", marks: "Non Credit Course", lg: "Non Credit Course", gp: "Non Credit Course" },
          { code: "PHY124", title: "Applied Physics", credit: "3", marks: "71", lg: "B", gp: "3" }
        ]
      },
      {
        title: "Result Semester: Fall 2024",
        sgpa: "3.63",
        status: "Good",
        courses: [
          { code: "CSC103", title: "Programming Fundamentals", credit: "4", marks: "92", lg: "A", gp: "4" },
          { code: "EEE241", title: "Fundamentals of Digital Logic Design", credit: "3", marks: "85", lg: "A", gp: "4" },
          { code: "HUM111", title: "Islamic and Constitutional Relations", credit: "2", marks: "85", lg: "A", gp: "4" },
          { code: "HUM102", title: "Report Writing", credit: "2", marks: "85", lg: "A", gp: "4" },
          { code: "MGT200", title: "Personal Development and Engagement", credit: "2", marks: "85", lg: "A", gp: "4" },
          { code: "MTH262", title: "Introduction to Statistics", credit: "3", marks: "78", lg: "B+", gp: "3.33" },
          { code: "MTH102", title: "Pre-Calculus II", credit: "3", marks: "Non Credit Course", lg: "Non Credit Course", gp: "Non Credit Course" }
        ]
      },
      {
        title: "Result Semester: Spring 2025",
        sgpa: "3.49",
        status: "Good",
        courses: [
          { code: "CSC211", title: "Data Structures", credit: "4", marks: "89", lg: "A", gp: "4" },
          { code: "CSC241", title: "Object Oriented Programming", credit: "4", marks: "85", lg: "A", gp: "4" },
          { code: "CSC270", title: "Database Systems", credit: "4", marks: "81", lg: "B+", gp: "3.33" },
          { code: "CSC275", title: "Computer Networks", credit: "3", marks: "81", lg: "B+", gp: "3.33" },
          { code: "MTH105", title: "Multivariable Calculus", credit: "3", marks: "72", lg: "B", gp: "3" }
        ]
      },
      {
        title: "Result Semester: Fall 2025",
        sgpa: "3.60",
        status: "Good",
        courses: [
          { code: "CSC271", title: "Data Structures & Algorithms", credit: "4", marks: "85", lg: "B+", gp: "3.33" },
          { code: "CSC291", title: "Software Engineering", credit: "3", marks: "87", lg: "A", gp: "4" },
          { code: "CSC301", title: "Design and Analysis of Algorithms", credit: "3", marks: "85", lg: "A", gp: "4" },
          { code: "CSC323", title: "Operating Systems", credit: "3", marks: "85", lg: "A", gp: "4" },
          { code: "CSC336", title: "Web Technologies", credit: "3", marks: "86", lg: "A", gp: "4" }
        ]
      },
      {
        title: "Result Semester: Spring 2026",
        sgpa: "3.48",
        status: "Good",
        courses: [
          { code: "CSC232", title: "Information Security", credit: "3", marks: "85", lg: "A", gp: "4" },
          { code: "CSC301", title: "Design and Analysis of Algorithms", credit: "3", marks: "78", lg: "B+", gp: "3.33" },
          { code: "CSC325", title: "Computer Organization and Assembly Language", credit: "3", marks: "72", lg: "B", gp: "3" },
          { code: "CSC412", title: "Advanced Programming", credit: "3", marks: "87", lg: "A", gp: "4" },
          { code: "CSE305", title: "Software Requirement Engineering", credit: "3", marks: "85", lg: "A", gp: "4" },
          { code: "MTH105", title: "Multivariable Calculus", credit: "3", marks: "64", lg: "C", gp: "2" }
        ]
      },
      {
        title: "Result Semester: Fall 2026",
        sgpa: "-",
        status: "-",
        courses: [
          { code: "AIC354", title: "Machine Learning Fundamentals", credit: "3", marks: "-", lg: "-", gp: "-" },
          { code: "CSC303", title: "Mobile Application Development", credit: "3", marks: "-", lg: "-", gp: "-" },
          { code: "CSC312", title: "Theory of Automata", credit: "3", marks: "-", lg: "-", gp: "-" },
          { code: "CSC365", title: "HCI and Computer Graphics", credit: "3", marks: "-", lg: "-", gp: "-" },
          { code: "EEE341", title: "Introduction to Computer Architecture", credit: "3", marks: "-", lg: "-", gp: "-" },
          { code: "HUM111", title: "Understanding Quran", credit: "1", marks: "-", lg: "-", gp: "-" },
          { code: "HUM111", title: "Seerah of Holy Prophet S.A.W.", credit: "1", marks: "-", lg: "-", gp: "-" },
          { code: "MTH231", title: "Linear Algebra", credit: "3", marks: "-", lg: "-", gp: "-" }
        ]
      }
    ]
  },

  obeModule: {
    ploChartLabels: ["PLO1", "PLO2", "PLO3", "PLO8", "PLO9", "PLO10", "PLO12"],
    ploChartValues: [38, 11, 3, 4, 1, 3, 1],
    ploTotalsRow: ["0", "0", "0", "0", "0", "0", "0", "4", "1", "3", "0", "1"],
    ploCourses: [
      { sn: 1, code: "AIC354", title: "Machine Learning Fundamentals(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 2, code: "CSC101", title: "Applications of Information and Communication Technologies(1-2)", plos: [4, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 3, code: "CSC102", title: "Discrete Structures(0-3)", plos: [4, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 4, code: "CSC103", title: "Programming Fundamentals(1-3)", plos: [5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 5, code: "CSC210", title: "Professional Practices(0-2)", plos: [0, 0, 3, 0, 0, 0, 0, 0, 1, 0, 0, 0] },
      { sn: 6, code: "CSC211", title: "Data Structures(1-3)", plos: [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 7, code: "CSC232", title: "Information Security(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 8, code: "CSC241", title: "Object Oriented Programming(1-3)", plos: [2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 9, code: "CSC262", title: "Artificial Intelligence(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 10, code: "CSC270", title: "Database Systems(1-3)", plos: [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 11, code: "CSC275", title: "Computer Networks(1-2)", plos: [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 12, code: "CSC291", title: "Software Engineering(0-3)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 13, code: "CSC301", title: "Design and Analysis of Algorithms(0-3)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 14, code: "CSC303", title: "Mobile Application Development(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 15, code: "CSC312", title: "Theory of Automata(0-3)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 16, code: "CSC323", title: "Operating Systems(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 17, code: "CSC325", title: "Computer Organization and Assembly Language(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 18, code: "CSC336", title: "Web Technologies(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 19, code: "CSC365", title: "HCI and Computer Graphics(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 20, code: "CSC412", title: "Advanced Programming(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 21, code: "CSE305", title: "Software Requirement Engineering(0-3)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 22, code: "EEE241", title: "Fundamentals of Digital Logic Design(1-2)", plos: [3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 23, code: "EEE341", title: "Introduction to Computer Architecture(1-2)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 24, code: "HUM104", title: "Functional English(0-3)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 1] },
      { sn: 25, code: "HUM122", title: "Fundamentals of Psychology(0-2)", plos: [0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0] },
      { sn: 26, code: "MTH104", title: "Calculus and Analytic Geometry(0-3)", plos: [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 27, code: "MTH105", title: "Multivariable Calculus(0-3)", plos: [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 28, code: "MTH231", title: "Linear Algebra(0-3)", plos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { sn: 29, code: "PHY124", title: "Applied Physics(1-2)", plos: [3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }
    ],
    currentSemesterClo: {
      theoryLabels: ["AIC354", "CSC303", "CSC312", "CSC365", "EEE341", "MTH231"],
      theorySeries: [
        [34, 44, 40, 60, 48, 24],
        [0, 44, 50, 60, 54, 17],
        [0, 21, 80, 30, 0, 0]
      ],
      labLabels: ["CSC303", "EEE341", "AIC354", "CSC365"],
      labSeries: [
        [93, 90, 83, 91],
        [0, 0, 93, 0]
      ]
    },
    semesterWiseClo: {
      overall: [
        { sn: 1, clo: "CLO1", avg: 90 },
        { sn: 2, clo: "CLO2", avg: 73.67 },
        { sn: 3, clo: "CLO3", avg: 80 },
        { sn: 4, clo: "CLO4", avg: 87.25 },
        { sn: 5, clo: "CLO5", avg: 73.5 },
        { sn: 6, clo: "CLO6", avg: 87.75 },
        { sn: 7, clo: "CLO7", avg: 90 }
      ],
      courseWise: [
        { sn: 1, session: "Spring 2024", code: "CSC101", title: "Applications of Information and Communication Technologies", clos: [96, 60, 62, 66, 10, 79, 90, "-", "-", "-", "-"] },
        { sn: 2, session: "Spring 2024", code: "CSC102", title: "Discrete Structures", clos: [85, 70, 82, 98, 75, 100, "-", "-", "-", "-", "-"] },
        { sn: 3, session: "Fall 2024", code: "CSC103", title: "Programming Fundamentals", clos: [89, 91, 96, 97, 90, "-", "-", "-", "-", "-", "-"] },
        { sn: 4, session: "Spring 2025", code: "CSC241", title: "Object Oriented Programming", clos: ["-", "-", 88, 90, "-", "-", "-", "-", "-", "-", "-"] },
        { sn: 5, session: "Spring 2025", code: "CSC270", title: "Database Systems", clos: ["-", "-", "-", 83, 82, "-", "-", "-", "-", "-", "-"] },
        { sn: 6, session: "Spring 2025", code: "CSC275", title: "Computer Networks", clos: ["-", "-", "-", 93, 90, "-", "-", "-", "-", "-", "-"] }
      ]
    },
    ploAchievement: {
      below50Note: "No PLO currently below 50% threshold.",
      // Student PLO attainment % (PLO1–PLO12); null = not assessed yet
      attainment: [84, 78, 71, null, null, null, null, 76, 88, 81, null, 79],
      cohortRows: [
        { sn: 1, course: "Applications of Information and Communication Technologies", cls: "BCS 1 A", teacher: "Sara Shafique", type: "Lab Course", plo1: "2.24", plo2: "3", plo3: "-", plo4: "-", plo5: "-" },
        { sn: 2, course: "Discrete Structures", cls: "BCS 1 A", teacher: "Muhammad Yasir", type: "Only Thr", plo1: "3.12", plo2: "3.92", plo3: "-", plo4: "-", plo5: "-" },
        { sn: 3, course: "Programming Fundamentals", cls: "BCS 2 D", teacher: "Fuzei Jamil", type: "Lab Course", plo1: "3.64", plo2: "-", plo3: "-", plo4: "-", plo5: "-" },
        { sn: 4, course: "Object Oriented Programming", cls: "BCS 3 A", teacher: "Dr. Abdul Nasir Khan", type: "Lab Course", plo1: "-", plo2: "3.44", plo3: "-", plo4: "-", plo5: "-" },
        { sn: 5, course: "Database Systems", cls: "BCS 3 A", teacher: "Wajahat Ghaffar", type: "Lab Course", plo1: "3.28", plo2: "-", plo3: "-", plo4: "-", plo5: "-" },
        { sn: 6, course: "Computer Networks", cls: "BCS 3 A", teacher: "Yasar Khan", type: "Lab Course", plo1: "3.64", plo2: "-", plo3: "-", plo4: "-", plo5: "-" }
      ]
    }
  },
  
  feeModule: {
    contact: {
      officeName: "Accounts & Fee Section — COMSATS University Islamabad, Abbottabad Campus",
      phone: "0992-383591-6",
      email: "accounts.fee@cuiatd.edu.pk",
      note: "Contact the Accounts / Fee office with your registration number (CIIT/SP24-BCS-018/ATD) and Challan No for 1Bill or fee ledger queries."
    },
    challans: [
      {
        sr: 1,
        session: "SP24",
        feeType: "Student Semester Fee",
        appType: "NA",
        challanNo: "636960"
      }
    ],
    totalRefundAmount: "0.00",
    semesterFeeRows: [
      { sr: 1, session: "Spring 2024", feeType: "SP24-BCS-Prog-Sem-1st", prevDues: "0.00", semDues: "143,150.000", assistance: "0.00", assistancePaid: "0.00", duesPaid: "143150.00", refund: "0.00", balance: "0.00" },
      { sr: 2, session: "Fall 2024", feeType: "FA24-BCS-Prog-Sem-2nd", prevDues: "0.00", semDues: "133,000.000", assistance: "0.00", assistancePaid: "0.00", duesPaid: "133000.00", refund: "0.00", balance: "0.00" },
      { sr: 3, session: "Spring 2025", feeType: "SP25-BCS-Prog-Sem-3rd", prevDues: "0.00", semDues: "133,000.000", assistance: "0.00", assistancePaid: "0.00", duesPaid: "133000.00", refund: "0.00", balance: "0.00" },
      { sr: 4, session: "Fall 2025", feeType: "FA25-BCS-Prog-Sem-4th", prevDues: "0.00", semDues: "146,000.000", assistance: "0.00", assistancePaid: "0.00", duesPaid: "146000.00", refund: "0.00", balance: "0.00" },
      { sr: 5, session: "Spring 2026", feeType: "SP26-BCS-Prog-Sem-5th", prevDues: "0.00", semDues: "146,000.000", assistance: "0.00", assistancePaid: "0.00", duesPaid: "146000.00", refund: "0.00", balance: "0.00" },
      { sr: 6, session: "Fall 2026", feeType: "FA26-BCS-Prog-Sem-6th", prevDues: "0.00", semDues: "160,500.000", assistance: "0.00", assistancePaid: "0.00", duesPaid: "160500.00", refund: "0.00", balance: "0.00" }
    ],
    boardingFeeMessage: "No Fee Information Found",
    otherMiscFeeMessage: "No Fee Information Found"
  },

  scholarshipSiblingModule: {
    awards: [
      {
        sn: 1,
        scholarship: "CUI Merit Scholarship (Top 5%)",
        date: "15/09/2026",
        session: "Fall 2026",
        fee: "35,000",
        meal: "0",
        boarding: "0",
        stipend: "0",
        bookAllowance: "0",
        total: "35,000",
        chequeNo: "CUI/ATD/MS/2026-104",
        remarks: "Tuition fee waiver credited for semester academic standing"
      },
      {
        sn: 2,
        scholarship: "HEC Need-Based Scholarship",
        date: "12/03/2026",
        session: "Spring 2026",
        fee: "25,000",
        meal: "0",
        boarding: "0",
        stipend: "12,000",
        bookAllowance: "3,000",
        total: "40,000",
        chequeNo: "HEC/ATD/NB/88412",
        remarks: "Approved by COMSATS Abbottabad Financial Aid Committee"
      },
      {
        sn: 3,
        scholarship: "CUI Endowment Fund Assistance",
        date: "10/10/2025",
        session: "Fall 2025",
        fee: "20,000",
        meal: "0",
        boarding: "0",
        stipend: "0",
        bookAllowance: "0",
        total: "20,000",
        chequeNo: "CUI/ATD/EF/55190",
        remarks: "Partial semester tuition support"
      }
    ],
    availablePrograms: [
      { name: "CUI Merit Scholarship", coverage: "Up to 50%–100% Tuition Fee Waiver", eligibility: "Top semester GPA holders in each batch/section at CUI Abbottabad" },
      { name: "HEC Need-Based Scholarship", coverage: "Tuition Fee + Monthly Stipend", eligibility: "Demonstrated financial need verified by Institutional Scholarship Award Committee" },
      { name: "Prime Minister's Fee Reimbursement / Honhaar", coverage: "Full Tuition Fee Coverage", eligibility: "Eligible domicile & minimum CGPA criteria per government notification" },
      { name: "Kinship / Sibling Fee Concession", coverage: "10%–25% Tuition Fee Rebate", eligibility: "Two or more real brothers/sisters enrolled concurrently at COMSATS University" }
    ],
    siblingSessions: ["FA21", "SP22", "FA22", "SP23", "FA23", "SP24", "FA24", "SP25", "FA25", "SP26", "FA26"],
    siblingPrograms: ["BCS", "BSE", "BBA", "BEE", "BPH", "BSB", "CVE"],
    siblingsList: []
  },

  applicationsModule: {
    notes: [
      "Note: It is Mandatory to Submit Required Documents (if any) to Student Affairs for the Processing of Application.",
      "Note: In Case of Course Drop / Withdrawal and Semester Repeat / Withdrawal / Freeze Visit DOO Office Personally for Verification.",
      "Please see the User Manual before applying for any application."
    ],
    categories: {
      "Academic Certificates & Transcripts": [
        { name: "Semester Result Card", perSemesterFee: 200, workingDays: 3, isResultCard: true },
        { name: "Bonafide / Regular Student Certificate", perSemesterFee: 0, workingDays: 2, isResultCard: false },
        { name: "English Proficiency Certificate", perSemesterFee: 300, workingDays: 3, isResultCard: false },
        { name: "Hope Certificate", perSemesterFee: 200, workingDays: 3, isResultCard: false }
      ],
      "Internship & Career": [
        { name: "Internship Recommendation Letter", perSemesterFee: 0, workingDays: 2, isResultCard: false, isInternship: true },
        { name: "NOC for Industrial Visit / Training", perSemesterFee: 0, workingDays: 2, isResultCard: false, isInternship: true }
      ],
      "Course & Semester Requests": [
        { name: "Course Drop / Withdrawal", perSemesterFee: 0, workingDays: 4, isResultCard: false },
        { name: "Semester Freeze / Unfreeze", perSemesterFee: 0, workingDays: 5, isResultCard: false }
      ]
    },
    sessions: ["SP24", "FA24", "SP25", "FA25", "SP26"],
    processingTypes: [
      { label: "Normal", multiplier: 1, extraDays: 0 },
      { label: "Urgent", multiplier: 2, extraDays: -1 }
    ],
    initialApplications: [],
    initialCourseApplications: []
  },

  boardingLibraryModule: {
    boardingNote: "Hostel / boarding allotment and accommodation requests are managed through Campus Student Affairs & Boarding Office.",
    libraryMembershipAlert: "You do not have a library membership. Please contact Library to get a membership",
    libraryMember: false,
    libraryStatus: "Not a member",
    libraryCardNo: "",
    filterCategories: [
      "All Categories",
      "Computer Science & IT",
      "Artificial Intelligence & Machine Learning",
      "Software Engineering & HCI",
      "Networks & Security",
      "Mathematics & Statistics",
      "General & Reference"
    ],
    filterStatuses: [
      "All Statuses",
      "Available",
      "Reserved",
      "Borrowed"
    ],
    // Filled live from the Firestore "library_books" collection (see boarding-library.html)
    booksCatalog: [],
    initialReservations: [],
    initialBorrowHistory: []
  },

  clearanceModule: {
    emptyMessage: "No Record Found",
    departments: [
      "Academic / Registrar Office",
      "Accounts & Fee Section",
      "Central Library",
      "Department of Computer Science",
      "Student Affairs / Boarding",
      "Transport / IT Lab"
    ],
    initialRecords: []
  },

  mobileAppModule: {
    appName: "CUOnline CUI Abbottabad",
    playStoreLabel: "Download",
    steps: [
      "1 - Download the App CUOnline CUI Abbottabad from Google Play Store.",
      "2 - Activate the App from this Page.",
      "3 - Use same Password for Portal and App Login."
    ]
  },

  settingsModule: {
    profile: {
      cellPrefix: "0319",
      cellNumber: "0964392",
      cellType: "Personal",
      email: "amirshah191623@gmail.com",
      alternateEmail: "",
      emergencyContact: "",
      mailingAddress: "Sarban Chowk, Abbottabad",
      notifySms: true,
      notifyEmail: true
    },
    passwordRules: [
      { id: "rule-len", label: "At least 8 characters." },
      { id: "rule-num", label: "At least One number (digit)." },
      { id: "rule-spec", label: "At least One special character." },
      { id: "rule-upper", label: "At least One Upper Case letter." },
      { id: "rule-lower", label: "At least One Lower Case letter." }
    ],
    loginHistory: [
      { sn: 1, time: "6:13 PM", date: "Monday, Dec 14, 2026", ip: "103.229.190.178" },
      { sn: 2, time: "4:12 PM", date: "Monday, Dec 14, 2026", ip: "103.229.190.178" },
      { sn: 3, time: "4:09 PM", date: "Monday, Dec 14, 2026", ip: "103.229.190.178" },
      { sn: 4, time: "3:40 PM", date: "Monday, Dec 14, 2026", ip: "103.229.190.178" },
      { sn: 5, time: "12:31 PM", date: "Sunday, Dec 13, 2026", ip: "103.229.190.178" },
      { sn: 6, time: "10:22 PM", date: "Saturday, Dec 12, 2026", ip: "103.229.190.178" },
      { sn: 7, time: "1:53 PM", date: "Friday, Dec 11, 2026", ip: "121.52.150.210" },
      { sn: 8, time: "9:17 AM", date: "Friday, Dec 11, 2026", ip: "121.52.150.210" },
      { sn: 9, time: "11:34 AM", date: "Thursday, Dec 10, 2026", ip: "103.229.190.186" }
    ]
  },

  loginModule: {
    sessions: [
      "FA01", "SP02", "FA02", "SP03", "FA03", "SP04", "FA04", "SP05", "FA05",
      "SP06", "FA06", "SP07", "FA07", "SP08", "FA08", "SP09", "FA09", "SP10",
      "FA10", "SP11", "FA11", "SP12", "FA12", "SP13", "FA13", "SP14", "FA14",
      "SP15", "FA15", "SP16", "FA16", "SP17", "FA17", "SP18", "FA18", "SP19",
      "FA19", "SP20", "FA20", "SP21", "FA21", "SP22", "FA22", "SP23", "FA23",
      "SP24", "FA24", "SP25", "FA25", "SP26", "FA26"
    ],
    programs: [
      "BBA", "BCS", "BSE", "BEE", "BPH", "BSB", "CVE", "EPE", "MTH", "PHY", "CHM", "HUM"
    ],
    defaultSession: "SP24",
    defaultProgram: "BCS",
    defaultDigits: "018"
  }
  
};