/* =========================================================
   WZFS ICT · Site-Wide EAL Support Bar & Collapsible Reference Drawer
   Syncs EN + 한국어 / EN only toggle via localStorage("wzfs-eal-lang")
   and provides Command Words, PAR frame, NAME·SAY·TIE & Zero-Mark Traps.
   ========================================================= */
(function () {
  "use strict";

  var KEY = "wzfs-eal-lang";

  function getLang() {
    try { return localStorage.getItem(KEY) || "both"; } catch (e) { return "both"; }
  }
  function setLang(mode) {
    document.body.classList.toggle("hide-ko", mode === "en");
    try { localStorage.setItem(KEY, mode); } catch (e) { /* ignore */ }
    document.querySelectorAll("[data-eal-lang]").forEach(function (btn) {
      var on = btn.getAttribute("data-eal-lang") === mode;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function injectStyles() {
    if (document.getElementById("wzfs-eal-style")) return;
    var st = document.createElement("style");
    st.id = "wzfs-eal-style";
    st.textContent = [
      "body.hide-ko .ko, body.hide-ko .ko-line, body.hide-ko .ko-sub, body.hide-ko .flash .front .k { display: none !important; }",
      ".eal-global-wrap { margin: 0 0 18px; }",
      ".eal-global-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 14px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--border, #d5dce8); background: var(--surface, #ffffff); color: var(--text, #1b2433); font-size: .86rem; }",
      ".eal-global-title { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; font-weight: 700; color: var(--navy, #1F3864); }",
      ".eal-global-title .ko { font-weight: 500; color: var(--muted, #5a6577); font-size: .82rem; }",
      ".eal-global-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }",
      ".eal-seg { display: inline-flex; border: 1px solid var(--border, #d5dce8); border-radius: 7px; overflow: hidden; }",
      ".eal-seg button { font: inherit; font-size: .78rem; font-weight: 600; padding: 5px 10px; border: 0; background: transparent; color: var(--muted, #5a6577); cursor: pointer; }",
      ".eal-seg button.active { background: var(--navy, #1F3864); color: #ffffff; }",
      ":root[data-theme='dark'] .eal-seg button.active { background: var(--accent, #4fc3cc); color: #0e131c; }",
      "@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) .eal-seg button.active { background: var(--accent, #4fc3cc); color: #0e131c; } }",
      ".eal-drawer-btn { font: inherit; font-size: .8rem; font-weight: 600; padding: 5px 11px; border-radius: 7px; border: 1px solid var(--border, #d5dce8); background: var(--surface-2, #eef2f8); color: var(--text, #1b2433); cursor: pointer; }",
      ".eal-drawer-btn:hover { border-color: var(--accent, #0e7c86); }",
      ".eal-drawer { margin-top: 10px; padding: 16px; border-radius: 10px; border: 1px solid var(--border, #d5dce8); background: var(--surface, #ffffff); color: var(--text, #1b2433); font-size: .88rem; line-height: 1.55; }",
      ".eal-drawer[hidden] { display: none !important; }",
      ".eal-drawer-grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); margin-top: 12px; }",
      ".eal-box { padding: 12px 14px; border-radius: 8px; border: 1px solid var(--border, #d5dce8); background: var(--surface-2, #eef2f8); }",
      ".eal-box h4 { margin: 0 0 6px; font-size: .9rem; color: var(--navy, #1F3864); }",
      ".eal-box p, .eal-box li { margin: 4px 0; font-size: .84rem; }",
      ".eal-box ul { margin: 4px 0 0; padding-left: 18px; }",
      ".eal-table-wrap { overflow-x: auto; margin-top: 12px; border: 1px solid var(--border, #d5dce8); border-radius: 8px; }",
      ".eal-table { width: 100%; border-collapse: collapse; font-size: .83rem; background: var(--surface, #ffffff); }",
      ".eal-table th, .eal-table td { padding: 7px 10px; border-bottom: 1px solid var(--border, #d5dce8); text-align: left; vertical-align: top; }",
      ".eal-table thead th { background: #1F3864; color: #ffffff; font-weight: 600; }",
      ".eal-trap-bar { margin-top: 12px; padding: 10px 12px; border-radius: 8px; border-left: 4px solid var(--bad, #b42318); background: var(--bad-soft, #fdecea); font-size: .83rem; }",
      "@media print { .eal-global-wrap { display: none !important; } }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function buildBar() {
    var wrap = document.createElement("div");
    wrap.className = "eal-global-wrap noprint";
    wrap.innerHTML =
      '<div class="eal-global-bar" role="region" aria-label="EAL language and writing support">' +
        '<div class="eal-global-title">' +
          '<span>EAL Support</span>' +
          '<span class="ko">영어·한국어 학습 및 서술 도우미</span>' +
        '</div>' +
        '<div class="eal-global-actions">' +
          '<div class="eal-seg" role="group" aria-label="Korean translation display">' +
            '<button type="button" data-eal-lang="both">EN + 한국어</button>' +
            '<button type="button" data-eal-lang="en">EN only</button>' +
          '</div>' +
          '<button type="button" class="eal-drawer-btn" aria-expanded="false">Command Words, PAR &amp; Exam Rules</button>' +
        '</div>' +
      '</div>' +
      '<div class="eal-drawer" hidden>' +
        '<div class="eal-drawer-grid">' +
          '<div class="eal-box">' +
            '<h4>3-Tier Support Path <span class="ko">· 3단계 지원</span></h4>' +
            '<ul>' +
              '<li><strong>Core:</strong> Short parts + EN/KR key words + sentence frames.</li>' +
              '<li><strong>With support:</strong> Command word underlined + word bank + first line started.</li>' +
              '<li><strong>Without support:</strong> Full Cambridge exam question under time.</li>' +
            '</ul>' +
          '</div>' +
          '<div class="eal-box">' +
            '<h4>PAR Writing Frame <span class="ko">· Explain 문장 틀</span></h4>' +
            '<p><strong>P — Problem:</strong> State the need or risk in the question.<br>' +
               '<strong>A — Action:</strong> State the exact ICT method or tool.<br>' +
               '<strong>R — Result:</strong> State the clear technical effect.</p>' +
            '<p class="ko-line">문제(Problem) → ICT 조치(Action) → 구체적 결과(Result)</p>' +
          '</div>' +
          '<div class="eal-box">' +
            '<h4>NAME · SAY · TIE <span class="ko">· 고득점 답안 공식</span></h4>' +
            '<p><strong>NAME</strong> the exact ICT term (never a brand name).<br>' +
               '<strong>SAY</strong> what it does in one clear clause.<br>' +
               '<strong>TIE</strong> it back to the scenario in the question.</p>' +
            '<p class="ko-line">정확한 ICT 용어 → 기능 설명 → 문제 상황에 연결</p>' +
          '</div>' +
        '</div>' +
        '<div class="eal-table-wrap">' +
          '<table class="eal-table">' +
            '<thead><tr><th>Command Word</th><th>AO</th><th>How to Answer</th><th class="ko">한국어 안내</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>State / Identify / Give / Define</strong></td><td>AO1</td><td>One clear fact per mark. No long story needed.</td><td class="ko">점수당 핵심 사실 1개씩 간결하게 쓰기</td></tr>' +
              '<tr><td><strong>Describe</strong></td><td>AO1</td><td>Say what it is and its main features or steps.</td><td class="ko">무엇인지, 주요 특징이나 단계를 설명하기</td></tr>' +
              '<tr><td><strong>Explain</strong></td><td>AO1 / AO3</td><td>Say why or how using <strong>PAR</strong> (Problem - Action - Result).</td><td class="ko">이유·원리를 PAR 구조로 인과관계 있게 쓰기</td></tr>' +
              '<tr><td><strong>Compare / Contrast</strong></td><td>AO3</td><td>Link both sides in the same sentence using <strong>whereas</strong>.</td><td class="ko">whereas를 사용해 두 대상을 같은 문장에서 대조</td></tr>' +
              '<tr><td><strong>Evaluate / Discuss / Justify</strong></td><td>AO3</td><td>Give advantages, disadvantages, and a reasoned conclusion.</td><td class="ko">장점 + 단점 + 근거 있는 결론까지 작성</td></tr>' +
              '<tr><td><strong>Practical (Save / Format / Sort)</strong></td><td>AO2</td><td>Follow exact spelling, file name, extension &amp; Evidence screenshot.</td><td class="ko">정확한 파일명·확장자 저장 및 증거 스크린샷 포함</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
        '<div class="eal-trap-bar">' +
          '<strong>Zero-Mark Traps to Avoid (0점 함정 주의):</strong> ' +
          'Never write vague words alone (<em>easy, fast, better, cheaper</em>) — explain <em>what</em> is faster or cheaper. ' +
          'Never write commercial brand names (<em>Word, Excel, Google</em>) — use generic terms (<em>word processor, spreadsheet, search engine</em>). ' +
          '2027 Paperless Rule: no printing — save every file with the exact file name and generic extension (<code>.pdf</code>, <code>.csv</code>, <code>.rtf</code>, <code>.htm</code>, <code>.css</code>, <code>.png</code>, <code>.jpg</code>).' +
        '</div>' +
      '</div>';

    var drawer = wrap.querySelector(".eal-drawer");
    var toggleBtn = wrap.querySelector(".eal-drawer-btn");
    toggleBtn.addEventListener("click", function () {
      var open = drawer.hidden;
      drawer.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      toggleBtn.textContent = open ? "Hide Command Words & PAR Guide" : "Command Words, PAR & Exam Rules";
    });
    wrap.querySelectorAll("[data-eal-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-eal-lang"));
      });
    });
    return wrap;
  }

  function init() {
    injectStyles();
    if (!document.querySelector(".grade-bar") && !document.querySelector(".eal-global-wrap")) {
      var main = document.querySelector("main") || document.querySelector(".wrap") || document.body;
      if (main) main.insertBefore(buildBar(), main.firstChild);
    }
    setLang(getLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
