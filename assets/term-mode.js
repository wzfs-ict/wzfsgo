/* WZFS ICT — Automatic Semester & Cambridge Zone 4 View Controller
 * Automatically shifts from Fall Finals (through Mon 4 Jan 2027)
 * into Spring Semester & Cambridge IGCSE 0417 Zone 4 (0417/13, 22, 32)
 * starting Tue 5 Jan 2027 — with instant teacher/student preview toggle.
 * Offline-safe, zero external dependencies.
 */
(function () {
  var STORAGE_KEY = "wzfs-term-mode";
  var CUTOFF_ISO = "2027-01-05T00:00:00";

  function getAutoTerm(now) {
    var ref = now instanceof Date ? now : new Date();
    var cutoff = new Date(CUTOFF_ISO);
    return ref.getTime() >= cutoff.getTime() ? "spring" : "fall";
  }

  function readUrlOverride() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("term");
      if (q === "spring" || q === "fall" || q === "auto") return q;
    } catch (e) {}
    return null;
  }

  function getMode() {
    var urlMode = readUrlOverride();
    if (urlMode) return urlMode;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "spring" || saved === "fall" || saved === "auto") return saved;
    } catch (e) {}
    return "auto";
  }

  function getActiveTerm(now) {
    var mode = getMode();
    if (mode === "spring" || mode === "fall") return mode;
    return getAutoTerm(now);
  }

  function setMode(mode) {
    var next = mode === "spring" || mode === "fall" ? mode : "auto";
    try {
      localStorage.setItem(STORAGE_KEY, next);
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        if (url.searchParams.has("term")) {
          url.searchParams.delete("term");
          window.history.replaceState({}, "", url.toString());
        }
      }
    } catch (e) {}
    applyTerm();
  }

  function injectStyles() {
    if (document.getElementById("wzfs-term-style")) return;
    var style = document.createElement("style");
    style.id = "wzfs-term-style";
    style.textContent =
      'html[data-term="spring"] .term-only-fall{display:none!important}' +
      'html[data-term="fall"] .term-only-spring{display:none!important}' +
      '.term-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:14px 0 0;padding:10px 14px;border-radius:10px;border:1px solid rgba(15,23,42,.12);background:rgba(255,255,255,.78);font-family:inherit;font-size:.82rem;color:#334155}' +
      '.term-bar.term-bar-dark{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);color:#e2e8f0}' +
      '.term-bar-label{display:flex;align-items:center;gap:8px;flex-wrap:wrap;line-height:1.45}' +
      '.term-bar-label strong{color:#0f172a;font-weight:700}' +
      '.term-bar.term-bar-dark .term-bar-label strong{color:#ffffff}' +
      '.term-bar-label .ko{opacity:.82;font-weight:500}' +
      '.term-switcher{display:inline-flex;align-items:center;border:1px solid rgba(15,23,42,.16);border-radius:8px;overflow:hidden;background:#f8fafc}' +
      '.term-bar.term-bar-dark .term-switcher{border-color:rgba(255,255,255,.24);background:rgba(15,23,42,.35)}' +
      '.term-switcher button{appearance:none;border:0;background:transparent;color:#475569;padding:6px 11px;font-size:.77rem;font-weight:700;cursor:pointer;font-family:inherit;line-height:1.2;transition:background .15s,color .15s;border-right:1px solid rgba(15,23,42,.1)}' +
      '.term-bar.term-bar-dark .term-switcher button{color:#cbd5e1;border-right-color:rgba(255,255,255,.16)}' +
      '.term-switcher button:last-child{border-right:0}' +
      '.term-switcher button:hover{background:rgba(15,23,42,.06);color:#0f172a}' +
      '.term-bar.term-bar-dark .term-switcher button:hover{background:rgba(255,255,255,.12);color:#ffffff}' +
      '.term-switcher button.active{background:#0f172a;color:#ffffff}' +
      '.term-bar.term-bar-dark .term-switcher button.active{background:#ffffff;color:#0f172a}' +
      '.term-countdown{display:inline-block;font-size:.73rem;font-weight:700;padding:2px 8px;border-radius:4px;background:#e0f2fe;color:#075985;letter-spacing:.02em}' +
      '.term-countdown.is-live{background:#dcfce7;color:#166534}' +
      '.term-countdown.is-past{background:var(--surface-2,#f1f5f9);color:var(--muted,#475569)}' +
      '.term-archive-banner{display:none;margin-bottom:14px;padding:10px 14px;border-radius:8px;border:1px dashed var(--border,#cbd5e1);background:var(--surface-2,#f8fafc);color:var(--muted,#475569);font-size:.84rem;line-height:1.5}' +
      'html[data-term="spring"] .term-archive-banner[data-archive-for="fall"]{display:block}' +
      'html[data-term="fall"] .term-archive-banner[data-archive-for="spring"]{display:block}';
    document.head.appendChild(style);
  }

  function renderSwitchers(mode, activeTerm) {
    var autoTerm = getAutoTerm();
    var autoLabel = autoTerm === "spring" ? "Auto (Spring)" : "Auto (Current)";
    var hosts = document.querySelectorAll("[data-term-switcher]");
    hosts.forEach(function (host) {
      host.innerHTML =
        '<div class="term-switcher" role="group" aria-label="Semester View">' +
        '<button type="button" data-set-term="auto" aria-pressed="' + (mode === "auto") + '" class="' + (mode === "auto" ? "active" : "") + '">' + autoLabel + "</button>" +
        '<button type="button" data-set-term="spring" aria-pressed="' + (mode === "spring") + '" class="' + (mode === "spring" ? "active" : "") + '">Spring &amp; Zone 4</button>' +
        '<button type="button" data-set-term="fall" aria-pressed="' + (mode === "fall") + '" class="' + (mode === "fall" ? "active" : "") + '">Fall Finals</button>' +
        "</div>";
      host.querySelectorAll("button[data-set-term]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          setMode(btn.getAttribute("data-set-term"));
        });
      });
    });

    var statuses = document.querySelectorAll("[data-term-status]");
    statuses.forEach(function (el) {
      if (activeTerm === "spring") {
        el.innerHTML =
          '<strong>Active View: Spring Semester &amp; Cambridge Zone 4 (0417/13, 22, 32)</strong> ' +
          '<span class="ko ko-txt">봄학기 및 케임브리지 Zone 4 시험 대비 보기</span>' +
          (mode === "spring" && autoTerm === "fall" ? ' &middot; <span>Previewing post-Jan 5 view</span>' : "");
      } else {
        el.innerHTML =
          '<strong>Active View: Fall Finals (through Mon 4 Jan 2027)</strong> ' +
          '<span class="ko ko-txt">가을학기 기말고사 집중 보기 (1월 5일부터 봄학기 자동 전환)</span>' +
          ' &middot; <span>Switches automatically to Spring &amp; Zone 4 on 5 Jan 2027</span>';
      }
    });
  }

  function reorderContainers(activeTerm) {
    var containers = document.querySelectorAll("[data-term-container]");
    containers.forEach(function (container) {
      var springItems = [];
      var fallItems = [];
      var children = Array.prototype.slice.call(container.children);
      children.forEach(function (child) {
        var prio = child.getAttribute("data-term-priority");
        if (prio === "spring") springItems.push(child);
        else if (prio === "fall") fallItems.push(child);
      });
      if (!springItems.length || !fallItems.length) return;
      var ordered = activeTerm === "spring" ? springItems.concat(fallItems) : fallItems.concat(springItems);
      ordered.forEach(function (node) {
        container.appendChild(node);
      });
    });
  }

  function updateCollapsibles(activeTerm) {
    var detailsList = document.querySelectorAll("details[data-collapse-when]");
    detailsList.forEach(function (det) {
      var collapseWhen = det.getAttribute("data-collapse-when");
      det.open = collapseWhen !== activeTerm;
    });
  }

  function updateCountdowns(activeTerm) {
    var now = new Date();
    var todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var MS_DAY = 86400000;

    document.querySelectorAll("[data-exam-date]").forEach(function (el) {
      var startStr = el.getAttribute("data-exam-date");
      var endStr = el.getAttribute("data-exam-end");
      var examTerm = el.getAttribute("data-exam-term") || "";
      var pastLabel = el.getAttribute("data-past-label") || "Completed — Revision Archive";
      var startParts = startStr.split("-").map(Number);
      if (startParts.length !== 3) return;
      var startMid = new Date(startParts[0], startParts[1] - 1, startParts[2]).getTime();
      var endMid = startMid;
      if (endStr) {
        var endParts = endStr.split("-").map(Number);
        if (endParts.length === 3) {
          endMid = new Date(endParts[0], endParts[1] - 1, endParts[2]).getTime();
        }
      }

      el.classList.remove("is-live", "is-past");

      if ((examTerm === "fall" && activeTerm === "spring") || todayMid > endMid) {
        el.textContent = pastLabel;
        el.classList.add("is-past");
      } else if (todayMid >= startMid && todayMid <= endMid) {
        el.textContent = endStr ? "Assessment Window Open" : "Exam Day";
        el.classList.add("is-live");
      } else {
        var days = Math.round((startMid - todayMid) / MS_DAY);
        if (days === 1) el.textContent = "Tomorrow";
        else el.textContent = (endStr ? "Starts in " : "In ") + days + " days";
      }
    });
  }

  function applyTerm() {
    var mode = getMode();
    var activeTerm = getActiveTerm();
    document.documentElement.dataset.term = activeTerm;
    document.documentElement.dataset.termMode = mode;

    if (document.readyState === "loading") return;
    injectStyles();
    renderSwitchers(mode, activeTerm);
    reorderContainers(activeTerm);
    updateCollapsibles(activeTerm);
    updateCountdowns(activeTerm);
  }

  // Set data attributes early to avoid flash
  document.documentElement.dataset.term = getActiveTerm();
  document.documentElement.dataset.termMode = getMode();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyTerm);
  } else {
    applyTerm();
  }

  window.addEventListener("storage", function (e) {
    if (e.key === STORAGE_KEY) applyTerm();
  });

  window.WZFSTerm = {
    CUTOFF_ISO: CUTOFF_ISO,
    getAutoTerm: getAutoTerm,
    getMode: getMode,
    getActiveTerm: getActiveTerm,
    setMode: setMode,
    refresh: applyTerm
  };
})();
