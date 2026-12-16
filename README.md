# COMSATS CuOnline (Abbottabad Campus) — Student Portal Redesign
## Human-Computer Interaction (HCI) Final Lab Project Report

**Department of Computer Science**  
**COMSATS University Islamabad, Abbottabad Campus**  
**Course:** Human-Computer Interaction (HCI) — Final Lab Evaluation  

### Group Members
| S.No | Student Name | Registration Number |
| :--- | :--- | :--- |
| **1** | **Amir Ali Shah** | **SP24-BCS-018** |
| **2** | **Haider Tahir** | **SP24-BCS-034** |
| **3** | **Sadeeque Malik** | **SP24-BCS-089** |

---

## 1. Executive Summary
The legacy **COMSATS CuOnline Student Information System (`sis.cuiatd.edu.pk`)** provides critical academic, financial, and administrative services to students, yet its dated ASP.NET table-based interface suffers from severe usability bottlenecks, visual clutter, unclear domain terminology (such as OBE/CLO/PLO), non-responsive layouts, and broken/incomplete task flows (such as Library Book Reservation).

In this Final Lab project, we conducted a systematic **Heuristic & Cognitive Evaluation** of the original portal using **Jakob Nielsen’s 10 Usability Heuristics**, **Ben Shneiderman’s 8 Golden Rules of Interface Design**, **Fitts’s Law**, **Hick’s Law**, and **Norman’s Design Principles (Affordance, Feedback, & Conceptual Models)**. Based on these findings, we designed and implemented a modern, cohesive, responsive, and modular web portal (`cuonline-portal/`) that preserves institutional identity while solving every identified HCI violation.

---

## 2. HCI Principles Violated in the Original Portal & How We Solved Them

### 2.1 Heuristic 1: Visibility of System Status *(Nielsen)* & Informative Feedback *(Shneiderman)*
* **Violation in Original Portal:**
  * On the **Login Page**, there is no feedback when a user enters invalid roll digits or leaves fields blank before postback, nor any indication of standard vs. hybrid course mode.
  * In **Change Password**, password rules are static red text; the user receives zero real-time feedback while typing whether their password satisfies length, digit, special character, uppercase, or lowercase rules.
  * In **Library (`BooksReserved.aspx`)**, a static error banner states *"You do not have a library membership"* with no interactive search status, filter count, or request feedback.
  * On **Result Card**, numerical marks are hidden behind a full-page reload without clear state indication.
* **How We Solved It in Our Redesign:**
  * **Live Password Rule Validation (`settings.html`):** As the user types a new password, each of the 5 COMSATS policy requirements dynamically changes color and weight in real time (`#15657a` green-teal when satisfied vs. `#991b1b` alert red when unmet).
  * **Instant State & Action Feedback:** Submitting forms in **Application Processing (`applications.html`)**, **University Clearance (`clearance.html`)**, **Sibling Info (`scholarships-siblings.html`)**, and **Mobile App Activation (`mobile-app.html`)** immediately updates status tables and displays contextual confirmation banners without page reloads.
  * **Interactive Marks Toggle (`result-card.html`):** Clicking *"Click Here to View Marks"* dynamically injects the `Marks` column across all semester tables and updates the button label to *"Hide Marks Column"*.

---

### 2.2 Heuristic 2: Match Between System and the Real World *(Nielsen)*
* **Violation in Original Portal:**
  * **OBE (CLO / PLO) Module:** Displays raw matrices (`PLO1`–`PLO12`, `TheoryCLO Attainment`, `Cohort level CLO Attainment`) filled with unexplained numbers (`38`, `11`, `2.24`, `3.92`) and acronyms (`CLO`, `PLO`, `Only Thr`). Students cannot tell what a CLO vs. a PLO means or what the numbers represent.
  * **Fee History (`FeeHistorySFMS.aspx`):** Displays dense accounting codes (`SP24-BCS-Prog-Sem-1st`, `Assistance Paid`, `Total Refund Amount :: 0.00`) without any direct contact channel when a student has a challan or 1Bill discrepancy.
* **How We Solved It in Our Redesign:**
  * **Plain-Language Conceptual Guide (`obe.html`):** Added a clear, jargon-free explanation banner at the top of the OBE module explaining that **CLO** measures skill attainment inside a single course (quizzes, labs, exams) while **PLO** maps those course outcomes to degree-level graduate competencies.
  * **Human-Centered Fee Support (`fee.html`):** Added a dedicated **Fee Department Contact & Queries** card displaying the Abbottabad Accounts & Fee office phone (`0992-383591-6`), email, and instructions to quote their Registration Number and Challan No, alongside a collapsible **How to Pay 1Bill Invoice** step-by-step guide.

