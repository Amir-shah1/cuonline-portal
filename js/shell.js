// =====================================================================
//  shell.js — the parts every page shares: sidebar, mobile drawer,
//  top bar (Quick Find, notifications, account links), skip link,
//  back-to-top button and toast messages.
// =====================================================================

// Every page in the portal. `keywords` let Quick Find match the words
// students actually type ("gpa", "challan", "attendance") — recognition
// rather than recall of our menu names.
const PORTAL_NAV = [
  { group: "Overview", items: [
    { key: "dashboard", label: "Dashboard", href: "index.html", icon: "bi-house-door", keywords: "home overview summary" },
    { key: "ecard", label: "Student E-Card", href: "student-ecard.html", icon: "bi-person-vcard", keywords: "id card identity qr" }
  ]},
  { group: "Academics", items: [
    { key: "courses", label: "Courses & Marks", href: "courses.html", icon: "bi-book", keywords: "attendance marks quiz assignment proceedings feedback teacher review" },
    { key: "portal", label: "Course Portal", href: "course-portal.html", icon: "bi-folder2", keywords: "assignments upload submit lecture notes mcq test" },
    { key: "result", label: "Result Card", href: "result-card.html", icon: "bi-card-checklist", keywords: "gpa cgpa sgpa grades transcript result" },
    { key: "obe", label: "OBE (CLO / PLO)", href: "obe.html", icon: "bi-diagram-3", keywords: "clo plo outcomes obe attainment" }
  ]},
  { group: "Schedule & Exams", items: [
    { key: "calendar", label: "Academic Calendar", href: "academic-calendar.html", icon: "bi-calendar-range", keywords: "semester schedule deadlines drop withdraw freeze midterm dates" },
    { key: "timetable", label: "Time Table", href: "timetable.html", icon: "bi-calendar3", keywords: "classes schedule room lecture today" },
    { key: "datesheet", label: "Date Sheet", href: "datesheet.html", icon: "bi-calendar-event", keywords: "exams final terminal dates seat" },
    { key: "coupon", label: "Exam Entry Coupon", href: "entry-coupon.html", icon: "bi-ticket", keywords: "admit card roll number slip seat print" }
  ]},
  { group: "Finance", items: [
    { key: "fee", label: "Fee Challans & History", href: "fee.html", icon: "bi-receipt", keywords: "fee challan dues payment 1bill voucher" },
    { key: "scholarship", label: "Scholarships & Sibling", href: "scholarships-siblings.html", icon: "bi-mortarboard", keywords: "scholarship financial aid sibling discount" }
  ]},
  { group: "Services", items: [
    { key: "aps", label: "Application Processing", href: "applications.html", icon: "bi-send", keywords: "application transcript letter certificate request status" },
    { key: "boarding", label: "Boarding & Library", href: "boarding-library.html", icon: "bi-building", keywords: "library book reserve hostel boarding" },
    { key: "clearance", label: "University Clearance", href: "clearance.html", icon: "bi-check-square", keywords: "clearance degree passout" }
  ]},
  { group: "Account", items: [
    { key: "app", label: "Mobile App Activation", href: "mobile-app.html", icon: "bi-phone", keywords: "mobile app android activate" },
    { key: "settings", label: "Settings", href: "settings.html", icon: "bi-sliders", keywords: "password profile email phone login history" }
  ]}
];

