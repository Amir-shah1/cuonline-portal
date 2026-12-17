// =====================================================================
//  faculty-feedback.js — "Faculty Feedback" tab on Courses & Marks.
// ---------------------------------------------------------------------
//  Original portal: feedback appears one week before finals and locks
//  the whole portal until it is filled, with every answer pre-set to
//  "Good (3)".
//  Redesign:
//    • open from the day after midterm week until the day before finals
//      (dates come from js/academic-calendar.js)
//    • never blocks the rest of the portal; a badge shows what is left
//    • nothing pre-selected, submit enabled only when all 10 are rated
//    • ratings saved anonymously to Firestore (faculty_feedback)
// =====================================================================

import { submitFacultyFeedback, describeFirebaseError } from "./firebase-service.js";

const QUESTIONS = [
  "Comes prepared for every class.",
  "Is punctual and regular: starts and ends classes on time.",
  "Knows the subject well, keeps it up to date and explains it clearly.",
  "Shares useful learning resources beyond the textbook.",
  "Is covering the course outline and objectives as planned.",
  "Respects students and welcomes different ideas and perspectives.",
  "Encourages class participation, discussion and consultation outside class.",
  "Assesses fairly and gives timely, helpful feedback.",
  "Guards against plagiarism and encourages original work.",
  "Maintains high standards in teaching, content and innovation."
];

const SCALE = [
  { value: 5, label: "Excellent" },
  { value: 4, label: "Very Good" },
  { value: 3, label: "Good" },
  { value: 2, label: "Average" },
  { value: 1, label: "Unsatisfactory" }
];

const session = PortalSession.get();
const isLive = !!(session && session.source === "firestore");
const term = ACADEMIC_CALENDAR.term;
const C = PortalCalendar;
const win = C.feedbackWindow();

// One feedback form per course (virtual courses have no named teacher).
const courses = PORTAL_DATA.coursesModule.summary.map(row => ({
  course: row.title,
  teacher: row.faculty === "Virtual" ? "Virtual course instructor" : row.faculty
}));
let submitted = [...PORTAL_DATA.feedbackSubmitted];
let current = null;

const $ = (id) => document.getElementById(id);

// ---------- Window banner (visibility of system status) ----------
function renderWindowNote() {
  const box = $("feedbackWindowNote");
  if (win.state === "notYet") {
    box.innerHTML = `
      <div class="info-note d-flex gap-2 align-items-start">
        <i class="bi bi-lock-fill text-indigo mt-1"></i>
        <div><strong>Faculty feedback opens after midterms</strong>, on ${C.format(win.opens)}
        (in ${win.daysUntilOpen} day${win.daysUntilOpen === 1 ? "" : "s"}), and stays open until ${C.format(win.closes)}.
        You can see your teachers below; the forms unlock automatically.</div>
      </div>`;
  } else if (win.state === "closed") {
    box.innerHTML = `
      <div class="info-note d-flex gap-2 align-items-start">
        <i class="bi bi-calendar-x text-secondary mt-1"></i>
        <div><strong>Feedback for ${term} closed on ${C.format(win.closes)}</strong>, the day before terminal exams.
        Thank you to everyone who took part.</div>
      </div>`;
  } else {
    const urgent = win.daysLeft <= 7;
    box.innerHTML = `
      <div class="alert ${urgent ? "alert-warning" : "alert-primary"} d-flex gap-2 align-items-start py-2 mb-0 small">
        <i class="bi ${urgent ? "bi-hourglass-split" : "bi-chat-square-heart"} mt-1"></i>
        <div><strong>Faculty feedback is open</strong> until ${C.format(win.closes)} ·
        <strong>${win.daysLeft} day${win.daysLeft === 1 ? "" : "s"} left</strong>.
        It takes about 2 minutes per teacher, and the rest of the portal stays available.</div>
      </div>`;
  }
}

// ---------- Teacher list ----------
function renderList() {
  const done = courses.filter(c => submitted.includes(c.course)).length;
  const pending = courses.length - done;
  $("feedbackProgressText").textContent = `${done} of ${courses.length} submitted`;
  $("feedbackProgressBar").style.width = `${Math.round((done / courses.length) * 100)}%`;
  $("feedbackProgressWrap").setAttribute("aria-valuenow", done);

  const badge = $("feedbackTabBadge");
  badge.textContent = pending;
  badge.classList.toggle("d-none", win.state !== "open" || pending === 0);

  $("feedbackCourseList").innerHTML = courses.map((c, i) => {
    const isDone = submitted.includes(c.course);
    let action;
    if (isDone) action = `<span class="status-pill ok"><i class="bi bi-check-circle-fill"></i>Submitted</span>`;
    else if (win.state === "open") action = `<button type="button" class="btn btn-sm ${current === i ? "btn-brand" : "btn-outline-primary"} py-0 px-2" data-open="${i}">${current === i ? "Filling…" : "Give Feedback"}</button>`;
    else if (win.state === "notYet") action = `<span class="text-xs text-secondary"><i class="bi bi-lock me-1"></i>Locked</span>`;
    else action = `<span class="text-xs text-secondary">Not submitted</span>`;

    return `
      <li>
        <div class="attention-item align-items-center">
          <i class="bi bi-person-circle text-secondary" aria-hidden="true"></i>
          <span class="flex-grow-1">
            <span class="attention-title d-block">${c.teacher}</span>
            <span class="attention-detail">${c.course}</span>
          </span>
          ${action}
        </div>
      </li>`;
  }).join("");

  if (win.state === "open" && pending === 0) {
    $("feedbackEmptyState").innerHTML = `
      <i class="bi bi-check2-circle fs-3 d-block mb-2 att-ok"></i>
      All ${courses.length} feedback forms are submitted. Thank you!`;
  }
}