---

### 2.3 Heuristic 3: User Control and Freedom *(Nielsen)* & Permit Easy Reversal of Actions *(Shneiderman)*
* **Violation in Original Portal:**
  * Multi-page sub-menus in the legacy left sidebar (`Program PLO Details`, `Current Semester CLO`, `Semester wise CLO`, `PLO Achievement`) force full-page reloads and lose scroll/context whenever switching views.
  * In **Library**, clicking *"Click Here To Reserve A Book Now"* leads to a dead end with no catalog filter or reset capability.
* **How We Solved It in Our Redesign:**
  * **Unified Tabbed Workspaces:** Related sub-views (`OBE`, `Fee Challans & History`, `Scholarships & Sibling`, `Application Processing`, `Boarding & Library`, `University Clearance`, and `Settings`) are grouped into instant Bootstrap tabs (`nav-tabs`) with URL hash support (e.g., `settings.html#password`), eliminating full-page reload friction.
  * **Filter Reset & Form Cancel Controls:** Every form (`Settings`, `Sibling Info`, `Application Processing`, `Library Book Finder`) includes explicit **Reset Filters / Clear / Cancel** buttons that restore clean default states immediately.

---

### 2.4 Heuristic 4: Consistency and Standards *(Nielsen)* & Strive for Consistency *(Shneiderman)*
* **Violation in Original Portal:**
  * Inconsistent typography, mixed button styles (glossy legacy blue gradients vs. plain hyperlinks), inconsistent table headers (`S.No` vs. `Sr#` vs. `#`), and varying chart libraries/dark backgrounds (`Course PLOs` dark navy canvas vs. `Result` white canvas) create visual fragmentation across pages.
  * Sidebar labels contain spelling and spacing inconsistencies (`Exam EntryCoupon`, `Applicaiton Type`, `Result Crad Fee`, `Title (To Whome)`).
* **How We Solved It in Our Redesign:**
  * **Shared Design System (`css/portal.css` & `js/shell.js`):** Every single page renders through a single reusable shell (`renderPortalShell(pageTitle, activeKey)`), enforcing uniform `--brand-indigo` (`#0f294a`) sidebar navigation, `--brand-blue` (`#19589c`) primary actions, `tabular-nums` alignment for all grades/marks/fees/dates, and consistent Chart.js styling.
  * **Corrected Microcopy & Navigation:** Grouped 12 fragmented links into logical sections (**Overview**, **Academics**, **Finance**, **Services**, **Account**) and fixed all legacy typos.

---

### 2.5 Heuristic 5: Error Prevention *(Nielsen)*
* **Violation in Original Portal:**
  * In **Application Processing (`apsrequest.aspx`)**, users must manually guess fees and working days, and can submit incomplete internship letters without organization details.
  * In **Login**, users frequently enter malformed roll numbers because there is no format constraint or demo/validation feedback.
* **How We Solved It in Our Redesign:**
  * **Automated Fee & Working-Day Calculation (`applications.html`):** Selecting a document category, application type (e.g., *Semester Result Card*), processing speed (*Normal* vs. *Urgent*), and semester checkboxes automatically calculates the exact `Fee Amount` (`perSemesterFee × selectedSemesters × multiplier`) and `Working Days` in a read-only field—preventing calculation mistakes.
  * **Input Constraints & Validation:** Enforced `maxlength="3"` numeric validation on roll digits (`login.html`), structured phone prefix/number splitting (`03XX` - `XXXXXXX` in `settings.html`), and mandatory confirmation checkboxes before submission.

---

### 2.6 Heuristic 6: Recognition Rather Than Recall *(Nielsen)* & Reduce Short-Term Memory Load *(Shneiderman)*
* **Violation in Original Portal:**
  * On **Courses (`Courses.aspx`)**, **Course Portal**, **Time Table**, and **DateSheet**, students must remember course codes (`CSC365`, `AIC354`, `MTH231`) across separate pages without seeing teacher names, credit hours, attendance percentages, or room numbers together.
  * On **Login**, users must recall their exact session/program code from long ungrouped dropdowns.
