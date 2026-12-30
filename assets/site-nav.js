/* =========================================================================
   WZFS ICT · Universal Easy Navigation & Quick-Jump Palette (site-nav.js)
   - Works offline & across all folder depths (/, /practice/, /study-guides/, /primary/)
   - Automatically skips when embedded inside studio iframes (?embed=1)
   - Integrates cleanly into existing .grade-bar / .topbar / simulator headers,
     or injects a slim 3-zone top bar on subpages that do not have one.
   - Provides Ctrl+K / "/" Quick Jump search overlay across all canonical pages
     plus direct link to the Interactive Sitemap Mind Map (/sitemap.html).
   ========================================================================= */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search || "");
  if (params.get("embed") === "1") return;

  function computeRootPrefix() {
    var scripts = document.getElementsByTagName("script");
    for (var i = scripts.length - 1; i >= 0; i--) {
      var src = scripts[i].getAttribute("src") || "";
      var idx = src.indexOf("assets/site-nav.js");
      if (idx !== -1) return src.slice(0, idx);
    }
    var p = window.location.pathname || "";
    if (/\/(practice|study-guides|primary)\//.test(p)) return "../";
    return "";
  }

  var ROOT = computeRootPrefix();
  function url(rel) {
    return ROOT + rel;
  }

  var CURRENT_PATH = (function () {
    var p = (window.location.pathname || "/").replace(/\\/g, "/");
    var m = p.match(/(?:^|\/)((?:practice|study-guides|primary)\/[^/]+\.html|[^/]+\.html)$/);
    return m ? m[1] : "index.html";
  })();

  var SITE_INDEX = [
    /* Core Hubs */
    { path: "index.html", title: "Home — Mr. Joshua's ICT", group: "Main Hubs", meta: "AY 2026–27 · Grade Pathways", tags: "home start portal wzfs" },
    { path: "sitemap.html", title: "Interactive Sitemap Mind Map", group: "Main Hubs", meta: "Visual Map · All Pages", tags: "sitemap mind map overview navigation diagram" },
    { path: "finals.html", title: "Exams & Assessments Hub", group: "Main Hubs", meta: "Cambridge Zone 4 · 0417/13, 22, 32", tags: "exams finals timetable zone 4 april may mocks" },
    { path: "IGCSE_ICT.html", title: "0417 Complete 21-Unit Curriculum Map", group: "Main Hubs", meta: "Syllabus 2026–2028", tags: "syllabus curriculum units 1-21 cambridge 0417" },
    { path: "past-papers.html", title: "IGCSE ICT Past Papers Archive", group: "Main Hubs", meta: "2018–2024 · QP / MS / SF", tags: "past papers pdf mark scheme source files" },
    { path: "practice/index.html", title: "Practice Labs Directory", group: "Main Hubs", meta: "By Grade · Interactive Labs", tags: "practice directory quests labs" },
    { path: "study-guides/index.html", title: "Study Guides Directory", group: "Main Hubs", meta: "Units 1–21 · EAL Support", tags: "study guides notes glossaries" },

    /* Practical Simulators */
    { path: "practice/paper2-simulator.html", title: "Paper 2 Practical Simulator (Set D — Winter Resort)", group: "Practical Simulators", meta: "0417/22 · 70 Marks · Offline", tags: "paper 2 simulator word access powerpoint evidence winter resort" },
    { path: "practice/paper3-simulator.html", title: "Paper 3 Practical Simulator (Set A — Coral Coast Eco-Tours)", group: "Practical Simulators", meta: "0417/32 · 70 Marks · Offline", tags: "paper 3 simulator excel spreadsheets vlookup html css web coral coast" },

    /* Grade 10 */
    { path: "grade10.html", title: "Grade 10 Pathway Hub (Year 2 · Zone 4)", group: "Grade 10 (IGCSE Year 2)", meta: "0417/13, 22, 32", tags: "grade 10 g10 pathway zone 4" },
    { path: "practice/g10-network-3d-lab.html", title: "Unit 4 — 3D Network Topology & Data Packet Simulator", group: "Grade 10 (IGCSE Year 2)", meta: "Paper 13 · Interactive 3D Lab", tags: "3d network topology packet switch router firewall star bus ring mesh lan wan cloud unit 4 section 4 g10" },
    { path: "practice/unit21-web.html", title: "Unit 21 — Website Authoring Studio + AO Quest", group: "Grade 10 (IGCSE Year 2)", meta: "Paper 32 · 14-Mission Live Lab", tags: "unit 21 web html css tables video metatags ao quest" },
    { path: "practice/paper3.html", title: "Paper 32 Formula Lab & Weihai Cycle Hire Web Lab", group: "Grade 10 (IGCSE Year 2)", meta: "Unit 20 & 21 · Interactive Drills", tags: "paper 3 spreadsheets vlookup xlookup sumifs countifs weihai" },
    { path: "practice/databases.html", title: "Unit 18 — Databases Interactive Query Lab", group: "Grade 10 (IGCSE Year 2)", meta: "Paper 22 · SQL / Query Drills", tags: "unit 18 databases access primary key relationship query report" },
    { path: "practice/grade10.html", title: "Grade 10 — Paper 13 & Paper 22 Question Bank", group: "Grade 10 (IGCSE Year 2)", meta: "32 Mark-Schemed Exam Qs", tags: "question bank grade 10 theory practical eal toolkit" },
    { path: "study-guides/grade10-theory.html", title: "Paper 13 Theory Revision & Timed Mock", group: "Grade 10 (IGCSE Year 2)", meta: "Units 1–10 · 20 MCQs + Flashcards", tags: "paper 13 theory mock flashcards mcq blanks" },
    { path: "practice/g10-unit1-3d-lab.html", title: "3D Computer Systems & Architecture Lab (Unit 1)", group: "Grade 10 (IGCSE Year 2)", meta: "Three.js 3D · CPU, RAM/ROM, ADC/DAC", tags: "3d threejs unit 1 cpu ram rom adc dac motherboard cli gui" },
    { path: "practice/g10-network-3d-lab.html", title: "3D Network Topology & Data Packet Lab (Unit 4)", group: "Grade 10 (IGCSE Year 2)", meta: "3D Lab · Star/Bus/Ring/Mesh & Firewall", tags: "3d unit 4 network topology star bus ring mesh packet firewall" },
    { path: "practice/g10-unit6-3d-lab.html", title: "3D ICT Applications Simulator (Unit 6)", group: "Grade 10 (IGCSE Year 2)", meta: "Three.js 3D · Control, POS, GPS/GIS, Expert", tags: "3d threejs unit 6 control loop greenhouse pos stock gps gis expert system" },

    /* Grade 9 */
    { path: "grade9.html", title: "Grade 9 Pathway Hub (Year 1)", group: "Grade 9 (IGCSE Year 1)", meta: "Fall U9–17 · Spring U20–21", tags: "grade 9 g9 pathway" },
    { path: "practice/grade9.html", title: "Grade 9 Practice Studio & AO Quest", group: "Grade 9 (IGCSE Year 1)", meta: "Units 9–17 · MSREVIEW Lab", tags: "grade 9 practice msreview layout styles ao quest" },
    { path: "practice/functions.html", title: "Spreadsheet Functions Glossary & Simulator", group: "Grade 9 (IGCSE Year 1)", meta: "Unit 20 · Live Sandbox", tags: "functions sum average if countif vlookup xlookup spreadsheet" },
    { path: "study-guides/units11-17.html", title: "Units 11–17 Complete Study Guide & AO Packs", group: "Grade 9 (IGCSE Year 1)", meta: "Incl. Unit 12 & Units 13–16 Tabs", tags: "unit 11 12 13 14 15 16 17 images layout styles proofing charts document production" },

    /* Grade 8 */
    { path: "middle.html", title: "Grade 8 Pathway Hub (IGCSE Foundation)", group: "Grade 8 (Foundation)", meta: "Web · Vector · Spreadsheets & Python", tags: "grade 8 g8 middle pathway" },
    { path: "practice/grade8-web.html", title: "Grade 8 Web Development Studio (HTML, CSS & JS)", group: "Grade 8 (Foundation)", meta: "Guide + HTML/CSS & JS Quests", tags: "grade 8 html css javascript dom quest sandbox" },
    { path: "practice/grade8.html", title: "Grade 8 Vector Graphics Studio (Inkscape & SVG)", group: "Grade 8 (Foundation)", meta: "Guide + Tasks + AO Lab + Mock", tags: "grade 8 inkscape vector svg bitmap bezier mock tasks" },
    { path: "practice/g8-spring-lab.html", title: "Grade 8 Spreadsheets & Python Studio", group: "Grade 8 (Foundation)", meta: "Spring Lab + AO/PAR Lab", tags: "grade 8 spring python spreadsheets bidmas loops csv" },

    /* Study Guides */
    { path: "study-guides/unit1.html", title: "Unit 1 — Types & Components of Computer Systems", group: "Theory & Exam Guides", meta: "Paper 13 · 33-Term Glossary", tags: "unit 1 hardware software ram rom cli gui adc dac ai" },
    { path: "study-guides/unit2.html", title: "Unit 2 — Input & Output Devices (No MICR)", group: "Theory & Exam Guides", meta: "Paper 13 · 41-Term Glossary", tags: "unit 2 input output direct data entry ocr omr rfid sensors" },
    { path: "study-guides/units3-5.html", title: "Units 3–5 — Storage, Networks & Effects of IT", group: "Theory & Exam Guides", meta: "Paper 13 · AO3 Matcher", tags: "unit 3 4 5 storage ssd router switch wifi bluetooth cloud health" },
    { path: "study-guides/unit6-visuals.html", title: "Unit 6 — ICT Applications Visual Diagrams", group: "Theory & Exam Guides", meta: "Paper 13 · 7 SVG Diagrams", tags: "unit 6 expert systems pos booking gps gis control loop" },
    { path: "study-guides/units7-10.html", title: "Units 7–10 — SLC, Safety & Security, Audience, Comms", group: "Theory & Exam Guides", meta: "Paper 13 · Full U7 & U8.3", tags: "unit 7 8 9 10 systems life cycle security esafety copyright email http" },
    { path: "study-guides/units19-20.html", title: "Units 19 & 20 — Presentations & Spreadsheets", group: "Theory & Exam Guides", meta: "Paper 22 & 32 · Formula Checker", tags: "unit 19 20 master slides handouts spreadsheets vlookup" },
    { path: "study-guides/exam-techniques.html", title: "Paper 13 Exam Techniques & Connectives", group: "Theory & Exam Guides", meta: "NAME·SAY·TIE & PAR Frames", tags: "exam techniques connectives command words zero mark" },
    { path: "study-guides/checklists.html", title: "Paper 22 & Paper 32 Checklists (2027 Paperless)", group: "Theory & Exam Guides", meta: "Bilingual EN/한국어 Toggle", tags: "checklists 2027 paperless pdf saving evidence" },

    /* Primary ICT */
    { path: "primary.html", title: "Primary ICT Hub (Grades 2–5)", group: "Primary ICT (Grades 2–5)", meta: "AY 2026–27 · Scratch & Digital Skills", tags: "primary grades 2 3 4 5" },
    { path: "primary/grade2.html", title: "Grade 2 ICT", group: "Primary ICT (Grades 2–5)", meta: "36-Week Plan", tags: "primary grade 2" },
    { path: "primary/grade3.html", title: "Grade 3 ICT", group: "Primary ICT (Grades 2–5)", meta: "36-Week Plan", tags: "primary grade 3" },
    { path: "primary/grade4.html", title: "Grade 4 ICT", group: "Primary ICT (Grades 2–5)", meta: "36-Week Plan", tags: "primary grade 4" },
    { path: "primary/grade5.html", title: "Grade 5 ICT", group: "Primary ICT (Grades 2–5)", meta: "36-Week Plan", tags: "primary grade 5" },
    { path: "primary/how-we-learn.html", title: "How Every Week Runs (Primary ICT)", group: "Primary ICT (Grades 2–5)", meta: "Lesson Routine", tags: "primary routine how we learn" }
  ];

  function findCurrentEntry() {
    for (var i = 0; i < SITE_INDEX.length; i++) {
      if (SITE_INDEX[i].path === CURRENT_PATH) return SITE_INDEX[i];
    }
    return null;
  }

  function injectStyles() {
    if (document.getElementById("wzfs-site-nav-css")) return;
    var st = document.createElement("style");
    st.id = "wzfs-site-nav-css";
    st.textContent = [
      "/* WZFS Universal Site Navigation Bar */",
      ".wzfs-nav-bar {",
      "  position: relative; z-index: 60;",
      "  background: #0f172a; color: #e2e8f0;",
      "  border-bottom: 1px solid #1e293b;",
      "  font-family: 'Segoe UI', 'Plus Jakarta Sans', 'Malgun Gothic', system-ui, sans-serif;",
      "  font-size: 13px; line-height: 1.3;",
      "}",
      ".wzfs-nav-inner {",
      "  max-width: 1180px; margin: 0 auto; padding: 7px 16px;",
      "  display: flex; align-items: center; justify-content: space-between; gap: 16px;",
      "}",
      ".wzfs-nav-brand {",
      "  color: #ffffff; text-decoration: none; font-weight: 700; font-size: 13.5px;",
      "  white-space: nowrap; flex-shrink: 0; letter-spacing: -0.01em;",
      "}",
      ".wzfs-nav-brand:hover { color: #fbbf24; }",
      ".wzfs-nav-links {",
      "  display: flex; align-items: center; gap: 16px; overflow-x: auto; scrollbar-width: none;",
      "}",
      ".wzfs-nav-links::-webkit-scrollbar { display: none; }",
      ".wzfs-nav-links a {",
      "  color: #cbd5e1; text-decoration: none; font-weight: 600; font-size: 12.5px;",
      "  white-space: nowrap; flex-shrink: 0; padding: 4px 0;",
      "  border-bottom: 2px solid transparent; transition: color .15s, border-color .15s;",
      "}",
      ".wzfs-nav-links a:hover { color: #ffffff; border-bottom-color: #64748b; }",
      ".wzfs-nav-links a.is-here { color: #fbbf24; border-bottom-color: #fbbf24; }",
      ".wzfs-nav-cta {",
      "  display: inline-flex; align-items: center; gap: 7px;",
      "  padding: 5px 11px; border-radius: 6px; border: 1px solid #334155;",
      "  background: #1e293b; color: #f8fafc; font: inherit; font-size: 12px; font-weight: 600;",
      "  cursor: pointer; white-space: nowrap; flex-shrink: 0;",
      "  transition: background .15s, border-color .15s;",
      "}",
      ".wzfs-nav-cta:hover { background: #273549; border-color: #fbbf24; color: #ffffff; }",
      ".wzfs-nav-kbd {",
      "  font-family: ui-monospace, Consolas, monospace; font-size: 10.5px;",
      "  color: #94a3b8; border: 1px solid #475569; border-radius: 4px; padding: 1px 5px;",
      "}",
      "/* Inline triggers when hooking into existing .grade-bar / .topbar */",
      ".wzfs-inline-jump {",
      "  display: inline-flex; align-items: center; gap: 6px;",
      "  padding: 5px 10px; border-radius: 6px; border: 1px solid var(--border, #cbd5e1);",
      "  background: var(--surface-2, #1e293b); color: var(--text, #0f172a);",
      "  font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap;",
      "  transition: border-color .15s;",
      "}",
      ".wzfs-inline-jump:hover { border-color: #0e7c86; }",
      ".wzfs-inline-jump.dark-btn {",
      "  background: rgba(255,255,255,0.09); border-color: rgba(255,255,255,0.22); color: #f1f5f9;",
      "}",
      ".wzfs-inline-jump.dark-btn:hover { background: rgba(255,255,255,0.18); border-color: #fbbf24; }",
      "/* Quick Jump Modal Overlay */",
      ".wzfs-qj-backdrop {",
      "  position: fixed; inset: 0; z-index: 9999;",
      "  background: rgba(15, 23, 42, 0.68); backdrop-filter: blur(3px);",
      "  display: flex; align-items: flex-start; justify-content: center;",
      "  padding: 54px 16px 24px;",
      "  font-family: 'Segoe UI', 'Plus Jakarta Sans', 'Malgun Gothic', system-ui, sans-serif;",
      "}",
      ".wzfs-qj-backdrop[hidden] { display: none !important; }",
      ".wzfs-qj-panel {",
      "  width: 100%; max-width: 680px; max-height: 82vh;",
      "  background: #ffffff; color: #0f172a; border-radius: 12px;",
      "  border: 1px solid #cbd5e1; box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);",
      "  display: flex; flex-direction: column; overflow: hidden;",
      "}",
      ".wzfs-qj-head {",
      "  display: flex; align-items: center; gap: 10px; padding: 12px 14px;",
      "  border-bottom: 1px solid #e2e8f0; background: #f8fafc;",
      "}",
      ".wzfs-qj-input {",
      "  flex: 1; border: 0; outline: none; background: transparent;",
      "  font: inherit; font-size: 14.5px; color: #0f172a;",
      "}",
      ".wzfs-qj-input::placeholder { color: #64748b; }",
      ".wzfs-qj-close {",
      "  border: 1px solid #cbd5e1; background: #ffffff; color: #475569;",
      "  border-radius: 6px; padding: 4px 9px; font-size: 12px; font-weight: 600; cursor: pointer;",
      "}",
      ".wzfs-qj-close:hover { background: #f1f5f9; color: #0f172a; }",
      ".wzfs-qj-shortcuts {",
      "  display: flex; flex-wrap: wrap; align-items: center; gap: 6px;",
      "  padding: 8px 14px; border-bottom: 1px solid #e2e8f0; background: #ffffff;",
      "}",
      ".wzfs-qj-shortcuts a {",
      "  text-decoration: none; font-size: 12px; font-weight: 600;",
      "  color: #1e3a5f; background: #f1f5f9; border: 1px solid #dbe4ef;",
      "  padding: 4px 9px; border-radius: 6px; white-space: nowrap;",
      "}",
      ".wzfs-qj-shortcuts a:hover { background: #1e3a5f; color: #ffffff; border-color: #1e3a5f; }",
      ".wzfs-qj-shortcuts a.mindmap-link {",
      "  background: #0f172a; color: #fbbf24; border-color: #0f172a; margin-left: auto;",
      "}",
      ".wzfs-qj-shortcuts a.mindmap-link:hover { background: #1e293b; color: #ffffff; }",
      ".wzfs-qj-body {",
      "  overflow-y: auto; padding: 8px 10px 14px; flex: 1;",
      "}",
      ".wzfs-qj-group-title {",
      "  font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;",
      "  color: #64748b; padding: 10px 8px 4px;",
      "}",
      ".wzfs-qj-item {",
      "  display: flex; align-items: baseline; justify-content: space-between; gap: 12px;",
      "  text-decoration: none; color: #0f172a; padding: 8px 10px; border-radius: 7px;",
      "  border: 1px solid transparent; transition: background .12s;",
      "}",
      ".wzfs-qj-item:hover, .wzfs-qj-item.is-selected {",
      "  background: #eef6ff; border-color: #bfdbfe;",
      "}",
      ".wzfs-qj-item.is-current .wzfs-qj-title::after {",
      "  content: ' · Current'; color: #0e7c86; font-weight: 600; font-size: 11.5px;",
      "}",
      ".wzfs-qj-title { font-weight: 600; font-size: 13.5px; color: #0f172a; }",
      ".wzfs-qj-meta { font-size: 11.5px; color: #64748b; white-space: nowrap; flex-shrink: 0; }",
      ".wzfs-qj-empty { padding: 28px 14px; text-align: center; color: #64748b; font-size: 13.5px; }",
      ".wzfs-qj-foot {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 12px;",
      "  padding: 8px 14px; border-top: 1px solid #e2e8f0; background: #f8fafc;",
      "  font-size: 11.5px; color: #64748b;",
      "}",
      "@media (max-width: 720px) {",
      "  .wzfs-nav-kbd { display: none; }",
      "  .wzfs-qj-meta { display: none; }",
      "  .wzfs-qj-shortcuts a.mindmap-link { margin-left: 0; }",
      "}",
      "@media print { .wzfs-nav-bar, .wzfs-qj-backdrop, .wzfs-inline-jump { display: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  /* Quick Jump Modal Controller */
  var modalEl = null;
  var inputEl = null;
  var listEl = null;
  var activeIdx = 0;
  var visibleLinks = [];

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderResults(query) {
    var q = (query || "").trim().toLowerCase();
    var tokens = q ? q.split(/\s+/) : [];
    var grouped = {};
    var groupOrder = [];

    SITE_INDEX.forEach(function (item) {
      var hay = (item.title + " " + item.group + " " + item.meta + " " + item.tags + " " + item.path).toLowerCase();
      var ok = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      if (!ok) return;
      if (!grouped[item.group]) {
        grouped[item.group] = [];
        groupOrder.push(item.group);
      }
      grouped[item.group].push(item);
    });

    if (!groupOrder.length) {
      listEl.innerHTML = '<div class="wzfs-qj-empty">No pages match &ldquo;' + escapeHtml(query) + '&rdquo;. Try a unit number (e.g. Unit 21), grade (Grade 9), or simulator (Paper 3).</div>';
      visibleLinks = [];
      activeIdx = 0;
      return;
    }

    var html = [];
    groupOrder.forEach(function (grp) {
      html.push('<div class="wzfs-qj-group-title">' + escapeHtml(grp) + '</div>');
      grouped[grp].forEach(function (item) {
        var cur = item.path === CURRENT_PATH ? " is-current" : "";
        html.push(
          '<a class="wzfs-qj-item' + cur + '" href="' + url(item.path) + '">' +
            '<span class="wzfs-qj-title">' + escapeHtml(item.title) + '</span>' +
            '<span class="wzfs-qj-meta">' + escapeHtml(item.meta) + '</span>' +
          '</a>'
        );
      });
    });
    listEl.innerHTML = html.join("");
    visibleLinks = Array.prototype.slice.call(listEl.querySelectorAll(".wzfs-qj-item"));
    activeIdx = 0;
    highlightActive();
  }

  function highlightActive() {
    visibleLinks.forEach(function (a, i) {
      a.classList.toggle("is-selected", i === activeIdx);
    });
    if (visibleLinks[activeIdx]) {
      visibleLinks[activeIdx].scrollIntoView({ block: "nearest" });
    }
  }

  function openQuickJump() {
    ensureModal();
    modalEl.hidden = false;
    inputEl.value = "";
    renderResults("");
    setTimeout(function () { inputEl.focus(); }, 10);
  }

  function closeQuickJump() {
    if (modalEl) modalEl.hidden = true;
  }

  function ensureModal() {
    if (modalEl) return;
    modalEl = document.createElement("div");
    modalEl.className = "wzfs-qj-backdrop";
    modalEl.hidden = true;
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.setAttribute("aria-label", "Quick jump to any ICT page");
    modalEl.innerHTML =
      '<div class="wzfs-qj-panel">' +
        '<div class="wzfs-qj-head">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
          '<input class="wzfs-qj-input" type="search" placeholder="Jump to any grade, unit, study guide, or Paper 2 / Paper 3 simulator..." aria-label="Search site pages">' +
          '<button type="button" class="wzfs-qj-close">Esc</button>' +
        '</div>' +
        '<div class="wzfs-qj-shortcuts">' +
          '<a href="' + url("index.html") + '">Home</a>' +
          '<a href="' + url("primary.html") + '">Primary</a>' +
          '<a href="' + url("middle.html") + '">Grade 8</a>' +
          '<a href="' + url("grade9.html") + '">Grade 9</a>' +
          '<a href="' + url("grade10.html") + '">Grade 10</a>' +
          '<a href="' + url("practice/paper2-simulator.html") + '">Paper 2 Sim</a>' +
          '<a href="' + url("practice/paper3-simulator.html") + '">Paper 3 Sim</a>' +
          '<a href="' + url("sitemap.html") + '" class="mindmap-link">Sitemap Mind Map &rarr;</a>' +
        '</div>' +
        '<div class="wzfs-qj-body"></div>' +
        '<div class="wzfs-qj-foot">' +
          '<span>Use Up / Down arrows + Enter to open · Press Ctrl+K from any page</span>' +
          '<span>' + SITE_INDEX.length + ' canonical pages</span>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modalEl);
    inputEl = modalEl.querySelector(".wzfs-qj-input");
    listEl = modalEl.querySelector(".wzfs-qj-body");

    modalEl.addEventListener("click", function (e) {
      if (e.target === modalEl) closeQuickJump();
    });
    modalEl.querySelector(".wzfs-qj-close").addEventListener("click", closeQuickJump);
    inputEl.addEventListener("input", function () {
      renderResults(inputEl.value);
    });
    inputEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (visibleLinks.length) {
          activeIdx = (activeIdx + 1) % visibleLinks.length;
          highlightActive();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (visibleLinks.length) {
          activeIdx = (activeIdx - 1 + visibleLinks.length) % visibleLinks.length;
          highlightActive();
        }
      } else if (e.key === "Enter") {
        if (visibleLinks[activeIdx]) {
          e.preventDefault();
          window.location.href = visibleLinks[activeIdx].getAttribute("href");
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeQuickJump();
      }
    });
  }

  function makeQuickJumpBtn(cls) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = cls || "wzfs-nav-cta";
    btn.innerHTML = '<span>Quick Jump</span><span class="wzfs-nav-kbd">Ctrl+K</span>';
    btn.addEventListener("click", openQuickJump);
    return btn;
  }

  function attachNavigation() {
    /* Case 1: Full-screen Paper 2 / Paper 3 Simulators (.exam-header .top-actions) */
    var simActions = document.querySelector(".exam-header .top-actions");
    if (simActions) {
      if (!simActions.querySelector("[data-wzfs-qj]")) {
        var mapA = document.createElement("a");
        mapA.href = url("sitemap.html");
        mapA.className = "btn-ghost-dark";
        mapA.style.textDecoration = "none";
        mapA.textContent = "Mind Map";
        var qj = document.createElement("button");
        qj.type = "button";
        qj.className = "btn-ghost-dark";
        qj.setAttribute("data-wzfs-qj", "1");
        qj.textContent = "Quick Jump";
        qj.addEventListener("click", openQuickJump);
        simActions.insertBefore(qj, simActions.firstChild);
        simActions.insertBefore(mapA, simActions.firstChild);
      }
      return;
    }

    /* Case 2: Pages with existing .grade-bar (middle, grade9, grade10, finals, practice/index, study-guides/index, primary/*) */
    var gradeBar = document.querySelector(".grade-bar");
    if (gradeBar) {
      var tabs = gradeBar.querySelector(".pathway-tabs");
      if (tabs && !tabs.querySelector('a[href$="sitemap.html"]')) {
        var sm = document.createElement("a");
        sm.href = url("sitemap.html");
        sm.textContent = "Mind Map";
        if (CURRENT_PATH === "sitemap.html") {
          sm.className = "current";
          sm.setAttribute("aria-current", "page");
        }
        tabs.appendChild(sm);
      }
      var controls = gradeBar.querySelector(".eal-controls") || gradeBar.querySelector(".wrap");
      if (controls && !gradeBar.querySelector("[data-wzfs-qj]")) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wzfs-inline-jump";
        btn.setAttribute("data-wzfs-qj", "1");
        btn.textContent = "Quick Jump";
        btn.addEventListener("click", openQuickJump);
        controls.insertBefore(btn, controls.firstChild);
      }
      return;
    }

    /* Case 3: Landing page index.html (.topbar) */
    var topbar = document.querySelector(".topbar");
    if (topbar) {
      var topLinks = topbar.querySelector(".top-links");
      if (topLinks && !topLinks.querySelector('a[href$="sitemap.html"]')) {
        var smHome = document.createElement("a");
        smHome.href = url("sitemap.html");
        smHome.textContent = "Mind Map";
        topLinks.appendChild(smHome);
      }
      var ealGrp = topbar.querySelector(".eal-group");
      if (ealGrp && !topbar.querySelector("[data-wzfs-qj]")) {
        var btnH = document.createElement("button");
        btnH.type = "button";
        btnH.className = "wzfs-inline-jump dark-btn";
        btnH.setAttribute("data-wzfs-qj", "1");
        btnH.textContent = "Quick Jump";
        btnH.addEventListener("click", openQuickJump);
        ealGrp.appendChild(btnH);
      }
      return;
    }

    /* Case 4: All study guides, practice studios, syllabus map, past papers, etc.
       Inject the slim 3-zone universal site navigation bar cleanly at the top of <body>. */
    if (document.querySelector(".wzfs-nav-bar")) return;
    var bar = document.createElement("div");
    bar.className = "wzfs-nav-bar noprint";
    bar.setAttribute("role", "navigation");
    bar.setAttribute("aria-label", "Site navigation");

    var links = [
      { href: "index.html", label: "Home" },
      { href: "middle.html", label: "Grade 8" },
      { href: "grade9.html", label: "Grade 9" },
      { href: "grade10.html", label: "Grade 10" },
      { href: "finals.html", label: "Exams Hub" },
      { href: "sitemap.html", label: "Mind Map" }
    ];

    var linksHtml = links.map(function (l) {
      var here = l.href === CURRENT_PATH ? ' class="is-here" aria-current="page"' : "";
      return '<a href="' + url(l.href) + '"' + here + '>' + l.label + '</a>';
    }).join("");

    bar.innerHTML =
      '<div class="wzfs-nav-inner">' +
        '<a class="wzfs-nav-brand" href="' + url("index.html") + '">Mr. Joshua\'s ICT</a>' +
        '<div class="wzfs-nav-links">' + linksHtml + '</div>' +
      '</div>';

    bar.querySelector(".wzfs-nav-inner").appendChild(makeQuickJumpBtn("wzfs-nav-cta"));
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function bindGlobalKeys() {
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modalEl && !modalEl.hidden) closeQuickJump();
        else openQuickJump();
      } else if (e.key === "Escape" && modalEl && !modalEl.hidden) {
        closeQuickJump();
      }
    });
  }

  function init() {
    injectStyles();
    attachNavigation();
    bindGlobalKeys();
    window.WZFSSiteNav = { open: openQuickJump, close: closeQuickJump, pages: SITE_INDEX };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
