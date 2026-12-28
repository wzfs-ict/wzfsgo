/* =========================================================
   WZFS ICT · Cambridge 0417 Unit 21 Interactive Live Coding Lab
   14 progressive, auto-checked HTML & CSS missions covering every
   Paper 3 Website Authoring skill (21.1 - 21.3) with offline SVG
   image assets, per-criterion mark-scheme checks, EAL Korean hints,
   and shared progress persistence across Unit 21 pages.
   ========================================================= */
(function () {
  "use strict";

  var STORAGE_KEY = "wzfs-u21-missions-v2";

  function svgUri(svg) {
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  // Offline sample image assets so <img> and CSS background-image render cleanly without internet
  var ASSETS = {
    "reef.jpg": svgUri(
      "<svg xmlns='http://www.w3.org/2000/svg' width='360' height='200' viewBox='0 0 360 200'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0%' stop-color='#0369a1'/><stop offset='100%' stop-color='#0f172a'/></linearGradient></defs>" +
      "<rect width='360' height='200' fill='url(#g)'/>" +
      "<circle cx='72' cy='58' r='26' fill='#38bdf8' fill-opacity='.35'/>" +
      "<path d='M0 155 Q70 120 130 150 T270 142 T360 155 L360 200 L0 200 Z' fill='#0e7c86'/>" +
      "<path d='M40 165 C55 125 80 125 90 165 M190 160 C205 115 235 120 245 160' stroke='#f59e0b' stroke-width='6' fill='none' stroke-linecap='round'/>" +
      "<text x='18' y='34' fill='#ffffff' font-family='Segoe UI,Arial,sans-serif' font-size='15' font-weight='700'>Coral Reef Sanctuary</text>" +
      "<text x='18' y='52' fill='#bae6fd' font-family='Consolas,monospace' font-size='11'>reef.jpg (360 x 200)</text>" +
      "</svg>"
    ),
    "turtle.jpg": svgUri(
      "<svg xmlns='http://www.w3.org/2000/svg' width='320' height='180' viewBox='0 0 320 180'>" +
      "<rect width='320' height='180' fill='#0f766e'/>" +
      "<ellipse cx='165' cy='96' rx='58' ry='36' fill='#14532d' stroke='#86efac' stroke-width='3'/>" +
      "<circle cx='235' cy='90' r='16' fill='#166534'/>" +
      "<ellipse cx='140' cy='56' rx='26' ry='10' transform='rotate(-25 140 56)' fill='#166534'/>" +
      "<ellipse cx='140' cy='136' rx='26' ry='10' transform='rotate(25 140 136)' fill='#166534'/>" +
      "<text x='14' y='28' fill='#ffffff' font-family='Segoe UI,Arial,sans-serif' font-size='14' font-weight='700'>Green Sea Turtle</text>" +
      "<text x='14' y='45' fill='#ccfbf1' font-family='Consolas,monospace' font-size='11'>turtle.jpg (relative path)</text>" +
      "</svg>"
    ),
    "banner.png": svgUri(
      "<svg xmlns='http://www.w3.org/2000/svg' width='640' height='130' viewBox='0 0 640 130'>" +
      "<rect width='640' height='130' fill='#1F3864'/>" +
      "<rect x='0' y='118' width='640' height='12' fill='#0e7c86'/>" +
      "<circle cx='58' cy='62' r='30' fill='#0e7c86'/>" +
      "<text x='44' y='68' fill='#ffffff' font-family='Segoe UI,Arial,sans-serif' font-size='18' font-weight='700'>0417</text>" +
      "<text x='106' y='58' fill='#ffffff' font-family='Segoe UI,Arial,sans-serif' font-size='22' font-weight='700'>Weihai Coastal Conservation</text>" +
      "<text x='106' y='84' fill='#cbd5e1' font-family='Consolas,monospace' font-size='12'>banner.png (Paper 3 Website Asset)</text>" +
      "</svg>"
    ),
    "btn_next.png": svgUri(
      "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='48' viewBox='0 0 180 48'>" +
      "<rect width='180' height='48' rx='8' fill='#0e7c86'/>" +
      "<text x='90' y='29' text-anchor='middle' fill='#ffffff' font-family='Segoe UI,Arial,sans-serif' font-size='14' font-weight='700'>Open Gallery -></text>" +
      "</svg>"
    ),
    "logo.png": svgUri(
      "<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'>" +
      "<rect width='140' height='140' rx='14' fill='#1F3864'/>" +
      "<circle cx='70' cy='58' r='28' fill='none' stroke='#38bdf8' stroke-width='6'/>" +
      "<text x='70' y='64' text-anchor='middle' fill='#ffffff' font-family='Segoe UI,Arial,sans-serif' font-size='16' font-weight='700'>WZFS</text>" +
      "<text x='70' y='112' text-anchor='middle' fill='#cbd5e1' font-family='Consolas,monospace' font-size='11'>logo.png</text>" +
      "</svg>"
    ),
    "bg_wave.png": svgUri(
      "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='80' viewBox='0 0 160 80'>" +
      "<rect width='160' height='80' fill='#f1f5f9'/>" +
      "<path d='M0 40 Q40 24 80 40 T160 40' fill='none' stroke='#cbd5e1' stroke-width='2'/>" +
      "<path d='M0 68 Q40 52 80 68 T160 68' fill='none' stroke='#e2e8f0' stroke-width='2'/>" +
      "</svg>"
    )
  };

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function injectAssets(raw) {
    var out = raw;
    Object.keys(ASSETS).forEach(function (file) {
      var escaped = file.replace(/\./g, "\\.");
      // Replace src="reef.jpg" or src='reef.jpg'
      out = out.replace(new RegExp("src=([\"'])(?:\\./|images/)?" + escaped + "\\1", "gi"), 'src="' + ASSETS[file] + '"');
      // Replace url("bg_wave.png") or url('bg_wave.png') or url(bg_wave.png)
      out = out.replace(new RegExp("url\\(\\s*[\"']?(?:\\./|images/)?" + escaped + "[\"']?\\s*\\)", "gi"), 'url("' + ASSETS[file] + '")');
    });
    return out;
  }

  var MISSIONS = [
    {
      id: "m01_meta",
      cat: "html",
      num: "01",
      title: "Head Meta Tags & Base Target",
      tag: "21.2 Head",
      brief: "Inside <head>: add charset=\"UTF-8\", a viewport meta tag, a description meta tag, an author meta tag, a keywords meta tag, and <base target=\"_blank\">.",
      ko: "<head> 안에 charset, viewport, description, author, keywords 메타태그와 <base target=\"_blank\">를 추가하세요.",
      starter:
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n' +
        '  <title>Weihai Marine Sanctuary</title>\n' +
        '  <!-- Add the 5 required meta tags and base target below -->\n' +
        '</head>\n<body>\n' +
        '  <h1>Weihai Marine Sanctuary</h1>\n' +
        '  <p>Check the &lt;head&gt; section — meta tags are read by browsers and search engines.</p>\n' +
        '</body>\n</html>',
      hint: '<meta charset="UTF-8">, <meta name="viewport" content="width=device-width, initial-scale=1.0">, <meta name="description" content="Marine park">, <meta name="author" content="Candidate">, <meta name="keywords" content="marine, reef">, <base target="_blank">',
      solution:
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n' +
        '  <meta charset="UTF-8">\n' +
        '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
        '  <meta name="description" content="Weihai Marine Sanctuary official guide">\n' +
        '  <meta name="keywords" content="marine, sanctuary, reef, conservation">\n' +
        '  <meta name="author" content="Minji Kim">\n' +
        '  <title>Weihai Marine Sanctuary</title>\n' +
        '  <base target="_blank">\n' +
        '</head>\n<body>\n' +
        '  <h1>Weihai Marine Sanctuary</h1>\n' +
        '  <p>All 5 meta tags and base target are now valid inside &lt;head&gt;.</p>\n' +
        '</body>\n</html>',
      checks: [
        { label: "charset=\"UTF-8\" meta tag", test: function (c) { return /<meta[^>]*charset\s*=\s*["']?utf-8["']?/i.test(c); } },
        { label: "viewport meta tag", test: function (c) { return /<meta[^>]*name\s*=\s*["']viewport["'][^>]*content\s*=\s*["'][^"']+["']/i.test(c); } },
        { label: "description meta tag", test: function (c) { return /<meta[^>]*name\s*=\s*["']description["'][^>]*content\s*=\s*["'][^"']+["']/i.test(c); } },
        { label: "author & keywords meta tags", test: function (c) { return /name\s*=\s*["']author["']/i.test(c) && /name\s*=\s*["']keywords["']/i.test(c); } },
        { label: "<base target=\"_blank\"> in <head>", test: function (c) { return /<base[^>]*target\s*=\s*["']_blank["']/i.test(c); } }
      ]
    },
    {
      id: "m02_lists",
      cat: "html",
      num: "02",
      title: "Headings, Paragraphs & Lists (ul / ol)",
      tag: "21.2 Structure",
      brief: "Create an <h1> main heading, an <h2> subheading, a <p> paragraph, an unordered bullet list (<ul>) with at least 3 <li> items, and an ordered numbered list (<ol>) with at least 2 <li> steps.",
      ko: "<h1>, <h2>, <p>, 항목 3개 이상의 순서 없는 목록(<ul>)과 단계 2개 이상의 번호 목록(<ol>)을 작성하세요.",
      starter:
        '<h1>Coastal Clean-Up Day</h1>\n' +
        '<p>Volunteers meet at the harbour gate at 09:00.</p>\n\n' +
        '<!-- Add <h2>What to Bring</h2> and a <ul> with 3 <li> items -->\n\n' +
        '<!-- Add <h2>Safety Steps</h2> and an <ol> with 2 <li> items -->',
      hint: 'Use <ul><li>Gloves</li><li>Water bottle</li><li>Sun hat</li></ul> and <ol><li>Sign in</li><li>Sort waste</li></ol>.',
      solution:
        '<h1>Coastal Clean-Up Day</h1>\n' +
        '<p>Volunteers meet at the harbour gate at 09:00.</p>\n\n' +
        '<h2>What to Bring</h2>\n' +
        '<ul>\n  <li>Reusable gloves</li>\n  <li>Water bottle</li>\n  <li>Sun hat</li>\n</ul>\n\n' +
        '<h2>Safety Steps</h2>\n' +
        '<ol>\n  <li>Sign in with the team leader</li>\n  <li>Sort plastic and glass into separate bags</li>\n</ol>',
      checks: [
        { label: "<h1> heading & <p> paragraph", test: function (c) { return /<h1[^>]*>[\s\S]+?<\/h1>/i.test(c) && /<p[^>]*>[\s\S]+?<\/p>/i.test(c); } },
        { label: "<h2> subheading present", test: function (c) { return /<h2[^>]*>[\s\S]+?<\/h2>/i.test(c); } },
        { label: "Unordered list <ul> with 3+ items", test: function (c) { var m = c.match(/<ul[^>]*>([\s\S]*?)<\/ul>/i); return !!(m && (m[1].match(/<li\b/gi) || []).length >= 3); } },
        { label: "Ordered list <ol> with 2+ items", test: function (c) { var m = c.match(/<ol[^>]*>([\s\S]*?)<\/ol>/i); return !!(m && (m[1].match(/<li\b/gi) || []).length >= 2); } }
      ]
    },
    {
      id: "m03_images",
      cat: "html",
      num: "03",
      title: "Images, Alt Text, Relative Paths & Aspect Ratio",
      tag: "21.2 Images",
      brief: "Fix the broken C:\\ absolute path to a relative path (turtle.jpg), insert reef.jpg below it, give BOTH images descriptive alt text, and set width=\"240\" on reef.jpg WITHOUT setting height (to keep aspect ratio).",
      ko: "C:\\ 절대 경로를 상대 경로(turtle.jpg)로 고치고, reef.jpg를 추가한 뒤 두 이미지 모두 alt 속성을 넣고 reef.jpg에는 width=\"240\"만 지정해 비율을 유지하세요.",
      starter:
        '<h2>Marine Wildlife Gallery</h2>\n' +
        '<!-- 1. Fix the illegal absolute path below and add alt text -->\n' +
        '<img src="C:\\Users\\Student\\Desktop\\turtle.jpg" width="240">\n\n' +
        '<!-- 2. Add reef.jpg with descriptive alt text and width="240" (no height!) -->\n',
      hint: '<img src="turtle.jpg" alt="Green sea turtle swimming" width="240"> and <img src="reef.jpg" alt="Weihai coral reef" width="240">',
      solution:
        '<h2>Marine Wildlife Gallery</h2>\n' +
        '<img src="turtle.jpg" alt="Green sea turtle swimming" width="240">\n' +
        '<img src="reef.jpg" alt="Weihai coral reef habitat" width="240">',
      checks: [
        { label: "Zero absolute drive paths (no C:\\ or file:///)", test: function (c) { return !/[a-z]:\\|file:\/\//i.test(c); } },
        { label: "Relative path src=\"turtle.jpg\" included", test: function (c) { return /<img[^>]*src\s*=\s*["'](?:\.\/)?turtle\.jpg["']/i.test(c); } },
        { label: "Relative path src=\"reef.jpg\" with width=\"240\" and NO height", test: function (c) { var m = c.match(/<img[^>]*src\s*=\s*["'](?:\.\/)?reef\.jpg["'][^>]*>/i); return !!(m && /width\s*=\s*["']?240/i.test(m[0]) && !/height\s*=/i.test(m[0])); } },
        { label: "Both <img> tags have descriptive alt text (4+ chars)", test: function (c) { var imgs = c.match(/<img\b[^>]*>/gi) || []; return imgs.length >= 2 && imgs.every(function (t) { return /alt\s*=\s*["'][^"']{4,}["']/i.test(t); }); } }
      ]
    },
    {
      id: "m04_links",
      cat: "html",
      num: "04",
      title: "Clickable Image Link, Named Window & Mailto",
      tag: "21.2 Hyperlinks",
      brief: "1) Wrap <img src=\"btn_next.png\" alt=\"Open photo gallery\"> inside an <a> link to gallery.htm opening in named window target=\"_gallery\". 2) Add an email link to marine@wzfs.org with ?subject=Reef%20Visit.",
      ko: "1) btn_next.png 이미지를 target=\"_gallery\"가 지정된 gallery.htm 링크로 감싸세요. 2) ?subject=Reef%20Visit이 포함된 mailto: 링크를 추가하세요.",
      starter:
        '<h2>Explore More</h2>\n' +
        '<!-- 1. Turn this image into a hyperlink to gallery.htm with target="_gallery" -->\n' +
        '<img src="btn_next.png" alt="Open photo gallery">\n\n' +
        '<!-- 2. Add a mailto: hyperlink with subject -->\n' +
        '<p>Questions? <a href="">Email the Sanctuary Team</a></p>',
      hint: '<a href="gallery.htm" target="_gallery"><img src="btn_next.png" alt="Open photo gallery"></a> and <a href="mailto:marine@wzfs.org?subject=Reef%20Visit">Email the Sanctuary Team</a>',
      solution:
        '<h2>Explore More</h2>\n' +
        '<p><a href="gallery.htm" target="_gallery"><img src="btn_next.png" alt="Open photo gallery"></a></p>\n' +
        '<p>Questions? <a href="mailto:marine@wzfs.org?subject=Reef%20Visit">Email the Sanctuary Team</a></p>',
      checks: [
        { label: "<img> wrapped cleanly inside <a>...</a>", test: function (c) { return /<a\b[^>]*>[\s\S]*?<img\b[^>]*btn_next\.png[^>]*>[\s\S]*?<\/a>/i.test(c); } },
        { label: "Link points to gallery.htm with target=\"_gallery\"", test: function (c) { return /<a\b(?=[^>]*href\s*=\s*["']gallery\.htm["'])(?=[^>]*target\s*=\s*["']_gallery["'])[^>]*>/i.test(c); } },
        { label: "Email link uses mailto:marine@wzfs.org", test: function (c) { return /href\s*=\s*["']mailto:marine@wzfs\.org/i.test(c); } },
        { label: "Email link includes ?subject= parameter", test: function (c) { return /href\s*=\s*["']mailto:[^"']*\?subject=[^"']+/i.test(c); } }
      ]
    },
    {
      id: "m05_bookmarks",
      cat: "html",
      num: "05",
      title: "Same-Page Bookmarks (id & #href)",
      tag: "21.2 Bookmarks",
      brief: "Add bookmark id=\"top\" to the <h1> tag, bookmark id=\"tours\" to the second <h2> tag, a jump link href=\"#tours\" in the nav paragraph, and a return link href=\"#top\" at the bottom.",
      ko: "<h1>에 id=\"top\", 두 번째 <h2>에 id=\"tours\"를 지정하고, 상단 메뉴에는 href=\"#tours\", 하단에는 href=\"#top\" 링크를 연결하세요.",
      starter:
        '<h1>Weihai Sanctuary Guide</h1>\n' +
        '<p>Jump to: <a href="">Boat Tours</a></p>\n\n' +
        '<h2>About the Reef</h2>\n' +
        '<p>Home to over 120 coastal species along the Shandong peninsula.</p>\n\n' +
        '<h2>Boat Tours</h2>\n' +
        '<p>Daily guided eco-tours depart at 10:00 and 14:00.</p>\n\n' +
        '<p><a href="">Back to Top</a></p>',
      hint: 'Remember: NO # inside id="top", YES # inside href="#top".',
      solution:
        '<h1 id="top">Weihai Sanctuary Guide</h1>\n' +
        '<p>Jump to: <a href="#tours">Boat Tours</a></p>\n\n' +
        '<h2>About the Reef</h2>\n' +
        '<p>Home to over 120 coastal species along the Shandong peninsula.</p>\n\n' +
        '<h2 id="tours">Boat Tours</h2>\n' +
        '<p>Daily guided eco-tours depart at 10:00 and 14:00.</p>\n\n' +
        '<p><a href="#top">Back to Top</a></p>',
      checks: [
        { label: "Bookmark id=\"top\" (without #) on <h1>", test: function (c) { return /<h1[^>]*\bid\s*=\s*["']top["']/i.test(c); } },
        { label: "Bookmark id=\"tours\" (without #) on <h2>", test: function (c) { return /<h2[^>]*\bid\s*=\s*["']tours["']/i.test(c); } },
        { label: "Anchor link href=\"#tours\"", test: function (c) { return /<a[^>]*href\s*=\s*["']#tours["']/i.test(c); } },
        { label: "Anchor link href=\"#top\"", test: function (c) { return /<a[^>]*href\s*=\s*["']#top["']/i.test(c); } }
      ]
    },
    {
      id: "m06_table_basic",
      cat: "html",
      num: "06",
      title: "Tables Part 1: Structure, Headers & % Widths",
      tag: "21.2 Tables",
      brief: "Create a 3-column HTML table set to style=\"width:90%\" with a header row (<th> for Site, Depth, Status) and at least 2 data rows (<tr> with 3 <td> cells each). Give the first header cell style=\"width:40%\".",
      ko: "width:90% 표에 <th> 헤더 행 1개(첫 열 width:40%)와 <td> 데이터 행 2개 이상(각 3열)을 작성하세요.",
      starter:
        '<style>\n  table { border-collapse: collapse; }\n  th, td { border: 1px solid #1F3864; padding: 8px; text-align: left; }\n  th { background-color: #eef2f8; }\n</style>\n' +
        '<table>\n' +
        '  <tr>\n' +
        '    <th>Site</th><th>Depth</th><th>Status</th>\n' +
        '  </tr>\n' +
        '  <!-- Add 2 data rows with 3 <td> cells each -->\n' +
        '</table>',
      hint: '<table style="width:90%">, <th style="width:40%">Site</th>, and two rows like <tr><td>North Cove</td><td>12 m</td><td>Protected</td></tr>.',
      solution:
        '<style>\n  table { border-collapse: collapse; }\n  th, td { border: 1px solid #1F3864; padding: 8px; text-align: left; }\n  th { background-color: #eef2f8; }\n</style>\n' +
        '<table style="width:90%">\n' +
        '  <tr>\n' +
        '    <th style="width:40%">Site</th><th style="width:30%">Depth</th><th style="width:30%">Status</th>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <td>North Cove</td><td>12 m</td><td>Protected</td>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <td>East Reef</td><td>18 m</td><td>Monitoring</td>\n' +
        '  </tr>\n' +
        '</table>',
      checks: [
        { label: "Table width set to 90%", test: function (c) { return /<table[^>]*width\s*[:=]\s*["']?90%/i.test(c) || /table\s*\{[^}]*width\s*:\s*90%/i.test(c); } },
        { label: "Header row with 3 <th> cells", test: function (c) { return (c.match(/<th\b/gi) || []).length >= 3; } },
        { label: "First column width set to 40%", test: function (c) { return /width\s*[:=]\s*["']?40%/i.test(c); } },
        { label: "At least 2 data rows (6+ <td> cells)", test: function (c) { return (c.match(/<td\b/gi) || []).length >= 6; } }
      ]
    },
    {
      id: "m07_table_merge",
      cat: "html",
      num: "07",
      title: "Tables Part 2: Paper 3 colspan, rowspan & Image Cell",
      tag: "21.2 Tables",
      brief: "Build a classic Cambridge Paper 3 3-column page layout table: Row 1 banner spans 3 columns (colspan=\"3\") containing banner.png; Row 2 left cell spans 2 rows (rowspan=\"2\") containing logo.png; Row 4 footer spans 3 columns (colspan=\"3\").",
      ko: "Paper 3 대표 표 레이아웃: 1행 banner.png(colspan=\"3\"), 2행 왼쪽 셀 logo.png(rowspan=\"2\"), 마지막 바닥글 행(colspan=\"3\")을 완성하세요.",
      starter:
        '<style>\n  table { width: 95%; margin: 0 auto; border-collapse: collapse; }\n  td, th { border: 1px solid #1F3864; padding: 8px; vertical-align: top; }\n</style>\n' +
        '<table>\n' +
        '  <tr>\n' +
        '    <!-- Make this banner cell span 3 columns -->\n' +
        '    <td><img src="banner.png" alt="Weihai Coastal Conservation banner" style="width:100%"></td>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <!-- Make this logo cell span 2 rows -->\n' +
        '    <td style="width:28%"><img src="logo.png" alt="WZFS logo" style="width:100%"></td>\n' +
        '    <td><h3>Mission</h3><p>Protecting marine habitats.</p></td>\n' +
        '    <td><h3>Location</h3><p>Weihai Coast</p></td>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <!-- Notice only 2 cells here because the left cell spans down! -->\n' +
        '    <td colspan="2"><img src="reef.jpg" alt="Coral reef" style="width:100%"></td>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <!-- Make this footer cell span 3 columns -->\n' +
        '    <td>Edited by Candidate Name, CN001, 0451</td>\n' +
        '  </tr>\n' +
        '</table>',
      hint: 'Add colspan="3" on row 1 <td> and row 4 <td>, and rowspan="2" on the logo <td> in row 2.',
      solution:
        '<style>\n  table { width: 95%; margin: 0 auto; border-collapse: collapse; }\n  td, th { border: 1px solid #1F3864; padding: 8px; vertical-align: top; }\n</style>\n' +
        '<table>\n' +
        '  <tr>\n' +
        '    <td colspan="3"><img src="banner.png" alt="Weihai Coastal Conservation banner" style="width:100%"></td>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <td rowspan="2" style="width:28%"><img src="logo.png" alt="WZFS logo" style="width:100%"></td>\n' +
        '    <td><h3>Mission</h3><p>Protecting marine habitats.</p></td>\n' +
        '    <td><h3>Location</h3><p>Weihai Coast</p></td>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <td colspan="2"><img src="reef.jpg" alt="Coral reef" style="width:100%"></td>\n' +
        '  </tr>\n' +
        '  <tr>\n' +
        '    <td colspan="3">Edited by Candidate Name, CN001, 0451</td>\n' +
        '  </tr>\n' +
        '</table>',
      checks: [
        { label: "Two cells with colspan=\"3\" (top banner & bottom footer)", test: function (c) { return (c.match(/colspan\s*=\s*["']?3["']?/gi) || []).length >= 2; } },
        { label: "Side cell uses rowspan=\"2\"", test: function (c) { return /rowspan\s*=\s*["']?2["']?/i.test(c); } },
        { label: "Banner, logo and reef images all have alt text", test: function (c) { var imgs = c.match(/<img\b[^>]*>/gi) || []; return imgs.length >= 3 && imgs.every(function (t) { return /alt\s*=\s*["'][^"']{3,}["']/i.test(t); }); } }
      ]
    },
    {
      id: "m08_media",
      cat: "html",
      num: "08",
      title: "HTML5 Video & Audio with Fallback Text",
      tag: "21.2 Media",
      brief: "Embed: 1) <video width=\"320\" controls> with <source src=\"dive.mp4\" type=\"video/mp4\"> and fallback message, and 2) <audio controls> with <source src=\"waves.mp3\" type=\"audio/mpeg\"> and fallback message.",
      ko: "1) controls, type=\"video/mp4\", 대체 문구가 있는 <video> 태그와 2) controls, type=\"audio/mpeg\", 대체 문구가 있는 <audio> 태그를 작성하세요.",
      starter:
        '<h2>Multimedia Briefing</h2>\n' +
        '<!-- 1. Add HTML5 <video> element for dive.mp4 (width="320", controls, fallback text) -->\n\n' +
        '<!-- 2. Add HTML5 <audio> element for waves.mp3 (controls, type="audio/mpeg", fallback text) -->\n',
      hint: '<video width="320" controls><source src="dive.mp4" type="video/mp4">Your browser does not support video.</video>',
      solution:
        '<h2>Multimedia Briefing</h2>\n' +
        '<video width="320" controls>\n' +
        '  <source src="dive.mp4" type="video/mp4">\n' +
        '  Your browser does not support the video element.\n' +
        '</video>\n' +
        '<br>\n' +
        '<audio controls>\n' +
        '  <source src="waves.mp3" type="audio/mpeg">\n' +
        '  Your browser does not support the audio element.\n' +
        '</audio>',
      checks: [
        { label: "<video width=\"320\" controls> opening tag", test: function (c) { return /<video(?=[^>]*width\s*=\s*["']?320)(?=[^>]*controls)[^>]*>/i.test(c); } },
        { label: "<source src=\"dive.mp4\" type=\"video/mp4\">", test: function (c) { return /<source(?=[^>]*src\s*=\s*["']dive\.mp4["'])(?=[^>]*type\s*=\s*["']video\/mp4["'])[^>]*>/i.test(c); } },
        { label: "Video fallback error text before </video>", test: function (c) { var m = c.match(/<video[^>]*>([\s\S]*?)<\/video>/i); return !!(m && m[1].replace(/<[^>]+>/g, "").trim().length >= 8); } },
        { label: "<audio controls> with waves.mp3 (audio/mpeg) & fallback", test: function (c) { var m = c.match(/<audio[^>]*controls[^>]*>([\s\S]*?)<\/audio>/i); return !!(m && /src\s*=\s*["']waves\.mp3["']/i.test(m[1]) && /type\s*=\s*["']audio\/mpeg["']/i.test(m[1]) && m[1].replace(/<[^>]+>/g, "").trim().length >= 8); } }
      ]
    },
    {
      id: "m09_css_hex",
      cat: "css",
      num: "09",
      title: "CSS Comment & Reordered RGB Hex Colours",
      tag: "21.3 CSS Colours",
      brief: "1) Add CSS comment /* Alex Kim, CN001, 0451 */ at the top of <style>. 2) Style h1 with colour Blue=80, Red=1F, Green=38 (reorder to #RRGGBB!). 3) Style h2 with Green=7C, Blue=86, Red=0E (reorder to #RRGGBB!).",
      ko: "1) 맨 위에 /* Alex Kim, CN001, 0451 */ 주석을 넣으세요. 2) 시험 함정 주의: 주어진 Blue/Red/Green 순서를 반드시 #RRGGBB 순서로 바꿔 h1과 h2 색상을 지정하세요.",
      starter:
        '<style>\n' +
        '  /* Replace with candidate comment containing 0451 */\n' +
        '  h1 {\n' +
        '    /* Blue=80, Red=1F, Green=38 -> write #RRGGBB */\n' +
        '  }\n' +
        '  h2 {\n' +
        '    /* Green=7C, Blue=86, Red=0E -> write #RRGGBB */\n' +
        '  }\n' +
        '</style>\n' +
        '<h1>Marine Conservation Report</h1>\n' +
        '<h2>Hex Colour Verification</h2>',
      hint: 'Red-Green-Blue order: h1 { color: #1F3880; } and h2 { color: #0E7C86; }. Never use HTML <!-- --> comments inside CSS!',
      solution:
        '<style>\n' +
        '  /* Alex Kim, CN001, 0451 */\n' +
        '  h1 {\n    color: #1F3880;\n  }\n' +
        '  h2 {\n    color: #0E7C86;\n  }\n' +
        '</style>\n' +
        '<h1>Marine Conservation Report</h1>\n' +
        '<h2>Hex Colour Verification</h2>',
      checks: [
        { label: "Valid CSS comment /* ... 0451 ... */", test: function (c) { return /\/\*[\s\S]*0451[\s\S]*\*\//.test(c); } },
        { label: "No illegal HTML <!-- --> comment inside <style>", test: function (c) { var m = c.match(/<style[^>]*>([\s\S]*?)<\/style>/i); return !!(m && !/<!--/.test(m[1])); } },
        { label: "h1 uses reordered #1F3880 (Red 1F, Green 38, Blue 80)", test: function (c) { return /h1\s*\{[^}]*color\s*:\s*#1f3880/i.test(c); } },
        { label: "h2 uses reordered #0E7C86 (Red 0E, Green 7C, Blue 86)", test: function (c) { return /h2\s*\{[^}]*color\s*:\s*#0e7c86/i.test(c); } }
      ]
    },
    {
      id: "m10_css_fonts",
      cat: "css",
      num: "10",
      title: "Font Stacks, Generic Fallbacks & Alignment",
      tag: "21.3 Typography",
      brief: "Style body with font-family: \"Times New Roman\", Times, serif; (quoted multi-word font + unquoted generic fallback) and font-size: 16px. Style h1 with font-family: Arial, Helvetica, sans-serif; text-align: center; and font-weight: bold.",
      ko: "body에는 \"Times New Roman\", Times, serif와 16px을, h1에는 Arial, Helvetica, sans-serif, 가운데 정렬, 굵게를 적용하세요.",
      starter:
        '<style>\n' +
        '  body {\n    /* Add serif font stack and font-size: 16px */\n  }\n' +
        '  h1 {\n    /* Add sans-serif font stack, center align and bold */\n  }\n' +
        '</style>\n' +
        '<h1>Typography Specification</h1>\n' +
        '<p>Cambridge Paper 3 tests exact font fallback order: specific font first, generic family last without quotes.</p>',
      hint: 'body { font-family: "Times New Roman", Times, serif; font-size: 16px; }  h1 { font-family: Arial, Helvetica, sans-serif; text-align: center; font-weight: bold; }',
      solution:
        '<style>\n' +
        '  body {\n    font-family: "Times New Roman", Times, serif;\n    font-size: 16px;\n  }\n' +
        '  h1 {\n    font-family: Arial, Helvetica, sans-serif;\n    text-align: center;\n    font-weight: bold;\n  }\n' +
        '</style>\n' +
        '<h1>Typography Specification</h1>\n' +
        '<p>Cambridge Paper 3 tests exact font fallback order: specific font first, generic family last without quotes.</p>',
      checks: [
        { label: "body uses \"Times New Roman\", Times, serif", test: function (c) { return /body\s*\{[^}]*font-family\s*:\s*["']Times New Roman["']\s*,\s*Times\s*,\s*serif/i.test(c); } },
        { label: "body sets font-size: 16px", test: function (c) { return /body\s*\{[^}]*font-size\s*:\s*16px/i.test(c); } },
        { label: "h1 uses Arial, Helvetica, sans-serif", test: function (c) { return /h1\s*\{[^}]*font-family\s*:[^;]*Arial[^;]*Helvetica[^;]*sans-serif/i.test(c); } },
        { label: "h1 sets text-align: center and font-weight: bold", test: function (c) { return /h1\s*\{[^}]*text-align\s*:\s*center/i.test(c) && /h1\s*\{[^}]*font-weight\s*:\s*bold/i.test(c); } }
      ]
    },
    {
      id: "m11_css_table",
      cat: "css",
      num: "11",
      title: "CSS Table Styling: Centre, Collapse, Borders & Padding",
      tag: "21.3 Table CSS",
      brief: "Format table with width: 80%, centred horizontally (margin-left: auto; margin-right: auto;), border-collapse: collapse, and outer border: 3px solid #1F3864. Format td with border: 1px solid #64748b, padding: 10px, and vertical-align: top.",
      ko: "table을 가로 80%·가운데 정렬(margin-left/right: auto)·border-collapse: collapse·외곽선 3px solid #1F3864로 설정하고, td에 1px 테두리·10px 여백·vertical-align: top을 지정하세요.",
      starter:
        '<style>\n' +
        '  table {\n    width: 80%;\n    /* Centre horizontally, collapse borders, add 3px solid #1F3864 border */\n  }\n' +
        '  td {\n    /* Add 1px solid #64748b border, 10px padding, vertical-align: top */\n  }\n' +
        '</style>\n' +
        '<table>\n' +
        '  <tr><td><strong>Zone A</strong></td><td>Coral survey data collected across 14 sampling stations during spring tide.</td></tr>\n' +
        '  <tr><td><strong>Zone B</strong></td><td>Seagrass recovery confirmed.</td></tr>\n' +
        '</table>',
      hint: 'table { width: 80%; margin-left: auto; margin-right: auto; border-collapse: collapse; border: 3px solid #1F3864; } td { border: 1px solid #64748b; padding: 10px; vertical-align: top; }',
      solution:
        '<style>\n' +
        '  table {\n    width: 80%;\n    margin-left: auto;\n    margin-right: auto;\n    border-collapse: collapse;\n    border: 3px solid #1F3864;\n  }\n' +
        '  td {\n    border: 1px solid #64748b;\n    padding: 10px;\n    vertical-align: top;\n  }\n' +
        '</style>\n' +
        '<table>\n' +
        '  <tr><td><strong>Zone A</strong></td><td>Coral survey data collected across 14 sampling stations during spring tide.</td></tr>\n' +
        '  <tr><td><strong>Zone B</strong></td><td>Seagrass recovery confirmed.</td></tr>\n' +
        '</table>',
      checks: [
        { label: "table centred with margin-left: auto & margin-right: auto", test: function (c) { return /table\s*\{[^}]*margin-left\s*:\s*auto/i.test(c) && /table\s*\{[^}]*margin-right\s*:\s*auto/i.test(c); } },
        { label: "table uses border-collapse: collapse", test: function (c) { return /table\s*\{[^}]*border-collapse\s*:\s*collapse/i.test(c); } },
        { label: "table outer border: 3px solid #1F3864", test: function (c) { return /table\s*\{[^}]*border\s*:\s*3px\s+solid\s+#1f3864/i.test(c); } },
        { label: "td sets 1px solid #64748b, padding: 10px, vertical-align: top", test: function (c) { return /td\s*\{[^}]*border\s*:\s*1px\s+solid\s+#64748b/i.test(c) && /td\s*\{[^}]*padding\s*:\s*10px/i.test(c) && /td\s*\{[^}]*vertical-align\s*:\s*top/i.test(c); } }
      ]
    },
    {
      id: "m12_classes_bg",
      cat: "css",
      num: "12",
      title: "CSS Classes (.name) & Background Image",
      tag: "21.3 Selectors",
      brief: "1) Add background-image: url(\"bg_wave.png\"); to body. 2) Define a CSS class .highlight with background-color: #fdf3e1; font-style: italic; padding: 8px; and apply class=\"highlight\" to the second paragraph ONLY.",
      ko: "1) body에 background-image: url(\"bg_wave.png\")를 적용하세요. 2) .highlight 클래스를 만들어 두 번째 문단에만 class=\"highlight\"를 적용하세요.",
      starter:
        '<style>\n' +
        '  body {\n    font-family: Arial, sans-serif;\n    /* Add background-image: url("bg_wave.png"); */\n  }\n' +
        '  /* Define .highlight class below */\n' +
        '</style>\n' +
        '<h2>Visitor Notice</h2>\n' +
        '<p>Regular sanctuary opening hours are 08:30 to 17:00.</p>\n' +
        '<p>Important: Do not touch coral or leave plastic on the shore.</p>',
      hint: 'body { background-image: url("bg_wave.png"); } .highlight { background-color: #fdf3e1; font-style: italic; padding: 8px; } and <p class="highlight">...',
      solution:
        '<style>\n' +
        '  body {\n    font-family: Arial, sans-serif;\n    background-image: url("bg_wave.png");\n  }\n' +
        '  .highlight {\n    background-color: #fdf3e1;\n    font-style: italic;\n    padding: 8px;\n  }\n' +
        '</style>\n' +
        '<h2>Visitor Notice</h2>\n' +
        '<p>Regular sanctuary opening hours are 08:30 to 17:00.</p>\n' +
        '<p class="highlight">Important: Do not touch coral or leave plastic on the shore.</p>',
      checks: [
        { label: "body sets background-image: url(\"bg_wave.png\")", test: function (c) { return /background-image\s*:\s*url\(\s*["']?bg_wave\.png["']?\s*\)/i.test(c); } },
        { label: ".highlight class sets #fdf3e1 & italic", test: function (c) { return /\.highlight\s*\{[^}]*background-color\s*:\s*#fdf3e1/i.test(c) && /\.highlight\s*\{[^}]*font-style\s*:\s*italic/i.test(c); } },
        { label: "class=\"highlight\" applied to the second <p> only", test: function (c) { return (c.match(/class\s*=\s*["']highlight["']/gi) || []).length === 1 && /<p[^>]*class\s*=\s*["']highlight["'][^>]*>[\s\S]*Important/i.test(c); } }
      ]
    },
    {
      id: "m13_cascade",
      cat: "css",
      num: "13",
      title: "Stylesheet Order & CSS Cascade Hierarchy",
      tag: "21.3 Cascade",
      brief: "1) In <head>, attach base.css BEFORE override.css using relative paths so override.css takes higher priority. 2) Inside the second <style> block, override p to color: #1e7d4f. 3) Give the third <p> an inline style=\"color: #b42318;\" so it beats both stylesheets.",
      ko: "1) <head>에 base.css를 먼저, override.css를 나중에 연결하세요. 2) 두 번째 <style>에서 p 색상을 #1e7d4f로 덮어쓰고, 3) 세 번째 <p>에 인라인 style=\"color: #b42318;\"을 적용하세요.",
      starter:
        '<!DOCTYPE html>\n<html>\n<head>\n' +
        '  <meta charset="UTF-8">\n' +
        '  <title>CSS Cascade Test</title>\n' +
        '  <!-- Attach base.css first, then override.css second -->\n' +
        '  <style>\n    /* Simulates 1st stylesheet */\n    p { color: #1F3864; font-family: Arial, sans-serif; }\n  </style>\n' +
        '  <style>\n    /* Simulates 2nd stylesheet (override p colour to #1e7d4f) */\n  </style>\n' +
        '</head>\n<body>\n' +
        '  <p>1. Receives green from the 2nd stylesheet.</p>\n' +
        '  <p>2. Also receives green from the 2nd stylesheet.</p>\n' +
        '  <p>3. Give me an inline style so red (#b42318) beats everything!</p>\n' +
        '</body>\n</html>',
      hint: '<link rel="stylesheet" href="base.css"> before <link rel="stylesheet" href="override.css">, p { color: #1e7d4f; }, and <p style="color: #b42318;">.',
      solution:
        '<!DOCTYPE html>\n<html>\n<head>\n' +
        '  <meta charset="UTF-8">\n' +
        '  <title>CSS Cascade Test</title>\n' +
        '  <link rel="stylesheet" href="base.css">\n' +
        '  <link rel="stylesheet" href="override.css">\n' +
        '  <style>\n    /* Simulates 1st stylesheet */\n    p { color: #1F3864; font-family: Arial, sans-serif; }\n  </style>\n' +
        '  <style>\n    /* Simulates 2nd stylesheet */\n    p { color: #1e7d4f; }\n  </style>\n' +
        '</head>\n<body>\n' +
        '  <p>1. Receives green from the 2nd stylesheet.</p>\n' +
        '  <p>2. Also receives green from the 2nd stylesheet.</p>\n' +
        '  <p style="color: #b42318;">3. Inline style (#b42318) beats both attached stylesheets!</p>\n' +
        '</body>\n</html>',
      checks: [
        { label: "base.css attached BEFORE override.css (relative paths)", test: function (c) { var a = c.toLowerCase().indexOf('href="base.css"'), b = c.toLowerCase().indexOf('href="override.css"'); return a !== -1 && b !== -1 && a < b && !/[a-z]:\\/i.test(c); } },
        { label: "Second <style> overrides p colour to #1e7d4f", test: function (c) { return /p\s*\{[^}]*color\s*:\s*#1e7d4f/i.test(c); } },
        { label: "Third paragraph has inline style=\"color: #b42318;\"", test: function (c) { return /<p[^>]*style\s*=\s*["'][^"']*color\s*:\s*#b42318/i.test(c); } }
      ]
    },
    {
      id: "m14_capstone",
      cat: "exam",
      num: "14",
      title: "Full Paper 3 Mini-Exam Build (All Skills Combined)",
      tag: "Paper 3 Exam",
      brief: "Complete a full mini Paper 3 page: (1) CSS comment with your candidate number 0451, (2) centred collapsed table (width: 90%), (3) top banner cell with colspan=\"2\" and banner.png with alt text, (4) left cell with rowspan=\"2\" and reef.jpg with alt text, (5) .accent class applied to a notice, and (6) working #top bookmark + mailto: link.",
      ko: "Paper 3 실전 종합 미션: CSS 주석(0451), 가운데 정렬·병합 테두리 표(90%), colspan=\"2\" 배너, rowspan=\"2\" 이미지, .accent 클래스, #top 북마크와 mailto: 링크를 한 페이지에 완성하세요.",
      starter:
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n' +
        '  <meta charset="UTF-8">\n' +
        '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
        '  <title>Paper 3 Final Build</title>\n' +
        '  <style>\n' +
        '    /* Add candidate comment with 0451 */\n' +
        '    body { font-family: Arial, Helvetica, sans-serif; background-color: #f8fafc; margin: 12px; }\n' +
        '    table { width: 90%; /* Add margin-left/right auto & border-collapse */ border: 2px solid #1F3864; background: #fff; }\n' +
        '    td { border: 1px solid #94a3b8; padding: 10px; vertical-align: top; }\n' +
        '    /* Add .accent class */\n' +
        '  </style>\n' +
        '</head>\n<body>\n' +
        '  <table id="top">\n' +
        '    <tr>\n' +
        '      <!-- colspan="2" with banner.png -->\n' +
        '      <td><img src="banner.png" style="width:100%"></td>\n' +
        '    </tr>\n' +
        '    <tr>\n' +
        '      <!-- rowspan="2" with reef.jpg -->\n' +
        '      <td style="width:45%"><img src="reef.jpg" style="width:100%"></td>\n' +
        '      <td>\n' +
        '        <h2>2027 Paperless Submission</h2>\n' +
        '        <p>Apply the .accent class to this important reminder.</p>\n' +
        '      </td>\n' +
        '    </tr>\n' +
        '    <tr>\n' +
        '      <td><a href="">Back to Top</a> | <a href="">Contact Examiner</a></td>\n' +
        '    </tr>\n' +
        '  </table>\n' +
        '</body>\n</html>',
      hint: 'Check every item in the live mark-scheme checklist below as you type! Add /* Name, CN001, 0451 */, margin-left: auto; margin-right: auto; border-collapse: collapse;, .accent { background-color: #fdf3e1; font-weight: bold; }, colspan="2", rowspan="2", alt="..." on both images, href="#top" and href="mailto:ict@wzfs.org".',
      solution:
        '<!DOCTYPE html>\n<html lang="en">\n<head>\n' +
        '  <meta charset="UTF-8">\n' +
        '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
        '  <title>Paper 3 Final Build</title>\n' +
        '  <style>\n' +
        '    /* Minji Kim, CN001, 0451 */\n' +
        '    body { font-family: Arial, Helvetica, sans-serif; background-color: #f8fafc; margin: 12px; }\n' +
        '    table { width: 90%; margin-left: auto; margin-right: auto; border-collapse: collapse; border: 2px solid #1F3864; background: #fff; }\n' +
        '    td { border: 1px solid #94a3b8; padding: 10px; vertical-align: top; }\n' +
        '    .accent { background-color: #fdf3e1; padding: 6px 8px; font-weight: bold; color: #1F3864; }\n' +
        '  </style>\n' +
        '</head>\n<body>\n' +
        '  <table id="top">\n' +
        '    <tr>\n' +
        '      <td colspan="2"><img src="banner.png" alt="Weihai Coastal Conservation banner" style="width:100%"></td>\n' +
        '    </tr>\n' +
        '    <tr>\n' +
        '      <td rowspan="2" style="width:45%"><img src="reef.jpg" alt="Coral reef sanctuary" style="width:100%"></td>\n' +
        '      <td>\n' +
        '        <h2>2027 Paperless Submission</h2>\n' +
        '        <p class="accent">Save all .htm, .css and Evidence .docx files inside your single working folder.</p>\n' +
        '      </td>\n' +
        '    </tr>\n' +
        '    <tr>\n' +
        '      <td><a href="#top">Back to Top</a> | <a href="mailto:ict@wzfs.org?subject=Unit21">Contact Examiner</a></td>\n' +
        '    </tr>\n' +
        '  </table>\n' +
        '</body>\n</html>',
      checks: [
        { label: "CSS comment with candidate number 0451", test: function (c) { return /\/\*[\s\S]*0451[\s\S]*\*\//.test(c); } },
        { label: "Centred table (margin-left/right: auto) + border-collapse", test: function (c) { return /margin-left\s*:\s*auto/i.test(c) && /margin-right\s*:\s*auto/i.test(c) && /border-collapse\s*:\s*collapse/i.test(c); } },
        { label: "colspan=\"2\" banner & rowspan=\"2\" image cell", test: function (c) { return /colspan\s*=\s*["']?2["']?/i.test(c) && /rowspan\s*=\s*["']?2["']?/i.test(c); } },
        { label: "Both images (banner.png, reef.jpg) have descriptive alt text", test: function (c) { var imgs = c.match(/<img\b[^>]*>/gi) || []; return imgs.length >= 2 && imgs.every(function (t) { return /alt\s*=\s*["'][^"']{4,}["']/i.test(t); }); } },
        { label: ".accent CSS class defined & applied via class=\"accent\"", test: function (c) { return /\.accent\s*\{[^}]+\}/i.test(c) && /class\s*=\s*["']accent["']/i.test(c); } },
        { label: "#top bookmark link & mailto: link (zero C:\\ paths)", test: function (c) { return /href\s*=\s*["']#top["']/i.test(c) && /href\s*=\s*["']mailto:[^"']+/i.test(c) && !/[a-z]:\\/i.test(c); } }
      ]
    }
  ];

  function injectStyles() {
    if (document.getElementById("u21-lab-style")) return;
    var st = document.createElement("style");
    st.id = "u21-lab-style";
    st.textContent = [
      ".u21-lab { margin-top: 8px; }",
      ".u21-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; }",
      ".u21-filters { display: flex; flex-wrap: wrap; gap: 6px; padding: 4px; background: var(--surface-2, #eef2f8); border-radius: 9px; }",
      ".u21-fbtn { font: inherit; font-size: .82rem; font-weight: 600; padding: 6px 12px; border: 0; border-radius: 6px; background: transparent; color: var(--muted, #5a6577); cursor: pointer; white-space: nowrap; }",
      ".u21-fbtn.active { background: var(--surface, #ffffff); color: var(--navy, #1F3864); box-shadow: 0 1px 3px rgba(0,0,0,.08); }",
      ".u21-tally { font-size: .88rem; font-weight: 700; color: var(--navy, #1F3864); font-variant-numeric: tabular-nums; }",
      ".u21-assets { font-size: .82rem; color: var(--muted, #5a6577); margin-bottom: 14px; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border, #d5dce8); background: var(--surface, #ffffff); }",
      ".u21-assets code { font-size: .82em; }",
      ".u21-shell { display: grid; gap: 16px; grid-template-columns: 280px 1fr; align-items: start; }",
      "@media (max-width: 920px) { .u21-shell { grid-template-columns: 1fr; } }",
      ".u21-list { background: var(--surface, #ffffff); border: 1px solid var(--border, #d5dce8); border-radius: 12px; padding: 8px; display: flex; flex-direction: column; gap: 3px; max-height: 620px; overflow-y: auto; }",
      ".u21-mbtn { text-align: left; padding: 9px 10px; border-radius: 8px; border: 1px solid transparent; background: transparent; color: var(--text, #1b2433); cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 8px; font: inherit; font-size: .84rem; font-weight: 500; line-height: 1.3; }",
      ".u21-mbtn:hover { background: var(--surface-2, #eef2f8); }",
      ".u21-mbtn.active { background: #1F3864; color: #ffffff; }",
      ".u21-mbtn .u21-num { font-family: var(--mono, monospace); font-size: .75rem; opacity: .75; margin-right: 6px; }",
      ".u21-mbtn .u21-pass { font-family: var(--mono, monospace); font-size: .72rem; font-weight: 700; color: var(--good, #1e7d4f); flex-shrink: 0; }",
      ".u21-mbtn.active .u21-pass { color: #86efac; }",
      ".u21-work { background: var(--surface, #ffffff); border: 1px solid var(--border, #d5dce8); border-radius: 12px; padding: 18px 20px; box-shadow: var(--shadow, none); }",
      ".u21-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 8px; }",
      ".u21-head h3 { margin: 0; font-size: 1.1rem; color: var(--navy, #1F3864); }",
      ".u21-tag { font-family: var(--mono, monospace); font-size: .78rem; color: var(--muted, #5a6577); }",
      ".u21-brief { margin: 0 0 6px; font-size: .92rem; }",
      ".u21-brief-ko { margin: 0 0 14px; font-size: .85rem; color: var(--muted, #5a6577); }",
      ".u21-split { display: grid; gap: 14px; grid-template-columns: 1fr 1fr; }",
      "@media (max-width: 780px) { .u21-split { grid-template-columns: 1fr; } }",
      ".u21-lbl { display: block; font-size: .78rem; font-weight: 600; color: var(--muted, #5a6577); margin-bottom: 5px; text-transform: uppercase; letter-spacing: .04em; }",
      ".u21-code { width: 100%; min-height: 290px; padding: 12px 14px; border-radius: 10px; border: 1px solid var(--border, #d5dce8); background: var(--code-bg, #0f1724); color: var(--code-text, #e6edf6); font-family: var(--mono, monospace); font-size: .84rem; line-height: 1.5; resize: vertical; tab-size: 2; }",
      ".u21-pbox { border: 1px solid var(--border, #d5dce8); border-radius: 10px; overflow: hidden; background: #ffffff; display: flex; flex-direction: column; min-height: 290px; }",
      ".u21-pbar { background: var(--surface-2, #eef2f8); color: var(--muted, #5a6577); font-family: var(--mono, monospace); font-size: .76rem; padding: 6px 12px; border-bottom: 1px solid var(--border, #d5dce8); }",
      ".u21-frame { width: 100%; flex: 1; min-height: 256px; border: 0; background: #ffffff; }",
      ".u21-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; }",
      ".u21-actions .u21-nav { margin-left: auto; display: flex; gap: 6px; }",
      ".u21-btn { font: inherit; font-size: .84rem; font-weight: 600; padding: 7px 14px; border-radius: 8px; border: 1px solid var(--border, #d5dce8); background: var(--surface, #ffffff); color: var(--text, #1b2433); cursor: pointer; white-space: nowrap; }",
      ".u21-btn:hover { background: var(--surface-2, #eef2f8); }",
      ".u21-btn.primary { background: var(--accent, #0e7c86); border-color: var(--accent, #0e7c86); color: #ffffff; }",
      ".u21-btn.primary:hover { filter: brightness(.95); }",
      ".u21-hint { margin-top: 10px; padding: 10px 14px; border-radius: 8px; background: var(--surface-2, #eef2f8); font-size: .85rem; }",
      ".u21-hint[hidden] { display: none; }",
      ".u21-checks { margin-top: 12px; padding: 12px 14px; border-radius: 8px; border: 1px solid var(--border, #d5dce8); background: var(--surface-2, #eef2f8); }",
      ".u21-checks-title { font-size: .82rem; font-weight: 700; color: var(--navy, #1F3864); margin-bottom: 6px; }",
      ".u21-check-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }",
      ".u21-check-list li { font-size: .84rem; display: flex; gap: 8px; align-items: baseline; }",
      ".u21-badge { font-family: var(--mono, monospace); font-size: .74rem; font-weight: 700; min-width: 52px; flex-shrink: 0; }",
      ".u21-badge.ok { color: var(--good, #1e7d4f); }",
      ".u21-badge.no { color: var(--bad, #b42318); }",
      ".u21-fb { margin-top: 10px; padding: 10px 14px; border-radius: 8px; font-size: .88rem; font-weight: 600; }",
      ".u21-fb[hidden] { display: none; }",
      ".u21-fb.ok { background: var(--good-soft, #e3f5ec); color: var(--good, #1e7d4f); border: 1px solid var(--good, #1e7d4f); }",
      ".u21-fb.err { background: var(--bad-soft, #fdecea); color: var(--bad, #b42318); border: 1px solid var(--bad, #b42318); }"
    ].join("\n");
    document.head.appendChild(st);
  }

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { return {}; }
  }
  function saveProgress(data) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function mount(host, opts) {
    opts = opts || {};
    injectStyles();
    var saved = loadProgress();
    var filter = "all";
    var activeId = MISSIONS[0].id;

    host.classList.add("u21-lab");
    host.innerHTML =
      '<div class="u21-top">' +
        '<div class="u21-filters" role="group" aria-label="Filter Unit 21 missions">' +
          '<button type="button" class="u21-fbtn active" data-cat="all">All Missions (14)</button>' +
          '<button type="button" class="u21-fbtn" data-cat="html">21.2 HTML (8)</button>' +
          '<button type="button" class="u21-fbtn" data-cat="css">21.3 CSS (5)</button>' +
          '<button type="button" class="u21-fbtn" data-cat="exam">Paper 3 Exam (1)</button>' +
        '</div>' +
        '<div class="u21-tally" aria-live="polite"></div>' +
      '</div>' +
      '<div class="u21-assets">' +
        '<strong>Built-in Offline Exam Assets (ready for relative paths):</strong> ' +
        '<code>banner.png</code> · <code>reef.jpg</code> · <code>turtle.jpg</code> · <code>logo.png</code> · <code>btn_next.png</code> · <code>bg_wave.png</code>' +
      '</div>' +
      '<div class="u21-shell">' +
        '<div class="u21-list" role="listbox" aria-label="Unit 21 coding missions"></div>' +
        '<div class="u21-work">' +
          '<div class="u21-head"><h3 class="u21-title"></h3><span class="u21-tag"></span></div>' +
          '<p class="u21-brief"></p>' +
          '<p class="u21-brief-ko ko"></p>' +
          '<div class="u21-split">' +
            '<div>' +
              '<label class="u21-lbl">Paper 3 HTML / CSS Editor (Tab indents)</label>' +
              '<textarea class="u21-code" spellcheck="false" aria-label="HTML and CSS code editor"></textarea>' +
            '</div>' +
            '<div class="u21-pbox">' +
              '<div class="u21-pbar">Live Browser Preview</div>' +
              '<iframe class="u21-frame" title="Live Unit 21 HTML and CSS preview" sandbox=""></iframe>' +
            '</div>' +
          '</div>' +
          '<div class="u21-actions">' +
            '<button type="button" class="u21-btn primary" data-act="check">Check Mark Scheme</button>' +
            '<button type="button" class="u21-btn" data-act="hint">Show Hint</button>' +
            '<button type="button" class="u21-btn" data-act="solution">Load Model Answer</button>' +
            '<button type="button" class="u21-btn" data-act="reset">Reset Starter</button>' +
            '<div class="u21-nav">' +
              '<button type="button" class="u21-btn" data-act="prev">Prev</button>' +
              '<button type="button" class="u21-btn" data-act="next">Next</button>' +
            '</div>' +
          '</div>' +
          '<div class="u21-hint" hidden></div>' +
          '<div class="u21-fb" hidden aria-live="polite"></div>' +
          '<div class="u21-checks">' +
            '<div class="u21-checks-title">Live Mark-Scheme Requirements</div>' +
            '<ul class="u21-check-list"></ul>' +
          '</div>' +
        '</div>' +
      '</div>';

    var listEl = host.querySelector(".u21-list");
    var tallyEl = host.querySelector(".u21-tally");
    var titleEl = host.querySelector(".u21-title");
    var tagEl = host.querySelector(".u21-tag");
    var briefEl = host.querySelector(".u21-brief");
    var briefKoEl = host.querySelector(".u21-brief-ko");
    var codeEl = host.querySelector(".u21-code");
    var frameEl = host.querySelector(".u21-frame");
    var hintEl = host.querySelector(".u21-hint");
    var fbEl = host.querySelector(".u21-fb");
    var checkListEl = host.querySelector(".u21-check-list");

    function visibleMissions() {
      return filter === "all" ? MISSIONS : MISSIONS.filter(function (m) { return m.cat === filter; });
    }
    function currentMission() {
      return MISSIONS.find(function (m) { return m.id === activeId; }) || MISSIONS[0];
    }
    function passedCount() {
      return MISSIONS.filter(function (m) { return !!saved[m.id]; }).length;
    }

    function notifyParent() {
      var n = passedCount();
      tallyEl.textContent = "Completed: " + n + " / " + MISSIONS.length + " missions";
      if (typeof opts.onChange === "function") opts.onChange(n, MISSIONS.length);
    }

    function renderChecks(m, code) {
      var passedAll = true;
      checkListEl.innerHTML = m.checks.map(function (ch) {
        var ok = false;
        try { ok = !!ch.test(code); } catch (e) { ok = false; }
        if (!ok) passedAll = false;
        return '<li><span class="u21-badge ' + (ok ? "ok" : "no") + '">' + (ok ? "[PASS]" : "[TODO]") + '</span><span>' + escHtml(ch.label) + '</span></li>';
      }).join("");
      return passedAll;
    }

    function updatePreview() {
      var m = currentMission();
      var raw = codeEl.value;
      var rendered = injectAssets(raw);
      var doc = /<html\b/i.test(rendered)
        ? rendered
        : '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:Segoe UI,Arial,sans-serif;padding:12px;margin:0;color:#1b2433;line-height:1.5}</style></head><body>' + rendered + '</body></html>';
      frameEl.srcdoc = doc;
      renderChecks(m, raw);
    }

    function renderList() {
      var items = visibleMissions();
      listEl.innerHTML = "";
      items.forEach(function (m) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "u21-mbtn" + (m.id === activeId ? " active" : "");
        btn.innerHTML =
          '<span><span class="u21-num">' + m.num + '</span>' + escHtml(m.title) + '</span>' +
          '<span class="u21-pass">' + (saved[m.id] ? "PASS" : "") + '</span>';
        btn.addEventListener("click", function () { select(m.id); });
        listEl.appendChild(btn);
      });
    }

    function select(id) {
      activeId = id;
      var m = currentMission();
      titleEl.textContent = m.num + ". " + m.title;
      tagEl.textContent = m.tag;
      briefEl.textContent = m.brief;
      briefKoEl.textContent = m.ko || "";
      codeEl.value = saved[m.id] || m.starter;
      hintEl.textContent = "Hint: " + m.hint;
      hintEl.hidden = true;
      fbEl.hidden = true;
      fbEl.textContent = "";
      renderList();
      updatePreview();
    }

    host.querySelectorAll(".u21-fbtn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filter = btn.getAttribute("data-cat");
        host.querySelectorAll(".u21-fbtn").forEach(function (b) { b.classList.toggle("active", b === btn); });
        var items = visibleMissions();
        if (!items.some(function (m) { return m.id === activeId; }) && items.length) {
          select(items[0].id);
        } else {
          renderList();
        }
      });
    });

    codeEl.addEventListener("input", updatePreview);
    codeEl.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        var s = codeEl.selectionStart;
        codeEl.setRangeText("  ", s, codeEl.selectionEnd, "end");
        updatePreview();
      }
    });

    host.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-act]");
      if (!btn) return;
      var act = btn.getAttribute("data-act");
      var m = currentMission();
      if (act === "check") {
        var ok = renderChecks(m, codeEl.value);
        fbEl.hidden = false;
        if (ok) {
          fbEl.className = "u21-fb ok";
          fbEl.textContent = "Pass — All mark-scheme checks met for Mission " + m.num + ".";
          saved[m.id] = codeEl.value;
          saveProgress(saved);
          renderList();
          notifyParent();
        } else {
          fbEl.className = "u21-fb err";
          fbEl.textContent = "Not quite yet — see each [TODO] item in the Live Mark-Scheme Requirements list below.";
        }
      } else if (act === "hint") {
        hintEl.hidden = !hintEl.hidden;
      } else if (act === "solution") {
        codeEl.value = m.solution;
        updatePreview();
        fbEl.hidden = false;
        fbEl.className = "u21-fb ok";
        fbEl.textContent = "Model answer loaded — study the syntax, then click Reset Starter to try typing it yourself.";
      } else if (act === "reset") {
        codeEl.value = m.starter;
        fbEl.hidden = true;
        updatePreview();
      } else if (act === "prev" || act === "next") {
        var items = visibleMissions();
        var i = items.findIndex(function (x) { return x.id === activeId; });
        var nextIdx = act === "next" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
        select(items[nextIdx].id);
      }
    });

    notifyParent();
    select(activeId);
  }

  window.Unit21Lab = {
    mount: mount,
    count: function () { return MISSIONS.length; },
    passedCount: function () {
      var saved = loadProgress();
      return MISSIONS.filter(function (m) { return !!saved[m.id]; }).length;
    }
  };
})();