* **How We Solved It in Our Redesign:**
  * **Persistent Student Identity Header (`js/shell.js`):** Every authenticated page displays the student's photo, Name, Roll No, Program, Section, Advisor, and Registered Courses count at the top so the user never has to recall their registration metadata when filling out forms.
  * **Context-Rich Tables & Quick-Fill:** Courses, Timetable, and DateSheet display course codes alongside full titles, instructor names, credit hours, and color-coded status indicators (`status-ok` vs. `status-warn`). The login page also includes a one-click *"Use Demo Credentials"* helper for testing.

---

### 2.7 Heuristic 7: Flexibility and Efficiency of Use *(Nielsen)* & Fitts’s Law / Hick’s Law
* **Violation in Original Portal:**
  * **Fitts’s Law Violation:** Action links like `Print Fee Challan`, `Print Clearance Form`, and tiny sidebar sub-items have small hit targets with tight spacing, making them difficult to click accurately, especially on touchscreens.
  * **Hick’s Law Violation:** Flat, ungrouped left-hand navigation with 17+ buttons increases visual search time.
  * **Zero Mobile Responsiveness:** Fixed-width `1265px` tables overflow horizontally on laptops and mobile devices.
* **How We Solved It in Our Redesign:**
  * **Hick’s Law Categorization:** Organized navigation into 5 clear groups (**Overview**, **Academics**, **Finance**, **Services**, **Account**) with active-state highlighting.
  * **Fitts’s Law Target Sizing:** Enlarged primary buttons (such as the `46px`-tall pill `Sign In` button, full-height tabs, and padded table action buttons) and added a responsive Bootstrap Offcanvas drawer (`#mobileNavDrawer`) for mobile/tablet viewports.
  * **Multi-Criteria Book Finder (`boarding-library.html`):** Built a database-ready search and filter engine (keyword search across Title/Author/ISBN/Call No, Category dropdown, Availability Status filter, and Sort selector) so students can locate books in seconds once connected to the backend database.

---

### 2.8 Heuristic 8: Aesthetic and Minimalist Design *(Nielsen)*
* **Violation in Original Portal:**
  * Heavy beveled 3D borders, noisy dark-blue textured sidebar backgrounds, redundant header bars, and cluttered multi-level borders compete with actual academic data.
* **How We Solved It in Our Redesign:**
  * **Clean Visual Hierarchy:** Replaced heavy 3D gradients with flat, high-contrast cards (`1px solid #d6dde6`), generous whitespace, subtle section headers (`#f8fafc`), and semantic color coding restricted strictly to status indicators and institutional branding.

---

## 3. System Architecture (Frontend & Backend Organization — Viva Guide)

For the **Final Lab Viva**, here is how the project is structured so you can explain both the **Frontend** and how it connects to a **Backend / Database**:

### 3.1 Frontend Architecture (`cuonline-portal/`)
Our frontend follows a **modular, data-driven architecture** separating **Structure (HTML)**, **Presentation (CSS)**, **Shared Layout Components (JS Shell)**, and **Application Data (JS Data Store)**:

```text
cuonline-portal/
├── login.html                  # Main Entry / Authentication Page (Standard & Hybrid Mode)
├── index.html                  # Student Dashboard (KPIs, Attendance & GPA Charts, Profile)
├── student-ecard.html          # Digital Student ID Card with Print / Download view
├── courses.html                # Registered Courses & Attendance Summary
├── course-portal.html          # Course Materials, Assignments, Marks & Announcements
├── entry-coupon.html           # Printable Exam Entry Coupon
├── timetable.html              # Weekly Class & Lab Schedule Grid
├── datesheet.html              # Midterm / Final Exam DateSheet
├── result-card.html            # Semester-wise Result Card, SGPA & Grade Distribution Chart
├── obe.html                    # Outcome-Based Education (CLO / PLO Charts & Matrices)
├── fee.html                    # Fee Challans (1Bill Guide) & Complete Semester Fee Ledger
├── scholarships-siblings.html  # CUI Abbottabad Scholarship Awards & Sibling Concession Form
├── boarding-library.html       # Hostel Boarding & Database-Ready Library Book Filter System
├── clearance.html              # University Clearance Application & Department Status
├── mobile-app.html             # CUOnline Mobile App Password Activation
├── settings.html               # Profile Contact Info, Live Password Policy & Login History
├── css/
│   └── portal.css              # Global Design Tokens (Colors, Typography, Tables, Print CSS)
├── js/
│   ├── data.js                 # Default / fallback data store (PORTAL_DATA)
│   ├── portal-loader.js        # Maps the signed-in student's Firestore record onto PORTAL_DATA
│   ├── shell.js                # Reusable Sidebar, Mobile Drawer, Topbar & Student Header
│   ├── firebase-config.js      # ← paste your firebaseConfig keys here
│   ├── firebase-service.js     # All Firestore reads/writes (login, books, reservations)
│   ├── seed-data.js            # 5 demo students, 15 books, campus config
│   ├── seed-firestore.js       # Uploads seed-data.js in one batch write
│   └── live-sync.js            # Refreshes the cached record in the background on each page
└── assets/
    ├── comsats-logo.png        # Institutional Crest
    └── student-photo.jpg       # Student Profile Portrait
```