// ---------- Form ----------
function openForm(index) {
  current = index;
  const c = courses[index];
  $("feedbackFormTitle").textContent = c.teacher;
  $("feedbackFormCourse").textContent = `${c.course} · ${term}`;
  $("feedbackComment").value = "";
  $("feedbackCommentCount").textContent = "0";

  $("feedbackQuestions").innerHTML = QUESTIONS.map((q, qi) => `
    <li class="py-2 ${qi ? "border-top" : ""}">
      <fieldset>
        <legend class="small fw-semibold mb-2" style="font-size:.82rem">${qi + 1}. ${q}</legend>
        <div class="btn-group btn-group-sm flex-wrap" role="radiogroup">
          ${SCALE.map(s => `
            <input type="radio" class="btn-check" name="q${qi}" id="q${qi}v${s.value}" value="${s.value}" required>
            <label class="btn btn-outline-secondary" for="q${qi}v${s.value}">${s.value} · ${s.label}</label>`).join("")}
        </div>
      </fieldset>
    </li>`).join("");

  $("feedbackEmptyState").classList.add("d-none");
  $("feedbackForm").classList.remove("d-none");
  updateAnswered();
  renderList();
  $("feedbackFormPanel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeForm() {
  current = null;
  $("feedbackForm").classList.add("d-none");
  $("feedbackEmptyState").classList.remove("d-none");
  renderList();
}

function readRatings() {
  return QUESTIONS.map((_, qi) => {
    const picked = document.querySelector(`input[name="q${qi}"]:checked`);
    return picked ? Number(picked.value) : null;
  });
}

function updateAnswered() {
  const answered = readRatings().filter(v => v !== null).length;
  const pill = $("feedbackAnsweredPill");
  pill.textContent = `${answered} of ${QUESTIONS.length} rated`;
  pill.className = `status-pill ${answered === QUESTIONS.length ? "ok" : "warn"}`;
  $("feedbackSubmitBtn").disabled = answered !== QUESTIONS.length;
  $("feedbackSubmitHint").textContent = answered === QUESTIONS.length
    ? "All statements rated. Ready to submit."
    : `Rate ${QUESTIONS.length - answered} more statement${QUESTIONS.length - answered === 1 ? "" : "s"} to submit.`;
}

async function handleSubmit(e) {
  e.preventDefault();
  if (current === null || win.state !== "open") return;
  const ratings = readRatings();
  if (ratings.includes(null)) return;

  const c = courses[current];
  const entry = {
    course: c.course,
    teacher: c.teacher,
    term,
    ratings,
    average: Math.round((ratings.reduce((a, b) => a + b, 0) / ratings.length) * 100) / 100,
    comment: $("feedbackComment").value.trim()
  };

  const btn = $("feedbackSubmitBtn");
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner-border spinner-border-sm me-1"></span>Submitting…`;

  try {
    if (isLive) {
      await submitFacultyFeedback(session.studentId, entry);
    }
    submitted = [...submitted, c.course];

    // Keep the cached record in step so other pages (Dashboard) see it.
    if (session) {
      PortalSession.save(session.source, { ...session.student, feedbackSubmitted: submitted }, session.config);
    } else {
      sessionStorage.setItem("cuonline_demo_feedback", JSON.stringify(submitted));
    }

    showPortalToast(
      isLive
        ? `Feedback for ${c.teacher} saved anonymously. Thank you!`
        : `Feedback for ${c.teacher} recorded on this device only. Sign in with Firestore to save it.`,
      isLive ? "success" : "warning"
    );
    closeForm();
  } catch (err) {
    showPortalToast(`Could not submit: ${err.code ? describeFirebaseError(err) : err.message}. Your answers are still here; try again.`, "warning");
  } finally {
    btn.innerHTML = `<i class="bi bi-send me-1"></i>Submit Feedback`;
    updateAnswered();
  }
}

// ---------- Wire up ----------
$("feedbackCourseList").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open]");
  if (btn) openForm(Number(btn.dataset.open));
});
$("feedbackQuestions").addEventListener("change", updateAnswered);
$("feedbackForm").addEventListener("submit", handleSubmit);
$("feedbackCancelBtn").addEventListener("click", closeForm);
$("feedbackComment").addEventListener("input", (e) => {
  $("feedbackCommentCount").textContent = e.target.value.length;
});

renderWindowNote();
renderList();

// courses.html#feedback opens this tab directly (used by the Dashboard link).
if (location.hash === "#feedback") {
  bootstrap.Tab.getOrCreateInstance(document.getElementById("tab-feedback-btn")).show();
}