function renderPortalShell(pageTitle, activeKey) {
  const s = PORTAL_DATA.student;

  const navHtml = PORTAL_NAV.map(grp => `
    <div class="nav-group-label">${grp.group}</div>
    ${grp.items.map(item => `
      <a class="nav-link ${item.key === activeKey ? "active" : ""}" href="${item.href}" ${item.key === activeKey ? 'aria-current="page"' : ""}>
        <i class="bi ${item.icon}" aria-hidden="true"></i>
        <span>${item.label}</span>
      </a>
    `).join("")}
  `).join("");

  // Skip link: keyboard and screen-reader users jump past the menu.
  const main = document.querySelector(".app-content");
  if (main) {
    main.id = main.id || "main";
    main.setAttribute("tabindex", "-1");
    document.body.insertAdjacentHTML("afterbegin",
      `<a class="skip-link" href="#${main.id}">Skip to main content</a>`);
  }

  const sidebarMount = document.getElementById("sidebarMount");
  if (sidebarMount) {
    sidebarMount.innerHTML = `
      <aside class="app-sidebar">
        <div class="brand-block">
          <img src="assets/comsats-logo.png" alt="COMSATS University Islamabad logo" class="brand-logo" />
          <div>
            <div class="brand-title">COMSATS CuOnline</div>
            <div class="brand-sub">Abbottabad Campus • SIS</div>
          </div>
        </div>
        <nav class="py-2" aria-label="Portal pages">${navHtml}</nav>
      </aside>
    `;
  }

  const drawerMount = document.getElementById("mobileDrawerBody");
  if (drawerMount) {
    drawerMount.innerHTML = `<nav class="py-1" aria-label="Portal pages">${navHtml}</nav>`;
  }

  const notes = collectNotifications();

  const topbarMount = document.getElementById("topbarMount");
  if (topbarMount) {
    topbarMount.innerHTML = `
      <header class="app-topbar">
        <div class="d-flex align-items-center gap-2 min-w-0">
          <button class="btn btn-sm btn-outline-secondary d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileNavDrawer" aria-label="Open navigation">
            <i class="bi bi-list"></i>
          </button>
          <div class="min-w-0">
            <h1 class="page-title">${pageTitle}</h1>
            <div class="student-meta-strip num-tabular text-truncate">
              ${s.name} · ${s.rollNo} · ${s.section} · Advisor: ${s.advisor}
            </div>
          </div>
        </div>
        <div class="d-flex align-items-center gap-2 small flex-wrap justify-content-end">
          ${s.standingOk === false
            ? `<span class="status-warn d-none d-xl-inline"><i class="bi bi-exclamation-triangle-fill me-1"></i>${s.standingNote}</span>`
            : `<span class="status-ok d-none d-xl-inline"><i class="bi bi-check-circle-fill me-1"></i>${s.standingNote}</span>`}
          ${renderDataSourceBadge()}

          <button type="button" class="btn btn-sm btn-outline-secondary topbar-search" id="quickFindBtn" aria-label="Find a page (Ctrl+K)">
            <i class="bi bi-search"></i><span class="d-none d-md-inline ms-1">Find a page</span>
            <kbd class="d-none d-md-inline ms-2">Ctrl K</kbd>
          </button>

          <div class="dropdown">
            <button type="button" class="btn btn-sm btn-outline-secondary position-relative" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false"
                    aria-label="Notifications${notes.length ? `, ${notes.length} need attention` : ""}">
              <i class="bi bi-bell"></i>
              ${notes.length ? `<span class="notif-count">${notes.length}</span>` : ""}
            </button>
            <div class="dropdown-menu dropdown-menu-end notif-menu p-0 shadow-sm">
              <div class="notif-head">Notifications</div>
              ${notes.length
                ? notes.map(n => `
                    <a class="dropdown-item notif-item" href="${n.href}">
                      <i class="bi ${n.icon} ${n.cls}" aria-hidden="true"></i>
                      <span><span class="d-block fw-semibold">${n.title}</span><span class="text-xs text-secondary">${n.detail}</span></span>
                    </a>`).join("")
                : `<div class="px-3 py-3 small text-secondary"><i class="bi bi-check2-circle me-1"></i>You're all caught up.</div>`}
            </div>
          </div>

          <div class="dropdown">
            <button type="button" class="btn btn-sm btn-outline-secondary" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account menu">
              <i class="bi bi-person-circle"></i><span class="d-none d-md-inline ms-1">${s.name.split(" ")[0]}</span>
            </button>
            <ul class="dropdown-menu dropdown-menu-end small shadow-sm">
              <li><a class="dropdown-item" href="settings.html#profile"><i class="bi bi-person me-2"></i>My Profile</a></li>
              <li><a class="dropdown-item" href="settings.html#password"><i class="bi bi-key me-2"></i>Change Password</a></li>
              <li><a class="dropdown-item" href="settings.html#login-history"><i class="bi bi-clock-history me-2"></i>Login History</a></li>
              <li><hr class="dropdown-divider" /></li>
              <li><a class="dropdown-item text-danger" href="login.html" id="signOutLink"><i class="bi bi-box-arrow-right me-2"></i>Sign Out</a></li>
            </ul>
          </div>
        </div>
      </header>
    `;

    // Signing out removes the cached student session (see portal-loader.js).
    document.getElementById("signOutLink").addEventListener("click", () => {
      if (window.PortalSession) window.PortalSession.clear();
    });
    document.getElementById("quickFindBtn").addEventListener("click", openQuickFind);
  }

  setupQuickFindShortcut();
  setupBackToTop();
}

// ---------------------------------------------------------------------
//  Notifications: the same rules as the Dashboard's "Needs Your Attention",
//  available on every page (Nielsen: visibility of system status).
// ---------------------------------------------------------------------
function collectNotifications() {
  const notes = [];
  const kpis = PORTAL_DATA.kpis || {};
  const att = PORTAL_DATA.overallAttendance;
  const min = window.PortalUtil ? PortalUtil.ATTENDANCE_MIN : 80;

  if (att) {
    const short = att.values.filter(v => v < min).length;
    if (short) notes.push({ icon: "bi-exclamation-triangle-fill", cls: "text-danger", title: `${short} course${short > 1 ? "s" : ""} below ${min}% attendance`, detail: "Check eligibility on Courses & Marks", href: "courses.html" });
  }

  const pending = Number(kpis.pendingAssignments) || 0;
  if (pending) notes.push({ icon: "bi-journal-text", cls: "status-warn", title: `${pending} assignment${pending > 1 ? "s" : ""} pending`, detail: "Submit on the Course Portal", href: "course-portal.html#pending" });

  const dues = parseFloat(String(kpis.outstandingDues || "").replace(/[^0-9.]/g, "")) || 0;
  if (dues > 0) notes.push({ icon: "bi-receipt", cls: "text-danger", title: `Fee outstanding: PKR ${dues.toLocaleString("en-US")}`, detail: "Pay through 1Bill", href: "fee.html" });

  if (typeof PortalCalendar !== "undefined") {
    const win = PortalCalendar.feedbackWindow();
    const fbLeft = PORTAL_DATA.coursesModule.summary.length - (PORTAL_DATA.feedbackSubmitted || []).length;
    if (win.state === "open" && fbLeft > 0) {
      notes.push({ icon: "bi-chat-square-text", cls: "status-warn", title: `${fbLeft} faculty feedback form${fbLeft > 1 ? "s" : ""} to fill`, detail: `Closes ${PortalCalendar.format(win.closes)}`, href: "courses.html#feedback" });
    }

    // Student deadlines and exams in the next 7 days
    const today = PortalCalendar.today();
    ACADEMIC_CALENDAR.events
      .filter(ev => ev.category === "deadline" || ev.category === "exam")
      .forEach(ev => {
        const days = PortalCalendar.daysBetween(today, PortalCalendar.parse(ev.start));
        if (days >= 0 && days <= 7) {
          notes.push({ icon: "bi-calendar-event", cls: "text-indigo", title: ev.title, detail: days === 0 ? "Today" : `In ${days} day${days > 1 ? "s" : ""} · ${PortalCalendar.format(PortalCalendar.parse(ev.start))}`, href: "academic-calendar.html" });
        }
      });
  }
  return notes;
}

// ---------------------------------------------------------------------
//  Quick Find (Ctrl+K): type a few letters, press Enter to open a page.
//  Shortcut for experienced users; the sidebar stays for everyone else
//  (Nielsen: flexibility and efficiency of use).
// ---------------------------------------------------------------------
function openQuickFind() {
  let modalEl = document.getElementById("quickFindModal");
  if (!modalEl) {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="modal fade" id="quickFindModal" tabindex="-1" aria-labelledby="quickFindLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header py-2">
              <i class="bi bi-search text-secondary me-2"></i>
              <label for="quickFindInput" id="quickFindLabel" class="visually-hidden">Find a page</label>
              <input type="search" id="quickFindInput" class="form-control border-0 shadow-none" placeholder="Type a page or topic, e.g. gpa, fee, exams…" autocomplete="off" />
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-0">
              <ul class="list-unstyled mb-0" id="quickFindResults" role="listbox" aria-label="Matching pages"></ul>
            </div>
            <div class="modal-footer py-1 justify-content-start text-xs text-secondary">
              <span><kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close</span>
            </div>
          </div>
        </div>
      </div>`);
    modalEl = document.getElementById("quickFindModal");

    const input = document.getElementById("quickFindInput");
    const list = document.getElementById("quickFindResults");
    const all = PORTAL_NAV.flatMap(g => g.items.map(i => ({ ...i, group: g.group })));
    let matches = all;
    let active = 0;

    const render = () => {
      list.innerHTML = matches.length
        ? matches.map((m, i) => `
            <li role="option" aria-selected="${i === active}">
              <a href="${m.href}" class="quick-find-item ${i === active ? "active" : ""}">
                <i class="bi ${m.icon}" aria-hidden="true"></i>
                <span class="flex-grow-1">${m.label}</span>
                <span class="text-xs text-secondary">${m.group}</span>
              </a>
            </li>`).join("")
        : `<li class="px-3 py-3 small text-secondary">No page matches “${input.value}”. Try a word like fee, exam or gpa.</li>`;
    };

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      matches = q
        ? all.filter(m => `${m.label} ${m.group} ${m.keywords}`.toLowerCase().includes(q))
        : all;
      active = 0;
      render();
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { active = Math.min(active + 1, matches.length - 1); render(); e.preventDefault(); }
      if (e.key === "ArrowUp") { active = Math.max(active - 1, 0); render(); e.preventDefault(); }
      if (e.key === "Enter" && matches[active]) location.href = matches[active].href;
    });
    modalEl.addEventListener("shown.bs.modal", () => { input.value = ""; matches = all; active = 0; render(); input.focus(); });
  }
  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function setupQuickFindShortcut() {
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openQuickFind();
    }
  });
}