### 3.2 Backend & Database Organization (Conceptual & Integration Ready)
Although the frontend currently runs with structured mock/real data inside `js/data.js` (`PORTAL_DATA`), every module is designed to map directly to a **REST API + Relational Database (e.g., MySQL / SQL Server / PostgreSQL)** backend:

1. **Authentication & Session Layer (`login.html` & `settings.html`):**
   * *Tables:* `students`, `login_logs`, `password_history`
   * *Flow:* `POST /api/auth/login` validates `roll_no` (`CIIT/SP24-BCS-018/ATD`) and hashed password (`bcrypt`), issues a session token/JWT, and inserts a record (`login_time`, `login_date`, `ip_address`) into `login_logs`.
2. **Academic & OBE Layer (`courses.html`, `result-card.html`, `obe.html`):**
   * *Tables:* `courses`, `enrollments`, `attendance`, `assessments`, `clos`, `plos`, `clo_plo_mapping`
   * *Flow:* `GET /api/students/:rollNo/obe` aggregates assessment scores mapped to `CLOs` and computes weighted `PLO` attainment percentages.
3. **Finance & Scholarship Layer (`fee.html`, `scholarships-siblings.html`):**
   * *Tables:* `fee_challans`, `fee_ledger`, `scholarships`, `sibling_records`
   * *Flow:* `GET /api/students/:rollNo/fee-history` retrieves semester dues, 1Bill challan numbers, and scholarship waivers.
4. **Services & Library Layer (`boarding-library.html`, `applications.html`, `clearance.html`):**
   * *Tables:* `library_books`, `book_reservations`, `borrow_history`, `aps_requests`, `clearance_status`
   * *Database Hook in Library:* In `boarding-library.html`, `PORTAL_DATA.boardingLibraryModule.booksCatalog` is intentionally initialized as an empty array `[]` wired to `getFilteredBooks()` and `renderBookCatalog()`. Connecting `GET /api/library/books?q=&category=&status=` immediately populates the live filter table and enables `POST /api/library/reservations`.

---

## 4. Summary Table for Quick Viva Revision

| Portal Module | Legacy HCI Issue | HCI Principle Applied | Redesign Solution |
| :--- | :--- | :--- | :--- |
| **Login (`login.html`)** | No validation feedback; unclear Hybrid login | Visibility of System Status & Error Prevention | Roll-digit validation, show/hide password, Hybrid Campus toggle |
| **Navigation (`shell.js`)** | 17+ flat links; zero mobile responsiveness | Hick’s Law, Fitts’s Law & Consistency | 5 categorized groups, single shared shell, mobile Offcanvas drawer |
| **Result Card (`result-card.html`)** | Cluttered tables; rigid view | Flexibility & Minimalist Design | Grade distribution bar chart + instant *View/Hide Marks* toggle |
| **OBE (`obe.html`)** | Unexplained CLO/PLO jargon & fragmented pages | Match Between System & Real World | Plain-English CLO/PLO guide + 4 unified analytical tabs |
| **Fee (`fee.html`)** | No fee office contact; confusing 1Bill steps | Help & Documentation + Error Prevention | Verified Abbottabad phone (`0992-383591-6`), email & 1Bill guide |
| **Library (`boarding-library.html`)** | Broken reservation link; no search | User Control & Freedom + Recognition | Multi-filter Book Finder (Search, Category, Status, Sort) ready for DB |
| **Applications (`applications.html`)** | Manual fee errors; typos | Error Prevention | Auto-calculated fee & working days based on selected semesters |
| **Settings (`settings.html`)** | Static password rules; no feedback | Informative Feedback | Real-time 5-rule password policy validator + Profile & Login History |

