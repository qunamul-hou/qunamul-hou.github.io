(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const VALID_LANGS = ["zh", "en"];
  const VALID_TRACKS = ["all", "research", "quant", "ai", "venture"];

  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  const urlTrack = params.get("track");

  let currentLang = VALID_LANGS.includes(urlLang)
    ? urlLang
    : VALID_LANGS.includes(localStorage.getItem("qh_lang"))
      ? localStorage.getItem("qh_lang")
      : "zh";

  let currentTrack = VALID_TRACKS.includes(urlTrack) ? urlTrack : "all";
  let currentTheme = localStorage.getItem("qh_theme") === "dark" ? "dark" : "light";
  let activeModalId = null;
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function syncUrlParams() {
    const next = new URLSearchParams(window.location.search);
    if (currentLang === "en") {
      next.set("lang", "en");
    } else {
      next.delete("lang");
    }
    if (currentTrack !== "all") {
      next.set("track", currentTrack);
    } else {
      next.delete("track");
    }
    const qs = next.toString();
    const target = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
    window.history.replaceState(null, "", target);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    const icon = document.getElementById("theme-icon");
    if (!icon) return;
    if (currentTheme === "dark") {
      icon.innerHTML =
        '<circle cx="12" cy="12" r="5"></circle>' +
        '<line x1="12" y1="1" x2="12" y2="3"></line>' +
        '<line x1="12" y1="21" x2="12" y2="23"></line>' +
        '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>' +
        '<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>' +
        '<line x1="1" y1="12" x2="3" y2="12"></line>' +
        '<line x1="21" y1="12" x2="23" y2="12"></line>' +
        '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>' +
        '<line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';
    } else {
      icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("visible");
    }, 2100);
  }

  function copyText(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => {
        showToast(DATA.contact.copySuccess[currentLang] + ": " + value);
      });
    }
  }

  function externalIconSvg() {
    return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M7 7h10v10"></path></svg>';
  }

  function renderNavAndHero() {
    const L = currentLang;
    document.documentElement.lang = L === "zh" ? "zh-CN" : "en";
    document.title = DATA.meta[L].title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", DATA.meta[L].description);

    const nav = DATA.nav[L];
    document.getElementById("nav-brand-sub").textContent = nav.brandSub;
    document.getElementById("nav-showcase").textContent = nav.showcase;
    document.getElementById("nav-projects").textContent = nav.projects;
    document.getElementById("nav-education").textContent = nav.education;
    document.getElementById("nav-resumes").textContent = nav.resumes;
    document.getElementById("nav-contact").textContent = nav.contact;
    document.getElementById("lang-toggle").textContent = nav.langBtn;
    document.getElementById("theme-toggle").setAttribute("title", nav.themeLabel);

    const hero = DATA.hero[L];
    document.getElementById("hero-eyebrow").textContent = hero.eyebrow;
    document.getElementById("hero-name").textContent = hero.name;
    document.getElementById("hero-name-alt").textContent = hero.nameEn;
    document.getElementById("hero-handle").textContent = hero.handle;
    document.getElementById("hero-headline").textContent = hero.headline;
    document.getElementById("hero-summary").textContent = hero.summary;
    document.getElementById("cta-primary").textContent = hero.ctaPrimary;
    document.getElementById("cta-secondary").textContent = hero.ctaSecondary;
    document.getElementById("cta-github").textContent = hero.ctaGithub;

    document.getElementById("hero-focus").innerHTML = hero.currentFocus
      .map(
        (line) =>
          '<div class="focus-item"><span class="focus-bullet">▸</span><span>' +
          escapeHtml(line) +
          "</span></div>"
      )
      .join("");

    document.getElementById("hero-stats").innerHTML = hero.quickStats
      .map(
        (st) =>
          '<div class="stat-card">' +
          '<div class="stat-value">' +
          escapeHtml(st.value) +
          "</div>" +
          '<div class="stat-label">' +
          escapeHtml(st.label) +
          "</div>" +
          '<div class="stat-note">' +
          escapeHtml(st.note) +
          "</div>" +
          "</div>"
      )
      .join("");
  }

  function renderShowcases() {
    const L = currentLang;
    const sc = DATA.liveShowcases;
    document.getElementById("showcases-title").textContent = sc.sectionTitle[L];
    document.getElementById("showcases-subtitle").textContent = sc.sectionSubtitle[L];

    document.getElementById("showcases-grid").innerHTML = sc.items
      .map((item) => {
        const tags = item.stack
          .map((t) => '<span class="tech-tag">' + escapeHtml(t) + "</span>")
          .join("");
        return (
          '<article class="showcase-card">' +
          "<div>" +
          '<div class="live-pill"><span class="live-pulse"></span><span>' +
          escapeHtml(item.badge[L]) +
          "</span></div>" +
          '<h3 class="showcase-title">' +
          escapeHtml(item.title[L]) +
          "</h3>" +
          '<p class="showcase-subtitle">' +
          escapeHtml(item.subtitle[L]) +
          "</p>" +
          '<p class="showcase-desc">' +
          escapeHtml(item.description[L]) +
          "</p>" +
          '<div class="tag-list">' +
          tags +
          "</div>" +
          "</div>" +
          '<div class="card-links">' +
          '<a class="link-chip primary" href="' +
          escapeHtml(item.liveUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          "<span>" +
          escapeHtml(item.liveLabel[L]) +
          "</span>" +
          externalIconSvg() +
          "</a>" +
          '<a class="link-chip" href="' +
          escapeHtml(item.repoUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          "<span>" +
          escapeHtml(item.repoLabel[L]) +
          "</span>" +
          externalIconSvg() +
          "</a>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderFiltersAndProjects() {
    const L = currentLang;
    document.getElementById("work-title").textContent = DATA.filters.sectionTitle[L];
    document.getElementById("work-subtitle").textContent = DATA.filters.sectionSubtitle[L];

    const filterBar = document.getElementById("filter-bar");
    filterBar.innerHTML = DATA.filters.tabs
      .map((tab) => {
        const count =
          tab.id === "all"
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.categories.includes(tab.id)).length;
        const activeClass = tab.id === currentTrack ? " active" : "";
        return (
          '<button type="button" role="tab" aria-selected="' +
          (tab.id === currentTrack ? "true" : "false") +
          '" class="filter-tab' +
          activeClass +
          '" data-track="' +
          escapeHtml(tab.id) +
          '">' +
          "<span>" +
          escapeHtml(tab[L]) +
          "</span>" +
          '<span class="filter-count">' +
          count +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    filterBar.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTrack = btn.getAttribute("data-track");
        if (VALID_TRACKS.includes(nextTrack)) {
          currentTrack = nextTrack;
          syncUrlParams();
          renderFiltersAndProjects();
        }
      });
    });

    const visibleProjects =
      currentTrack === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.categories.includes(currentTrack));

    const detailBtnText = L === "zh" ? "查看技术细节与方法论 →" : "Technical Details & Methodology →";

    document.getElementById("projects-grid").innerHTML = visibleProjects
      .map((proj, idx) => {
        const isFullWidth = proj.id === "crypto-pattern-fusion" && (currentTrack === "all" || idx === 0);
        const statusClass =
          proj.statusType === "completed"
            ? "status-completed"
            : proj.statusType === "ongoing"
              ? "status-ongoing"
              : "status-proposal";

        const metricsHtml =
          proj.metrics && proj.metrics.length
            ? '<div class="project-metrics">' +
              proj.metrics
                .map(
                  (m) =>
                    '<div class="mini-metric">' +
                    '<div class="mini-metric-val">' +
                    escapeHtml(m.value) +
                    "</div>" +
                    '<div class="mini-metric-lbl">' +
                    escapeHtml(m.label[L]) +
                    "</div>" +
                    "</div>"
                )
                .join("") +
              "</div>"
            : "";

        const boundaryHtml = proj.boundaryNote
          ? '<div class="boundary-box">' + escapeHtml(proj.boundaryNote[L]) + "</div>"
          : "";

        const stackHtml = proj.stack
          .map((s) => '<span class="tech-tag">' + escapeHtml(s) + "</span>")
          .join("");

        const linksHtml = (proj.links || [])
          .map(
            (lnk) =>
              '<a class="link-chip' +
              (lnk.type === "live" ? " primary" : "") +
              '" href="' +
              escapeHtml(lnk.url) +
              '" target="_blank" rel="noopener noreferrer">' +
              "<span>" +
              escapeHtml(lnk.label[L]) +
              "</span>" +
              externalIconSvg() +
              "</a>"
          )
          .join("");

        return (
          '<article class="project-card' +
          (isFullWidth ? " span-full" : "") +
          '">' +
          '<div class="project-meta-top">' +
          '<div class="domain-period">' +
          '<span class="domain-label">' +
          escapeHtml(proj.domainTag[L]) +
          "</span>" +
          "<span>·</span>" +
          '<span class="period-label">' +
          escapeHtml(proj.period[L]) +
          "</span>" +
          "</div>" +
          '<span class="status-badge ' +
          statusClass +
          '">' +
          escapeHtml(proj.statusLabel[L]) +
          "</span>" +
          "</div>" +
          '<h3 class="project-title">' +
          escapeHtml(proj.title[L]) +
          "</h3>" +
          '<p class="project-role">' +
          escapeHtml(proj.role[L]) +
          "</p>" +
          '<p class="project-summary">' +
          escapeHtml(proj.summary[L]) +
          "</p>" +
          metricsHtml +
          boundaryHtml +
          '<div class="tag-list">' +
          stackHtml +
          "</div>" +
          '<div class="project-footer">' +
          '<button type="button" class="detail-btn" data-project-id="' +
          escapeHtml(proj.id) +
          '">' +
          escapeHtml(detailBtnText) +
          "</button>" +
          '<div class="card-links">' +
          linksHtml +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    document.querySelectorAll(".detail-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.getAttribute("data-project-id"));
      });
    });
  }

  function renderEducationAndSkills() {
    const L = currentLang;
    const es = DATA.educationAndSkills;
    document.getElementById("edu-section-title").textContent = es.sectionTitle[L];

    const edu = es.education[L];
    document.getElementById("edu-panel").innerHTML =
      '<h3 class="edu-school">' +
      escapeHtml(edu.school) +
      "</h3>" +
      '<p class="edu-degree">' +
      escapeHtml(edu.degree) +
      "</p>" +
      '<div class="edu-period">' +
      escapeHtml(edu.period) +
      " · " +
      escapeHtml(edu.location) +
      "</div>" +
      '<div class="edu-gpa">' +
      escapeHtml(edu.gpaLine) +
      "</div>" +
      '<h4 class="sub-heading">' +
      escapeHtml(edu.coursesTitle) +
      "</h4>" +
      '<div class="course-list">' +
      edu.courses
        .map(
          (c) =>
            '<div class="course-row"><span>' +
            escapeHtml(c.name) +
            '</span><span class="course-score">' +
            escapeHtml(c.score) +
            "</span></div>"
        )
        .join("") +
      "</div>" +
      '<h4 class="sub-heading">' +
      escapeHtml(edu.activitiesTitle) +
      "</h4>" +
      '<ul class="activity-list">' +
      edu.activities.map((a) => "<li>" + escapeHtml(a) + "</li>").join("") +
      "</ul>";

    document.getElementById("skills-panel").innerHTML = es.skillGroups
      .map(
        (grp) =>
          '<div class="skill-group">' +
          '<h3 class="skill-group-title">' +
          escapeHtml(grp.title[L]) +
          "</h3>" +
          '<div class="tag-list" style="margin-bottom:0">' +
          grp.items.map((it) => '<span class="tech-tag">' + escapeHtml(it) + "</span>").join("") +
          "</div>" +
          "</div>"
      )
      .join("");
  }

  function renderResumes() {
    const L = currentLang;
    const r = DATA.resumes;
    document.getElementById("resumes-title").textContent = r.sectionTitle[L];
    document.getElementById("resumes-subtitle").textContent = r.sectionSubtitle[L];

    document.getElementById("cv-grid").innerHTML = r.items
      .map(
        (cv) =>
          '<article class="cv-card">' +
          '<div class="cv-card-top">' +
          '<span class="cv-tag">' +
          escapeHtml(cv.tag[L]) +
          "</span>" +
          '<span class="cv-updated">' +
          escapeHtml(cv.updated[L]) +
          "</span>" +
          "</div>" +
          '<h3 class="cv-title">' +
          escapeHtml(cv.title[L]) +
          "</h3>" +
          '<p class="cv-desc">' +
          escapeHtml(cv.desc[L]) +
          "</p>" +
          '<div class="cv-actions">' +
          '<a class="link-chip primary" href="' +
          escapeHtml(cv.file) +
          '" download="' +
          escapeHtml(cv.downloadName) +
          '">' +
          "<span>" +
          escapeHtml(r.downloadLabel[L]) +
          "</span>" +
          "</a>" +
          '<a class="link-chip" href="' +
          escapeHtml(cv.file) +
          '" target="_blank" rel="noopener noreferrer">' +
          "<span>" +
          escapeHtml(r.previewLabel[L]) +
          "</span>" +
          externalIconSvg() +
          "</a>" +
          "</div>" +
          "</article>"
      )
      .join("");
  }

  function renderContact() {
    const L = currentLang;
    const c = DATA.contact;
    document.getElementById("contact-title").textContent = c.sectionTitle[L];
    document.getElementById("contact-subtitle").textContent = c.sectionSubtitle[L];

    const emailLabel = L === "zh" ? "电子邮箱" : "Email";
    const phoneLabel = L === "zh" ? "电话 / 微信同号联系" : "Phone (China)";
    const githubLabel = "GitHub";
    const locLabel = L === "zh" ? "所在城市与院校" : "Location & Affiliation";

    document.getElementById("contact-box").innerHTML =
      '<div class="contact-availability"><span class="live-pulse"></span><span>' +
      escapeHtml(c.availability[L]) +
      "</span></div>" +
      '<div class="contact-grid">' +
      '<div class="contact-item">' +
      '<div class="contact-label"><span>' +
      escapeHtml(emailLabel) +
      '</span><button type="button" class="copy-badge" data-copy="' +
      escapeHtml(c.email) +
      '">' +
      escapeHtml(c.copyHint[L]) +
      "</button></div>" +
      '<a class="contact-value" href="mailto:' +
      escapeHtml(c.email) +
      '">' +
      escapeHtml(c.email) +
      "</a>" +
      "</div>" +
      '<div class="contact-item">' +
      '<div class="contact-label"><span>' +
      escapeHtml(phoneLabel) +
      '</span><button type="button" class="copy-badge" data-copy="' +
      escapeHtml(c.phoneRaw) +
      '">' +
      escapeHtml(c.copyHint[L]) +
      "</button></div>" +
      '<a class="contact-value" href="tel:' +
      escapeHtml(c.phoneRaw) +
      '">' +
      escapeHtml(c.phoneDisplay) +
      "</a>" +
      "</div>" +
      '<div class="contact-item">' +
      '<div class="contact-label"><span>' +
      escapeHtml(githubLabel) +
      "</span></div>" +
      '<a class="contact-value" href="' +
      escapeHtml(c.githubUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(c.githubDisplay) +
      "</a>" +
      "</div>" +
      '<div class="contact-item">' +
      '<div class="contact-label"><span>' +
      escapeHtml(locLabel) +
      "</span></div>" +
      '<span class="contact-value" style="font-family:var(--font-sans)">' +
      escapeHtml(c.location[L]) +
      "</span>" +
      "</div>" +
      "</div>";

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.getAttribute("data-copy"));
      });
    });

    document.getElementById("footer-note").textContent = c.footerNote[L];
  }

  function openModal(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    if (!proj) return;
    activeModalId = projectId;
    const L = currentLang;
    const ml = DATA.modalLabels[L];
    const statusClass =
      proj.statusType === "completed"
        ? "status-completed"
        : proj.statusType === "ongoing"
          ? "status-ongoing"
          : "status-proposal";

    const linksSection =
      proj.links && proj.links.length
        ? '<h4 class="sub-heading">' +
          escapeHtml(ml.links) +
          "</h4>" +
          '<div class="card-links">' +
          proj.links
            .map(
              (lnk) =>
                '<a class="link-chip' +
                (lnk.type === "live" ? " primary" : "") +
                '" href="' +
                escapeHtml(lnk.url) +
                '" target="_blank" rel="noopener noreferrer">' +
                "<span>" +
                escapeHtml(lnk.label[L]) +
                "</span>" +
                externalIconSvg() +
                "</a>"
            )
            .join("") +
          "</div>"
        : "";

    const boundaryHtml = proj.boundaryNote
      ? '<div class="boundary-box">' + escapeHtml(proj.boundaryNote[L]) + "</div>"
      : "";

    document.getElementById("modal-content").innerHTML =
      '<div class="modal-header">' +
      "<div>" +
      '<div class="domain-period" style="margin-bottom:8px">' +
      '<span class="domain-label">' +
      escapeHtml(proj.domainTag[L]) +
      "</span>" +
      "<span>·</span>" +
      '<span class="period-label">' +
      escapeHtml(proj.period[L]) +
      "</span>" +
      '<span class="status-badge ' +
      statusClass +
      '">' +
      escapeHtml(proj.statusLabel[L]) +
      "</span>" +
      "</div>" +
      '<h3 class="project-title" id="modal-title" style="font-size:20px">' +
      escapeHtml(proj.title[L]) +
      "</h3>" +
      '<p class="project-role" style="margin-bottom:0">' +
      escapeHtml(proj.role[L]) +
      "</p>" +
      "</div>" +
      '<button type="button" class="modal-close" id="modal-close-btn">' +
      escapeHtml(ml.close) +
      "</button>" +
      "</div>" +
      '<p class="project-summary">' +
      escapeHtml(proj.summary[L]) +
      "</p>" +
      '<h4 class="sub-heading">' +
      escapeHtml(ml.highlights) +
      "</h4>" +
      '<ul class="modal-list">' +
      proj.highlights[L].map((h) => "<li>" + escapeHtml(h) + "</li>").join("") +
      "</ul>" +
      boundaryHtml +
      '<h4 class="sub-heading">' +
      escapeHtml(ml.stack) +
      "</h4>" +
      '<div class="tag-list">' +
      proj.stack.map((s) => '<span class="tech-tag">' + escapeHtml(s) + "</span>").join("") +
      "</div>" +
      linksSection;

    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("project-modal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    activeModalId = null;
    document.getElementById("project-modal").classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderAll() {
    renderNavAndHero();
    renderShowcases();
    renderFiltersAndProjects();
    renderEducationAndSkills();
    renderResumes();
    renderContact();
    if (activeModalId) openModal(activeModalId);
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    localStorage.setItem("qh_lang", currentLang);
    syncUrlParams();
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    localStorage.setItem("qh_theme", currentTheme);
    applyTheme();
  });

  document.getElementById("project-modal").addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModalId) closeModal();
  });

  applyTheme();
  renderAll();
})();