// Back-to-top button on long pages (Result Card, OBE, Course Portal).
function setupBackToTop() {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-brand back-to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = `<i class="bi bi-arrow-up"></i>`;
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(btn);
  const toggle = () => btn.classList.toggle("show", window.scrollY > 600);
  window.addEventListener("scroll", toggle, { passive: true });
  toggle();
}

// Small pill showing where the page's data came from (Firestore / offline / demo).
function renderDataSourceBadge() {
  const src = PORTAL_DATA.dataSource || { mode: "demo", label: "Demo data (js/data.js)" };
  const styles = {
    live: { icon: "bi-cloud-check-fill", color: "#15657a", bg: "#e6f4f1" },
    offline: { icon: "bi-hdd-fill", color: "#8a5a00", bg: "#fff6e0" },
    demo: { icon: "bi-file-earmark-code", color: "#435060", bg: "#eef1f5" }
  }[src.mode];
  return `
    <span class="rounded-pill px-2 py-1 d-none d-sm-inline" title="Data source" style="background:${styles.bg}; color:${styles.color}; font-weight:600;">
      <i class="bi ${styles.icon} me-1"></i>${src.label}
    </span>
  `;
}

// Non-blocking feedback message (bottom-right). Replaces alert() pop-ups so the
// student keeps their place on the page (Nielsen: visibility of system status).
// type: "info" | "success" | "warning"
function showPortalToast(message, type = "info") {
  let wrap = document.querySelector(".portal-toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "portal-toast-wrap";
    wrap.setAttribute("aria-live", "polite");
    document.body.appendChild(wrap);
  }

  const icons = { info: "bi-info-circle-fill", success: "bi-check-circle-fill", warning: "bi-exclamation-triangle-fill" };
  const toast = document.createElement("div");
  toast.className = `alert alert-${type === "info" ? "primary" : type} shadow-sm py-2 px-3 mb-2 d-flex align-items-start gap-2 small`;
  toast.setAttribute("role", "status");
  toast.style.maxWidth = "360px";
  toast.innerHTML = `<i class="bi ${icons[type] || icons.info} mt-1"></i><span></span>`;
  toast.querySelector("span").textContent = message;
  wrap.appendChild(toast);

  setTimeout(() => toast.remove(), 4000);
}