---

## 5. Firebase Cloud Firestore Integration

### 5.1 Setup (one time)
1. **Create the project:** [Firebase Console](https://console.firebase.google.com) → *Add project* (e.g. `comsats-cuonline-hci`).
2. **Create Firestore:** *Build → Firestore Database → Create database* → Native mode, a nearby region (e.g. `asia-south1`), **Test mode**.
3. **Register a web app:** *Project Overview → Web (`</>`)* → copy the `firebaseConfig` object.
4. **Paste the keys** into `js/firebase-config.js` (replace every `PASTE_...` value).
5. **Serve over http:** in VS Code, right-click `login.html` → **Open with Live Server**. (ES modules and Firebase do not load from `file://`.)
6. On the login page click **Seed Firestore**, then sign in with any demo account.

> Test-mode rules expire after 30 days. After that, update the rules in *Firestore → Rules* or the portal will show a "rules blocked the request" message.

### 5.2 Demo accounts
| Student | Roll No | Password | Profile |
| :--- | :--- | :--- | :--- |
| Amir Ali Shah | SP24-BCS-018 | `Amir@018` | CGPA 3.68, 86–100% attendance, library member, fees clear |
| Haider Tahir | SP24-BCS-034 | `Haider@034` | CGPA 2.57, 65% / 78% / 88% attendance, one F, PKR 60,500 due, non-member |
| Sadeeque Malik | SP24-BCS-089 | `Sadeeque@089` | CGPA 3.95, A/A+ grades, ~100% attendance, merit scholarship, member |
| Ayesha Noor | SP24-BCS-042 | `Ayesha@042` | CGPA 3.45, one lab at 60%, need-based scholarship, PKR 5,000 refund, member |
| Bilal Ahmed Khan | SP24-BCS-055 | `Bilal@055` | CGPA 1.94 (probation), **10%** in Linear Algebra and **100%** in HCI, PKR 136,500 due, membership expired |

### 5.3 Data model
| Collection | Document ID | Contents |
| :--- | :--- | :--- |
| `students` | `SP24-BCS-018` | `regNo`, `rollParts`, `password`, `profile`, `courses`, `attendance`, `results`, `obe`, `feeHistory`, `challans`, `scholarships`, `reservedBooks`, `borrowHistory`, `loginHistory` |
| `library_books` | ISBN | `title`, `author`, `category`, `year`, `callNo`, `status` (Available / Reserved / Borrowed), `reservedBy`, `borrowedBy` |
| `portal_config` | `campus_info` | Shared timetable, date sheet, fee office contact, scholarship programs, grading scale, attendance policy, library filters |

### 5.4 How it works (viva talking points)
* **Login (`login.html`):** the RollNo dropdowns build the document ID (`SP24-BCS-018`). The page reads `students/SP24-BCS-018`. If it is missing it says so (and offers seeding when the collection is empty), and if the password is wrong it says so. On success it records the login in `loginHistory` and caches the student and campus config in `sessionStorage`.
* **Rendering every page:** `portal-loader.js` runs before each page script. It reads the cached record and maps it onto `PORTAL_DATA`, computing attendance %, eligibility (75% rule), grade distribution, SGPA trend, fee balance and PLOs below 50%. Page scripts stay synchronous and unchanged.
* **Freshness:** `live-sync.js` re-reads the student document in the background. If you edit a value in the Firebase Console, the page reloads once with the new value.
* **Library:** `boarding-library.html` reads `library_books` live. **Request Reservation** runs a Firestore **transaction**: it checks membership and availability, sets the book to *Reserved* and appends to the student's `reservedBooks`, all or nothing. Non-members see the button disabled.
* **Seeding:** `seed-firestore.js` writes all 21 documents in a single **batch** (atomic).
* **Fallbacks:** if Firebase is not configured or offline, login offers *Continue offline*, which verifies against the local copy in `seed-data.js`. With no session at all, pages show `data.js`. A badge in the top bar always shows the data source (*Live · Cloud Firestore*, *Offline copy*, or *Demo data*).
* **Security note:** passwords are stored in plain text and checked client-side for this lab demo only. A production system would use Firebase Authentication and locked-down security rules.
