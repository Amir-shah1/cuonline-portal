# CUOnline Student Portal — Redesign
**COMSATS University Islamabad, Abbottabad Campus**
Human-Computer Interaction (HCI) & Computer Graphics — Final Lab Project

| Member | Roll No | Role |
| :--- | :--- | :--- |
| **Amir Ali Shah** | SP24-BCS-018 | Team Lead & Final Approver |
| **Haider Tahir** | SP24-BCS-034 | Database & Data Layer |
| **Sadeeque Malik** | SP24-BCS-089 | Comparison Testing & Evaluation Form |

---

## 1. Project Overview

### What is this?
CUOnline (`sis.cuiatd.edu.pk`) is the website COMSATS students use to see their courses, attendance, results, fees and more. We rebuilt its student side as a modern, responsive web portal with **18 screens**: the login page, the dashboard and 16 module pages.

### Why did we redesign it?
The original portal works, but it is hard to use:

| Problem in the original portal | What we did |
| :--- | :--- |
| Flat menu with 17+ links and no grouping | 6 labelled menu groups: Overview, Academics, Schedule & Exams, Finance, Services, Account |
| No feedback when you make a mistake (e.g. wrong roll number) | Clear error messages and live checks on forms |
| Jargon such as CLO, PLO and "Only Thr" with no explanation | Plain-English explanations on the OBE page |
| Fixed-width tables that break on phones | Responsive layout with a slide-out menu on mobile |
| Library "Reserve a book" link leads nowhere | Working book search, filters and reservation |
| Important numbers (attendance, dues) spread over many pages | One dashboard showing what needs attention |
| Fees and working days for applications calculated by hand | Calculated automatically |

We used **Nielsen's 10 heuristics**, **Shneiderman's 8 golden rules**, **Fitts's law**, **Hick's law** and **Norman's principles** to find these problems and guide the fixes (see Section 4).

---

## 2. System Design

### 2.1 The big picture

```text
 ┌──────────────────────────────────────────────────────────────────────┐
 │                        BROWSER (the student)                         │
 │                                                                      │
 │   login.html ──► index.html (Dashboard) ──► 16 module pages          │
 │                                                                      │
 │   ┌──────────────── Presentation layer ─────────────────┐            │
 │   │ HTML pages · Bootstrap 5 · css/portal.css (design)  │            │
 │   │ Chart.js (charts) · js/shell.js (menu + top bar)    │            │
 │   └─────────────────────────▲───────────────────────────┘            │
 │                             │ reads PORTAL_DATA                      │
 │   ┌──────────────── Data layer ─────────────────────────┐            │
 │   │ js/data.js           default data (fallback)        │            │
 │   │ js/portal-loader.js  puts the signed-in student's   │            │
 │   │                      record into PORTAL_DATA        │            │
 │   │ js/live-sync.js      refreshes it in the background │            │
 │   └─────────────────────────▲───────────────────────────┘            │
 │                             │ Firebase Web SDK v11                   │
 │   ┌──────────────── Service layer ──────────────────────┐            │
 │   │ js/firebase-config.js   project keys                │            │
 │   │ js/firebase-service.js  every database read/write   │            │
 │   │ js/seed-firestore.js    uploads js/seed-data.js     │            │
 │   └─────────────────────────┬───────────────────────────┘            │
 └─────────────────────────────┼────────────────────────────────────────┘
                               │ HTTPS
                ┌──────────────▼──────────────────┐
                │  Firebase Cloud Firestore        │
                │  students/        (5 records)    │
                │  library_books/   (15 books)     │
                │  portal_config/campus_info       │
                └─────────────────────────────────┘
```

### 2.2 How a page loads (in simple steps)
1. **Sign in:** `login.html` turns *SP24 / BCS / 018* into the record ID `SP24-BCS-018`, reads it from Firestore and checks the password.
2. **Cache:** the student's record and the shared campus data are saved in the browser tab (`sessionStorage`).
3. **Render:** on every page, `portal-loader.js` copies that record into `PORTAL_DATA` *before* the page draws. That's why pages open instantly.
4. **Stay fresh:** `live-sync.js` re-reads the record in the background. If someone changed it in the Firebase Console, the page refreshes once.
5. **Fallbacks:** no internet → *Continue offline* uses a local copy of the same records. Not signed in → the demo data in `data.js`. A badge in the top bar always shows which source is in use.

