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
    standingNote: "No Missing Documents / Disciplinary Case"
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
  }
};