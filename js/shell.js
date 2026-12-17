function renderPortalShell(pageTitle, activeKey) {
  const s = PORTAL_DATA.student;

  const navItems = [
    { group: "Overview", items: [
      { key: "dashboard", label: "Dashboard", href: "index.html", icon: "bi-house-door" },
      { key: "ecard", label: "Student E-Card", href: "student-ecard.html", icon: "bi-person-vcard" }
    ]},
    { group: "Academics", items: [
        { key: "courses", label: "Courses & Marks", href: "courses.html", icon: "bi-book" },
        { key: "portal", label: "Course Portal", href: "course-portal.html", icon: "bi-folder2" },
        { key: "result", label: "Result Card", href: "result-card.html", icon: "bi-card-checklist" },
        { key: "obe", label: "OBE (CLO / PLO)", href: "obe.html", icon: "bi-diagram-3" },
    ]},
    { group: "Schedule & Exams", items: [
        { key: "calendar", label: "Academic Calendar", href: "academic-calendar.html", icon: "bi-calendar-range" },
        { key: "timetable", label: "Time Table", href: "timetable.html", icon: "bi-calendar3" },
        { key: "datesheet", label: "Date Sheet", href: "datesheet.html", icon: "bi-calendar-event" },
        { key: "coupon", label: "Exam Entry Coupon", href: "entry-coupon.html", icon: "bi-ticket" },
    ]},
    { group: "Finance", items: [
      { key: "fee", label: "Fee Challans & History", href: "fee.html", icon: "bi-receipt" },
      { key: "scholarship", label: "Scholarships & Sibling", href: "scholarships-siblings.html", icon: "bi-mortarboard" },
    ]},
    { group: "Services", items: [
      { key: "aps", label: "Application Processing", href: "applications.html", icon: "bi-send" },
      { key: "boarding", label: "Boarding & Library", href: "boarding-library.html", icon: "bi-building" },
      { key: "clearance", label: "University Clearance", href: "clearance.html", icon: "bi-check-square" },
    ]},
    { group: "Account", items: [
      { key: "app", label: "Mobile App Activation", href: "mobile-app.html", icon: "bi-phone" },
      { key: "settings", label: "Settings", href: "settings.html", icon: "bi-sliders" },
    ]}
  ];

  const navHtml = navItems.map(grp => `
    <div class="nav-group-label">${grp.group}</div>
    ${grp.items.map(item => `
      <a class="nav-link ${item.key === activeKey ? "active" : ""}" href="${item.href}">
        <i class="bi ${item.icon}"></i>
        <span>${item.label}</span>
      </a>
    `).join("")}
  `).join("");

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
        <nav class="py-2">${navHtml}</nav>
      </aside>
    `;
  }

  const drawerMount = document.getElementById("mobileDrawerBody");
  if (drawerMount) {
    drawerMount.innerHTML = `<nav class="py-1">${navHtml}</nav>`;
  }

  const topbarMount = document.getElementById("topbarMount");
  if (topbarMount) {
    topbarMount.innerHTML = `
      <header class="app-topbar">
        <div class="d-flex align-items-center gap-2">
          <button class="btn btn-sm btn-outline-secondary d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileNavDrawer" aria-label="Open navigation">
            <i class="bi bi-list"></i>
          </button>
          <div>
            <h1 class="page-title">${pageTitle}</h1>
            <div class="student-meta-strip num-tabular">
              ${s.name} · ${s.rollNo} · ${s.section} · Advisor: ${s.advisor}
            </div>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3 small flex-wrap justify-content-end">
          ${s.standingOk === false
            ? `<span class="status-warn"><i class="bi bi-exclamation-triangle-fill me-1"></i>${s.standingNote}</span>`
            : `<span class="status-ok"><i class="bi bi-check-circle-fill me-1"></i>${s.standingNote}</span>`}
          ${renderDataSourceBadge()}
          <a href="settings.html#password" class="text-decoration-none text-secondary">Password</a>
          <a href="login.html" id="signOutLink" class="text-decoration-none text-secondary">Sign Out</a>
        </div>
      </header>
    `;

    // Signing out removes the cached student session (see portal-loader.js).
    document.getElementById("signOutLink").addEventListener("click", () => {
      if (window.PortalSession) window.PortalSession.clear();
    });
  }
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
    <span class="rounded-pill px-2 py-1" title="Data source" style="background:${styles.bg}; color:${styles.color}; font-weight:600;">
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