### 2.3 Folder structure
```text
cuonline-portal/
├── login.html, index.html            Sign-in and Dashboard
├── *.html                            16 module pages (one per menu item)
├── css/portal.css                    Colours, spacing, buttons, tables, dashboard
├── js/
│   ├── shell.js                      Sidebar, mobile menu, top bar, toast messages
│   ├── academic-calendar.js          Fall 2026 dates + feedback window rule
│   ├── faculty-feedback.js           Faculty Feedback tab (Courses & Marks)
│   ├── data.js                       Default data (used when signed out)
│   ├── portal-loader.js              Signed-in student → PORTAL_DATA
│   ├── live-sync.js                  Background refresh from Firestore
│   ├── firebase-config.js            Firebase project keys
│   ├── firebase-service.js           All Firestore reads and writes
│   ├── seed-data.js                  Demo students, books, campus config
│   └── seed-firestore.js             Uploads the demo data (one batch)
└── assets/
    ├── comsats-logo.png
    └── images/student-profile-banner.jpg   Dashboard banner (optional)
    └── images/amir.jpg, haider.jpg, …  Student photos (3:4), mapped by roll no in js/portal-loader.js
```

### 2.4 Database (Cloud Firestore)
| Collection | Record ID | What it stores |
| :--- | :--- | :--- |
| `students` | `SP24-BCS-018` | Profile, password, courses, attendance, results, OBE, fees, scholarships, library reservations, login history |
| `library_books` | ISBN | Title, author, category, year, status (Available / Reserved / Borrowed) |
| `portal_config` | `campus_info` | Timetable, date sheet, fee office contact, scholarship programs, grading scale, attendance rule |
| `faculty_feedback` | auto ID | Anonymous teacher ratings: course, teacher, term, 10 ratings, average, comment, date (no student ID) |

Reserving a book uses a Firestore **transaction**: the book's status and the student's list change together, or not at all.

### 2.5 Future database integration
Every module already reads from one data object, so a university backend (REST API + SQL database) could replace Firestore without changing the pages. Only `firebase-service.js` would change.

---

## 3. Team Roles & Contributions

### Amir Ali Shah — Team Lead & Final Approver
- Leads overall coordination and keeps the architecture and UI aligned across all screens.
- **Final decision-maker:** reviews and accepts (or rejects) every change, UI update, evaluation finding and test result before it is merged or submitted.

### Haider Tahir — Database & Data Layer
- Designed the Firestore structure (`students`, `library_books`, `portal_config`) and the demo records.
- Built the data layer: login against Firestore, `portal-loader.js`, background sync, library transactions and offline fallbacks.
- Keeps the data realistic and consistent (grades, GPA and fee balances are calculated, not typed by hand).

### Sadeeque Malik — Comparison Testing & Evaluation Form
- Builds and runs the **Google Form** used to compare the original CUOnline portal with our redesign.
- Recruits evaluators, runs the task sessions, and collects their feedback and timings.
- Compares the results side by side and presents the **final verdict** on which version is better, and why.

---

## 4. UI Screens, Flaw Evaluation & Suggested Changes

### 4.1 Who evaluates which screens
The 18 screens are split into three equal groups:

| Amir Ali Shah (6) | Haider Tahir (6) | Sadeeque Malik (6) |
| :--- | :--- | :--- |
| Login | OBE (CLO / PLO) | Application Processing |
| Dashboard | Time Table | Boarding & Library |
| Student E-Card | Date Sheet | University Clearance |
| Courses & Marks | Exam Entry Coupon | Mobile App Activation |
| Course Portal | Fee Challans & History | Settings |
| Result Card | Scholarships & Sibling | Academic Calendar |

### 4.2 How each group is evaluated
Every member checks their screens against the **same checklist**, so the findings can be compared:

1. **Heuristic check:** go through Nielsen's 10 heuristics one by one.
2. **Task walkthrough:** do the main task on that screen (e.g. "find your seat number for Linear Algebra") and note every hesitation.
3. **Visual check:** spacing, alignment, colours, font sizes, button style, table headers.
4. **Copy check:** is every label clear? Do buttons say what they do ("Update Password", not "Ok")?
5. **Accessibility check:** keyboard focus visible, contrast readable, images have alt text.

### 4.3 From flaw to accepted change
```text
 Member finds a flaw ──► Logs it (screen, heuristic, severity 1–4,
                         screenshot, suggested fix)
                              │
                              ▼
                     Amir Ali Shah reviews
                     ┌────────┴────────┐
                 Accepted           Rejected / needs rework
                     │                    │
                     ▼                    └──► back to the member
          Change made on a Git branch
                     │
                     ▼
          Amir approves the pull request ──► merged into main
```

**Flaw log** (one row per finding). The first rows come from the initial UI audit and are waiting for Amir's decision:

