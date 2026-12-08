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
      { key: "result", label: "Result Card", href: "results-obe.html#result", icon: "bi-card-checklist" },
      { key: "obe", label: "OBE (CLO / PLO)", href: "results-obe.html#obe", icon: "bi-diagram-3" }
    ]},
    { group: "Schedule & Exams", items: [
        { key: "timetable", label: "Time Table", href: "timetable.html", icon: "bi-calendar3" },
        { key: "datesheet", label: "Date Sheet", href: "datesheet.html", icon: "bi-calendar-event" },
        { key: "coupon", label: "Exam Entry Coupon", href: "entry-coupon.html", icon: "bi-ticket" },
    ]},
    { group: "Finance", items: [
      { key: "fee", label: "Fee Challans & History", href: "finance.html#fee", icon: "bi-receipt" },
      { key: "scholarship", label: "Scholarships & Sibling", href: "finance.html#scholarship", icon: "bi-mortarboard" }
    ]},
    { group: "Services", items: [
      { key: "aps", label: "Application Processing", href: "services.html#aps", icon: "bi-send" },
      { key: "boarding", label: "Boarding & Library", href: "services.html#boarding", icon: "bi-building" },
      { key: "clearance", label: "University Clearance", href: "services.html#clearance", icon: "bi-check-square" }
    ]},
    { group: "Account", items: [
      { key: "app", label: "Mobile App Activation", href: "account.html#app", icon: "bi-phone" },
      { key: "settings", label: "Settings", href: "account.html#settings", icon: "bi-sliders" }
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
        <div class="d-flex align-items-center gap-3 small">
          <span class="status-ok"><i class="bi bi-check-circle-fill me-1"></i>${s.standingNote}</span>
          <a href="account.html#settings" class="text-decoration-none text-secondary">Password</a>
          <a href="#signout" class="text-decoration-none text-secondary">Sign Out</a>
        </div>
      </header>
    `;
  }
}