/* =========================================================
   WZFS ICT · Canonical Topic Studio Tab Controller
   Provides hash-aware workspace tabs (#guide, #tasks, #mock,
   #ao-lab, #html-css-quest, #js-quest, #ao-quest) with
   same-origin auto-height embedding and theme/EAL sync.
   ========================================================= */
(function () {
  "use strict";

  function injectStyles() {
    if (document.getElementById("wzfs-studio-tabs-style")) return;
    var st = document.createElement("style");
    st.id = "wzfs-studio-tabs-style";
    st.textContent = [
      ".studio-tab-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px; margin: 0 0 18px; border-radius: 10px; border: 1px solid var(--border, #d5dce8); background: var(--surface-2, #eef2f8); }",
      ".studio-tab-btn { font: inherit; font-size: .86rem; font-weight: 600; padding: 8px 14px; border-radius: 7px; border: 1px solid transparent; background: transparent; color: var(--muted, #475569); cursor: pointer; transition: background .15s ease, color .15s ease; white-space: nowrap; }",
      ".studio-tab-btn:hover { color: var(--text, #0f172a); background: rgba(255,255,255,.55); }",
      ".studio-tab-btn.active { background: var(--surface, #ffffff); color: var(--navy, #1F3864); border-color: var(--border, #cbd5e1); box-shadow: 0 1px 2px rgba(15,23,42,.06); }",
      ":root[data-theme='dark'] .studio-tab-btn.active { background: #1e293b; color: #f8fafc; border-color: #334155; }",
      ".studio-embed-wrap { width: 100%; margin: 0; padding: 0; }",
      ".studio-embed-wrap[hidden] { display: none !important; }",
      ".studio-embed-frame { width: 100%; border: 0; display: block; min-height: 760px; background: transparent; border-radius: 8px; }",
      "@media print { .studio-tab-bar { display: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function syncIframeLook(frame) {
    try {
      var doc = frame.contentDocument;
      if (!doc || !doc.documentElement) return;
      var theme = document.documentElement.getAttribute("data-theme");
      if (theme) doc.documentElement.setAttribute("data-theme", theme);
      else doc.documentElement.removeAttribute("data-theme");

      var hideKo = document.body.classList.contains("hide-ko");
      if (doc.body) doc.body.classList.toggle("hide-ko", hideKo);
    } catch (e) { /* ignore */ }
  }

  function styleEmbeddedDoc(frame) {
    try {
      var doc = frame.contentDocument;
      if (!doc || !doc.head || !doc.body) return;

      if (!doc.getElementById("wzfs-embed-reset")) {
        var s = doc.createElement("style");
        s.id = "wzfs-embed-reset";
        s.textContent = [
          "body { background: transparent !important; }",
          "header.banner, header.hero, .topbar, .grade-bar, nav.topnav, footer.foot, footer, .eal-global-wrap, .embed-hide { display: none !important; }",
          "main, .wrap, .container { padding-top: 4px !important; margin-top: 0 !important; max-width: 100% !important; }"
        ].join("\n");
        doc.head.appendChild(s);
      }

      /* Ensure cross-page links navigate top window instead of trapping inside iframe */
      doc.querySelectorAll("a[href]").forEach(function (a) {
        var href = a.getAttribute("href") || "";
        if (!href || href.charAt(0) === "#" || href.indexOf("javascript:") === 0) return;
        if (!a.getAttribute("target")) a.setAttribute("target", "_top");
      });

      syncIframeLook(frame);

      function updateHeight() {
        try {
          var h = Math.max(
            doc.body ? doc.body.scrollHeight : 0,
            doc.documentElement ? doc.documentElement.scrollHeight : 0,
            680
          );
          frame.style.height = (h + 28) + "px";
        } catch (e) { /* ignore */ }
      }

      updateHeight();
      setTimeout(updateHeight, 250);
      setTimeout(updateHeight, 800);

      if (window.ResizeObserver && doc.body && !frame._wzfsRO) {
        var ro = new ResizeObserver(updateHeight);
        ro.observe(doc.body);
        frame._wzfsRO = ro;
      }
      doc.addEventListener("click", function () { setTimeout(updateHeight, 80); });
    } catch (e) { /* ignore */ }
  }

  function init() {
    var cfg = window.STUDIO_TABS;
    if (!cfg || !Array.isArray(cfg.tabs) || cfg.tabs.length < 2) return;
    var main = document.querySelector("main");
    if (!main) return;

    injectStyles();

    /* Collect original main content nodes (excluding EAL bar if already inserted) */
    var primaryNodes = [];
    Array.prototype.slice.call(main.children).forEach(function (el) {
      if (!el.classList.contains("eal-global-wrap")) primaryNodes.push(el);
    });

    /* Build tab bar */
    var bar = document.createElement("div");
    bar.className = "studio-tab-bar noprint";
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", "Topic workspace views");

    var embedPanels = {};
    var buttons = {};

    cfg.tabs.forEach(function (tab) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "studio-tab-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("data-studio-tab", tab.id);
      btn.textContent = tab.label;
      btn.addEventListener("click", function () {
        activate(tab.id, true);
      });
      bar.appendChild(btn);
      buttons[tab.id] = btn;

      if (tab.src) {
        var panel = document.createElement("div");
        panel.className = "studio-embed-wrap";
        panel.id = "studio-panel-" + tab.id;
        panel.hidden = true;
        embedPanels[tab.id] = { el: panel, src: tab.src, loaded: false, frame: null };
        main.appendChild(panel);
      }
    });

    /* Insert bar right after EAL bar if present, else at top of main */
    var ealBar = main.querySelector(".eal-global-wrap");
    if (ealBar && ealBar.nextSibling) {
      main.insertBefore(bar, ealBar.nextSibling);
    } else if (ealBar) {
      main.appendChild(bar);
    } else {
      main.insertBefore(bar, main.firstChild);
    }

    var defaultId = cfg.defaultTab || cfg.tabs[0].id;
    var tabIds = cfg.tabs.map(function (t) { return t.id; });

    function activate(id, pushHash) {
      var target = tabIds.indexOf(id) !== -1 ? id : defaultId;
      var isPrimary = !embedPanels[target];

      Object.keys(buttons).forEach(function (k) {
        var on = k === target;
        buttons[k].classList.toggle("active", on);
        buttons[k].setAttribute("aria-selected", on ? "true" : "false");
      });

      primaryNodes.forEach(function (el) {
        if (el === bar || el.classList.contains("eal-global-wrap")) return;
        el.hidden = !isPrimary;
      });

      Object.keys(embedPanels).forEach(function (k) {
        var info = embedPanels[k];
        var show = k === target;
        info.el.hidden = !show;
        if (show && !info.loaded) {
          info.loaded = true;
          var frame = document.createElement("iframe");
          frame.className = "studio-embed-frame";
          frame.title = buttons[k].textContent;
          frame.src = info.src;
          frame.addEventListener("load", function () { styleEmbeddedDoc(frame); });
          info.el.appendChild(frame);
          info.frame = frame;
        } else if (show && info.frame) {
          syncIframeLook(info.frame);
          try {
            var doc = info.frame.contentDocument;
            if (doc && doc.body) {
              info.frame.style.height = (Math.max(doc.body.scrollHeight, 680) + 28) + "px";
            }
          } catch (e) { /* ignore */ }
        }
      });

      if (pushHash) {
        try {
          var newHash = target === defaultId ? "" : "#" + target;
          if (newHash) history.replaceState(null, "", newHash);
          else history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch (e) { /* ignore */ }
      }
    }

    function fromHash() {
      var h = (window.location.hash || "").replace(/^#/, "");
      if (tabIds.indexOf(h) !== -1) {
        activate(h, false);
      } else {
        activate(defaultId, false);
        /* If hash refers to an anchor inside primary content, scroll to it */
        if (h) {
          var anchorEl = document.getElementById(h);
          if (anchorEl) setTimeout(function () { anchorEl.scrollIntoView(); }, 50);
        }
      }
    }

    window.addEventListener("hashchange", fromHash);

    /* Observe parent theme/EAL mutations and propagate to embedded frames */
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () {
        Object.keys(embedPanels).forEach(function (k) {
          if (embedPanels[k].frame) syncIframeLook(embedPanels[k].frame);
        });
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }

    fromHash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    /* Delay slightly so eal-bar.js inserts first */
    setTimeout(init, 0);
  }
})();