| # | Screen | Flaw | Heuristic broken | Severity (1–4) | Suggested change | Found by | Amir's decision |
| :- | :--- | :--- | :--- | :- | :--- | :--- | :--- |
| 1 | Course Portal | "Download" links showed fake pop-ups | Visibility of system status | 3 | Real buttons with honest, non-blocking messages | Initial audit | Pending |
| 2 | Settings | Submit button labelled "Ok" | Match with the real world | 2 | Rename to "Update Password" | Initial audit | Pending |
| 3 | Dashboard | Notes such as "Semester fee up to date" shown even when fees were owed | Visibility of system status | 4 | Notes calculated from the student's real data | Initial audit | Pending |
| … | | | | | | | |

### 4.4 Main improvements applied
- **One button style:** `btn-brand` for main actions and an outline style for secondary actions, with visible keyboard focus on every control.
- **Clear labels:** "Show Marks / Hide Marks", "Find a Book to Reserve", "Activate App", "Save Profile", "Update Password", "Print E-Card", "Save as PDF".
- **No dead clicks:** the fake `alert()` pop-ups were replaced with honest, non-blocking messages, and print links became real buttons.
- **Consistent tables:** one header style, typo-free headers ("Deadline", "Upload Date"), and no duplicate columns.
- **Dashboard (Section 5):** reorganised into four zones by priority.
- **Academic Calendar (new):** the Fall 2026 notice (CUI/ATD/DR(A)/001) as a page: current teaching week, the next 4 events, and a filter for "My Deadlines", Exams and Results.
- **Faculty Feedback (new tab in Courses & Marks):**

  | Original portal | Redesign |
  | :--- | :--- |
  | Opens one week before finals | Opens the day after midterm week (Nov 07) and closes the day before finals (Dec 29) |
  | Locks the whole portal until it is filled | Never blocks the portal; a badge and a Dashboard reminder show what's left |
  | Every answer pre-set to "Good (3)" | Nothing pre-selected; Submit unlocks only when all 10 are rated |
  | "System ensures privacy" with no detail | Ratings saved without name or roll number (`faculty_feedback`) |

  All dates come from `js/academic-calendar.js`. Add `?date=2026-10-15` to a page URL to demo another day (e.g. feedback still locked).

---

### 4.5 Screen-by-screen review: old CUOnline vs. redesign
We captured all 32 screens of the original portal and compared each with our version.

| Area | Original portal | Redesign | HCI principle |
| :--- | :--- | :--- | :--- |
| Every page | Big profile table (photo, father name, CNIC, DOB) repeated at the top of all 32 screens; content starts half-way down | One-line student strip in a sticky top bar; content starts at the top | Aesthetic & minimalist design |
| Navigation | 25+ blue buttons in one long list; sub-pages hidden until clicked | 6 labelled groups, a sidebar that stays in view, plus **Quick Find (Ctrl+K)** that understands words like "gpa", "fee", "exams" | Recognition over recall; flexibility & efficiency |
| Alerts | "Notifications" link with no count | **Notification bell** with a count: short attendance, pending work, dues, feedback, deadlines in the next 7 days | Visibility of system status |
| Dashboard | Three dark charts, no explanation, nothing actionable | Four zones, KPIs with units, "Needs Your Attention" list with links | Visibility; match with the real world |
| Time Table | Grid with empty evening columns and an empty Saturday; no idea what is on today | **Today panel** (Done / Now / Next in N min), today's row highlighted, colour per course, empty slots hidden, day list on phones | Visibility; minimalist design |
| Date Sheet | "No Datesheet Available" or a plain list | Countdown per exam, "Next exam" highlighted, barred seats in red, dates match the academic calendar | Visibility of system status |
| Course Portal | 26-row table; "Upload File" shown even on closed assignments | Filters with counts (Pending / Submitted / Not Submitted), course filter, search, upload only while open | Error prevention; efficiency |
| Result Card | ~4,800 px page of tables; CGPA only at the bottom of each table | Summary strip (CGPA, credits, best semester, failed courses), jump links per semester, print button | Recognition over recall |
| Student E-Card | Photo on the card | Same, and initials instead of an empty box when no photo is on file | Error prevention |
| Library | Red "no membership" error and a "Click Here To Reserve" link that goes nowhere | Clear message, working catalog search and reservation | Help users recover from errors |
| Feedback | Opens one week before finals and blocks the whole portal; every answer pre-set to "Good" | Open from midterms to finals, never blocks, nothing pre-selected | User control & freedom |
| Login | No hint for wrong-case passwords | Caps Lock warning, show/hide password | Error prevention |
| Accessibility | No keyboard focus, no skip link | Visible focus outlines, **Skip to main content** link, back-to-top button, labelled icons | Accessibility (WCAG 2.1) |

## 5. The Dashboard (HCI design)

| Zone | Shows | HCI principle |
| :--- | :--- | :--- |
| **1. Profile strip** | Banner photo, greeting, roll no, section, semester, advisor, standing | Recognition rather than recall |
| **2. At a glance** | CGPA /4.00, average attendance %, pending assignments, dues in PKR; each card opens its page | Visibility of system status; Fitts's law (large targets) |
| **3. This semester** | Attendance chart with course names on the bars: green = eligible (80%+), amber = near eligible (75–79%), red = short (below 75%), plus a red 80% line and a "Needs Your Attention" list | Error prevention; match with the real world (the 75% exam rule) |
| **4. Progress & shortcuts** | GPA trend, marks by semester, next 3 exams with seat number, 6 quick links | Flexibility & efficiency; Hick's law (few, grouped choices) |

**Banner image:** put a photo at `assets/images/student-profile-banner.jpg`. It is cropped neatly (`object-fit: cover`). If the file is missing, the student's initials appear on a blue gradient instead.

---

## 6. Comparison Testing vs. the Original Portal

### 6.1 Method
- **Who:** 10 or more BCS students who already use CUOnline.
- **How:** each person does the same 6 tasks on **both** portals. Half start with the original and half with the redesign, so learning the tasks once doesn't favour one version.
- **Measured:** whether the task was completed, time taken, number of wrong clicks, and a short rating after each task.
- **At the end:** the 10-question **System Usability Scale (SUS)** for each portal, plus "Which would you rather use, and why?"
- **Form:** Sadeeque's Google Form has one section per task and one SUS section per portal.

### 6.2 Test tasks
| # | Task |
| :- | :--- |
| T1 | Sign in to the portal |
| T2 | Find your attendance % in Linear Algebra and say whether you can sit the exam |
| T3 | Find how much fee you still owe |
| T4 | Find and reserve a library book on Machine Learning |
| T5 | Find the date and seat number of your HCI final exam |
| T6 | Change your password |

### 6.3 Comparison criteria and results sheet
| Criterion | How it's measured | Original | Redesign | Better |
| :--- | :--- | :- | :- | :- |
| Usability | SUS score (0–100) | _ | _ | _ |
| Task success | % of tasks completed | _ | _ | _ |
| Navigation speed | Average seconds per task | _ | _ | _ |
| Errors | Wrong clicks per task | _ | _ | _ |
| Layout clarity | Rating 1–5 | _ | _ | _ |
| Visual hierarchy | Rating 1–5 ("I could find the important information quickly") | _ | _ | _ |
| HCI compliance | Number of heuristic violations found (Section 4) | _ | _ | _ |
| Preference | % of evaluators who prefer this version | _ | _ | _ |

Sadeeque fills in the `_` cells from the Google Form responses.

### 6.4 Final result
**Heuristic review (done):** in our expert review, the redesign fixes the violations listed in Sections 1 and 4. Examples include grouped navigation, clear feedback, plain-language OBE, a working library search and a dashboard that flags problems.

**User-test verdict (pending):** the final answer to "which version is better" comes from the user test above. Sadeeque presents it, and Amir approves it before submission.

> **Verdict:** _to be completed after testing_. Template: "Redesign / Original performed better on _ of 8 criteria. Average SUS: original _ vs redesign _."

---

## 7. How to Run

1. Open the folder in **VS Code**.
2. Right-click `login.html` → **Open with Live Server**. (Pages must be served over `http://`; opening the file directly won't load Firebase.)
3. If the status at the bottom of the login card says *Connected · empty*, click **Seed Firestore**.
4. Click **Show demo student accounts** and pick a student:

| Student | Roll No | Password | Good for testing |
| :--- | :--- | :--- | :--- |
| Amir Ali Shah | SP24-BCS-018 | `Amir@018` | Strong record, library member, no dues |
| Haider Tahir | SP24-BCS-034 | `Haider@034` | 65% / 78% / 88% attendance, PKR 60,500 due |
| Sadeeque Malik | SP24-BCS-089 | `Sadeeque@089` | A/A+ grades, merit scholarship |
| Ayesha Noor | SP24-BCS-042 | `Ayesha@042` | Need-based scholarship, one lab below 80% |
| Bilal Ahmed Khan | SP24-BCS-055 | `Bilal@055` | 10% attendance in one course, probation, dues |

**Note:** this is a lab demo. Passwords are stored in plain text, and the database is in Firestore *test mode*, so don't put real student data in it. A real system would use Firebase Authentication and locked-down security rules.
