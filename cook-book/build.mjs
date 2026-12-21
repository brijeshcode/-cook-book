// Build the Cooking Science Handbook: lesson modules in content/ -> styled HTML pages.
// English lessons live in content/, Hindi translations in content/hi/ (same filenames).
// Output: index.html + pages/<slug>.html (English), index.hi.html + pages/<slug>.hi.html (Hindi).
// Run:  node build.mjs   (from the cook-book/ folder)
import { writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = HERE;
mkdirSync(join(OUT, "pages"), { recursive: true });

/* ---- course structure: one module per chapter, sorted by filename ---------- */
const CONTENT = join(HERE, "content");
const FILES = readdirSync(CONTENT).filter((f) => f.endsWith(".mjs")).sort();
const load = async (p) => (await import(pathToFileURL(p))).default;

const LANGS = [
  { code: "en", suf: "" },
  { code: "hi", suf: ".hi" },
];
// a missing translation falls back to English, so the Hindi site always builds
for (const L of LANGS) {
  L.sections = [];
  for (const f of FILES) {
    const tr = join(CONTENT, L.code, f);
    L.sections.push(await load(L.code !== "en" && existsSync(tr) ? tr : join(CONTENT, f)));
  }
}

/* ---- UI strings -------------------------------------------------------------- */
const UI = {
  en: {
    site: "Cooking Science Handbook", prev: "← Previous", next: "Next →", back: "← Back",
    contents: "Contents", openToc: "Open contents", tocLabel: "Chapter contents",
    chapter: "Chapter", startHere: "Start here", lessons: "lessons", lessonsBtn: "Lessons",
    switchTo: "हिंदी", switchLabel: "हिंदी में पढ़ें",
    indexTitle: "The Cooking Science Handbook",
    kicker: "A Kitchen Lab Notebook · Indian Vegetarian Cooking",
    h1: "Understand <em>why</em><br>cooking works.",
    sub: "Not another pile of recipes. Learn the handful of <b>laws</b> — heat, water, fat, salt, aroma — that sit behind every dish, and you can walk into any kitchen and know what to do.",
    scale: ["Raw", "Soft", "Golden", "Brown", "Burnt"],
    scaleNote: "One onion, one flame — every stage is just heat over time. That is the whole course in a single line.",
    courseHead: "The Course · Contents", howHead: "How Every Lesson Works",
    how: [["Big idea", "the lesson in one sentence."], ["Picture", "a simple diagram of what happens."], ["What’s happening", "a few short bullets."], ["How to achieve it", "steps and food-by-food methods."],
          ["How to spot it &amp; Avoid", "signs and common mistakes."], ["Try it", "a small test you run yourself."], ["Remember", "one line to keep."]],
    resHead: "Recommended Resources", watch: "Watch", read: "Read",
    watchList: [["Ranveer Brar", "Indian cooking science"], ["Ethan Chlebowski", "Cooking science"], ["Helen Rennie", "Fundamentals"], ["America’s Test Kitchen", "Technique"], ["Adam Ragusea", "Food science"]],
    footGoal: "Goal — cook by understanding, not by memory.",
  },
  hi: {
    site: "कुकिंग साइंस हैंडबुक", prev: "← पिछला", next: "अगला →", back: "← वापस",
    contents: "विषय-सूची", openToc: "विषय-सूची खोलें", tocLabel: "अध्याय सूची",
    chapter: "अध्याय", startHere: "यहाँ से शुरू करें", lessons: "पाठ", lessonsBtn: "पाठ",
    switchTo: "EN", switchLabel: "Read in English",
    indexTitle: "कुकिंग साइंस हैंडबुक",
    kicker: "रसोई की प्रयोगशाला · भारतीय शाकाहारी खाना",
    h1: "समझिए खाना <em>क्यों</em><br>ऐसे बनता है।",
    sub: "यह रेसिपी का ढेर नहीं है। कुछ गिने-चुने <b>नियम</b> सीखिए — आँच, पानी, तेल, नमक, खुशबू — जो हर व्यंजन के पीछे हैं, फिर आप किसी भी रसोई में जाकर जान जाएँगे कि क्या करना है।",
    scale: ["कच्चा", "नरम", "सुनहरा", "भूरा", "जला"],
    scaleNote: "एक प्याज़, एक आँच — हर अवस्था बस समय के साथ गर्मी है। पूरा कोर्स एक लाइन में।",
    courseHead: "कोर्स · विषय-सूची", howHead: "हर पाठ कैसे बना है",
    how: [["मुख्य बात", "पूरा पाठ एक वाक्य में।"], ["चित्र", "क्या होता है, उसका सरल चित्र।"], ["क्या हो रहा है", "कुछ छोटे बिंदु।"], ["कैसे करें", "क़दम और हर खाने का तरीका।"],
          ["कैसे पहचानें और क्या न करें", "संकेत और आम गलतियाँ।"], ["करके देखें", "खुद करने वाला छोटा प्रयोग।"], ["याद रखें", "एक लाइन जो याद रखनी है।"]],
    resHead: "सुझाए गए संसाधन", watch: "देखें", read: "पढ़ें",
    watchList: [["Ranveer Brar", "भारतीय खाने का विज्ञान"], ["Ethan Chlebowski", "कुकिंग साइंस"], ["Helen Rennie", "बुनियादी बातें"], ["America’s Test Kitchen", "तकनीक"], ["Adam Ragusea", "फ़ूड साइंस"]],
    footGoal: "लक्ष्य — याद करके नहीं, समझकर पकाना।",
  },
};

/* ---- helpers ------------------------------------------------------------- */
const H2_ICON = { "What's happening": "🔬", "How to spot it": "👀", "Avoid": "⚠️", "How to achieve it": "🛠️", "कैसे करें": "🛠️", "What to remember": "📌",
  "क्या हो रहा है": "🔬", "कैसे पहचानें": "👀", "क्या न करें": "⚠️", "याद रखने की बातें": "📌" };
const iconize = (b) => b.replace(/<h2>([^<]*)<\/h2>/g, (m, t) => `<h2><span class="ico" aria-hidden="true">${H2_ICON[t] || "✦"}</span>${t}</h2>`);
const HOW_ICON = ["💡", "🖼️", "🔬", "🛠️", "👀", "🧪", "📌"];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// sets the theme before first paint (no flash): stored choice, else system pref
const THEME_INIT = `<script>(function(){try{var t=localStorage.getItem('cshb-theme');` +
  `if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';` +
  `document.documentElement.setAttribute('data-theme',t);}catch(e){}})();</script>`;

const THEME_BTN = `<button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle dark mode">☾</button>`;
const LANG_BTN = (T, href) => `<a class="lang-toggle" href="${href}" aria-label="${T.switchLabel}">${T.switchTo}</a>`;

const THEME_JS = `var tb=document.getElementById('themeToggle');
  function ti(){var d=document.documentElement.getAttribute('data-theme')==='dark';
    if(tb){tb.textContent=d?'☀':'☾';tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');}}
  ti();
  if(tb)tb.addEventListener('click',function(){
    var d=document.documentElement.getAttribute('data-theme')==='dark',t=d?'light':'dark';
    try{localStorage.setItem('cshb-theme',t);}catch(e){}
    var set=function(){document.documentElement.setAttribute('data-theme',t);ti();};
    if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return set();
    var r=tb.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,
      R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    document.startViewTransition(set).ready.then(function(){
      document.documentElement.animate({clipPath:['circle(0 at '+x+'px '+y+'px)','circle('+R+'px at '+x+'px '+y+'px)']},
        {duration:600,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'});});});`;

const HEAD = (lang, title, accent, css) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${THEME_INIT}
<link rel="icon" type="image/svg+xml" href="${css.replace(/style.css$/, 'favicon.svg')}">
<link rel="stylesheet" href="${css}">
<link rel="stylesheet" href="${css.replace(/style.css$/, 'features.css')}">
<link rel="manifest" href="${css.replace(/style.css$/, '../manifest.webmanifest')}">
<link rel="apple-touch-icon" href="${css.replace(/style.css$/, 'icon-180.png')}">
<meta name="theme-color" content="#B4603A">
<script defer src="${css.replace(/style.css$/, 'features.js')}"></script>
</head>
<body data-accent="${accent}">`;

const PROGRESS = `<div class="progress"><div class="progress__fill" id="pf"></div></div>`;

// One shared sidebar for every page (PHP-include style). Instead of baking the
// nav into each file, we emit it once as assets/nav.js and every page mounts it
// at runtime — edit the nav in one place and all pages update.
// Chapters are collapsible; the one holding the current page opens, is marked
// current, and its lesson is scrolled into view.
function writeNav() {
  const data = {};
  for (const L of LANGS) data[L.code] = {
    suf: L.suf, home: UI[L.code].site,
    sections: L.sections.map((s) => ({
      label: s.label, emoji: s.emoji,
      pages: s.pages.map((p) => ({ slug: p.slug, num: p.num, title: p.title })),
    })),
  };
  const js = `/* Shared sidebar navigation — generated by build.mjs from content/. */
(function () {
  var NAV = ${JSON.stringify(data)};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function render() {
    var mount = document.getElementById('toc');
    if (!mount) return;
    var L = NAV[document.documentElement.lang] || NAV.en;
    var here = (location.pathname.split('/').pop() || '').toLowerCase();
    var rd = []; try { if (localStorage.getItem('cshb-read-off') !== '1') rd = JSON.parse(localStorage.getItem('cshb-read')) || []; } catch (e) {}
    var h = '<div class="srch"><input type="search" placeholder="' + (document.documentElement.lang === 'hi' ? 'खोजें…' : 'Search lessons…') + '"><div class="srch__res"></div></div><a class="toc__home" href="../index' + L.suf + '.html">' + esc(L.home) + '</a>';
    L.sections.forEach(function (s) {
      var items = '', open = false;
      s.pages.forEach(function (p) {
        var href = p.slug + L.suf + '.html', cur = href.toLowerCase() === here;
        if (cur) open = true;
        items += '<a class="toc__item" href="' + href + '"' + (cur ? ' aria-current="page"' : '') + '><span class="n">' + esc(p.num) + '</span><span>' + esc(p.title) + '</span>' + (rd.indexOf(p.slug) > -1 ? '<span class="ck">✓</span>' : '') + '</a>';
      });
      h += '<details class="toc__group' + (open ? ' is-current' : '') + '"' + (open ? ' open' : '') + '><summary class="toc__label">' + (s.emoji ? esc(s.emoji) + ' ' : '') + esc(s.label) + '</summary>' + items + '</details>';
    });
    mount.innerHTML = h;
    mount.querySelectorAll('.toc__item').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    });
    var cur = mount.querySelector('[aria-current="page"]');
    if (cur) mount.scrollTop = cur.offsetTop - mount.clientHeight / 3;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
`;
  writeFileSync(join(OUT, 'assets', 'nav.js'), js);
  console.log('  ✓ assets/nav.js  (shared nav)');
}

const SCRIPT = `<script>
(function(){
  var pf=document.getElementById('pf');
  function onScroll(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    var pct=max>0?(h.scrollTop||document.body.scrollTop)/max*100:0;
    if(pf) pf.style.width=pct.toFixed(2)+'%';
  }
  document.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var b=document.getElementById('burger'), sc=document.getElementById('scrim');
  function close(){document.body.classList.remove('nav-open');}
  if(b) b.addEventListener('click',function(){document.body.classList.toggle('nav-open');});
  if(sc) sc.addEventListener('click',close);
  ${THEME_JS}
})();
</script>`;

/* ---- chapter pages ------------------------------------------------------- */
function writePages(L, other) {
  const T = UI[L.code];
  const FLAT = [];
  for (const s of L.sections) for (const p of s.pages) FLAT.push({ ...p, section: s });

  FLAT.forEach((page, i) => {
    const prev = FLAT[i - 1], next = FLAT[i + 1];
    const href = (p) => p.slug + L.suf + '.html';

    const pager = `<nav class="pager">
    ${prev ? `<a class="prev" href="${href(prev)}"><span class="dir">${T.prev}</span><span class="ttl">${esc(prev.title)}</span></a>`
           : `<a class="prev" href="../index${L.suf}.html"><span class="dir">${T.back}</span><span class="ttl">${T.contents}</span></a>`}
    ${next ? `<a class="next" href="${href(next)}"><span class="dir">${T.next}</span><span class="ttl">${esc(next.title)}</span></a>`
           : `<a class="next spacer" href="#">.</a>`}
  </nav>`;

    const html = `${HEAD(L.code, page.title + ' · ' + T.site, page.section.accent, '../assets/style.css')}
${PROGRESS}
${THEME_BTN}
${LANG_BTN(T, page.slug + other.suf + '.html')}
<div class="topbar">
  <button class="topbar__burger" id="burger" aria-label="${T.openToc}">☰</button>
  <div class="topbar__title"><span>${esc(page.section.label)}</span>${esc(page.title)}</div>
</div>
<div class="shell">
<aside class="toc" id="toc" aria-label="${T.tocLabel}"></aside>
<main class="main">
  <article class="doc">
    <header class="page-head">
      <span class="num">${page.num}</span>
      <div class="eyebrow">${page.section.emoji ? page.section.emoji + ' ' : ''}${esc(page.section.label)}</div>
      <h1>${esc(page.title)}</h1>
      <p class="lede">${esc(page.sub)}</p>
    </header>
    <div class="prose">
${iconize(page.body)}
    </div>
    ${pager}
  </article>
</main>
</div>
<div class="scrim" id="scrim"></div>
<script src="../assets/nav.js"></script>
${SCRIPT}
</body></html>`;

    writeFileSync(join(OUT, 'pages', href(page)), html);
  });
  return FLAT.length;
}

/* ---- index / cover ------------------------------------------------------- */
const figOf = (s) => {
  const p = s.pages.find((p) => p.slug === s.cover) || s.pages[0];
  return (p.body.match(/<svg[\s\S]*?<\/svg>/) || [""])[0];
};

function writeIndex(L, other) {
  const T = UI[L.code];
  const href = (p) => `pages/${p.slug}${L.suf}.html`;
  const contents = L.sections.map((s) => {
    const list = s.pages.map((p) => `<li><a href="${href(p)}"><span class="n">${p.num}</span>${esc(p.title)}</a></li>`).join("");
    return `
    <article class="chap" data-accent="${s.accent}">
      <a class="chap__fig" href="${href(s.pages[0])}" aria-hidden="true" tabindex="-1">${figOf(s)}</a>
      <div class="chap__ey">${s.n ? T.chapter + " " + s.n : T.startHere} · ${s.pages.length} ${T.lessons}</div>
      <h3 class="chap__t"><a href="${href(s.pages[0])}">${s.emoji ? s.emoji + " " : ""}${esc(s.name || s.label)}</a></h3>
      ${s.blurb ? `<p class="chap__s">${esc(s.blurb)}</p>` : ""}
      <details><summary>${T.lessonsBtn}</summary><ol>${list}</ol></details>
    </article>`;
  }).join("");
  const how = (a, o = 0) => a.map(([k, v], i) => `<li>${HOW_ICON[i + o]} <strong>${k}</strong> — ${v}</li>`).join("\n      ");

  const indexHtml = `${HEAD(L.code, T.indexTitle, 'heat', 'assets/style.css')}
<div class="progress"><div class="progress__fill" id="pf"></div></div>
${THEME_BTN}
${LANG_BTN(T, 'index' + other.suf + '.html')}

<header class="cover">
  <div class="kicker">${T.kicker}</div>
  <h1>${T.h1}</h1>
  <p class="sub">${T.sub}</p>

  <div class="heatscale" aria-hidden="true">
    <div class="heatscale__bar"></div>
    <div class="heatscale__labels">
      ${T.scale.map((x) => `<span>${x}</span>`).join("")}
    </div>
    <p class="heatscale__note">${T.scaleNote}</p>
  </div>
</header>

<section class="band">
  <div class="band__head">${T.courseHead}</div>
  <div class="chaps">
    ${contents}
  </div>
</section>

<section class="band">
  <div class="band__head">${T.howHead}</div>
  <div class="two">
    <ul class="framework">
      ${how(T.how.slice(0, 4))}
    </ul>
    <ul class="framework">
      ${how(T.how.slice(4), 4)}
    </ul>
  </div>
</section>

<section class="band">
  <div class="band__head">${T.resHead}</div>
  <div class="two resources">
    <div>
      <h4>${T.watch}</h4>
      <ul>
        ${T.watchList.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join("\n        ")}
      </ul>
    </div>
    <div>
      <h4>${T.read}</h4>
      <ul>
        <li><b>Salt, Fat, Acid, Heat</b><span>Samin Nosrat</span></li>
        <li><b>On Food and Cooking</b><span>Harold McGee</span></li>
        <li><b>The Food Lab</b><span>J. Kenji López-Alt</span></li>
      </ul>
    </div>
  </div>
</section>

<footer class="footer">
  <span>${T.site}</span>
  <span>${T.footGoal}</span>
</footer>

<script>
(function(){
  var pf=document.getElementById('pf');
  function onScroll(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    var pct=max>0?(h.scrollTop)/max*100:0; if(pf) pf.style.width=pct.toFixed(2)+'%';}
  document.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  ${THEME_JS}
})();
</script>
</body></html>`;

  writeFileSync(join(OUT, `index${L.suf}.html`), indexHtml);
}

function writeSearch(L) {
  const strip = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const data = [];
  for (const s of L.sections) for (const p of s.pages) data.push({ t: p.title, c: s.label, s: p.slug, x: strip(p.sub + " " + p.body) });
  writeFileSync(join(OUT, "assets", `search-${L.code}.json`), JSON.stringify(data));
}

/* ---- build ----------------------------------------------------------------- */
writeNav();
for (const L of LANGS) {
  const other = LANGS.find((x) => x !== L);
  writeSearch(L);
  const n = writePages(L, other);
  writeIndex(L, other);
  console.log(`  ✓ ${L.code}: ${n} pages + index${L.suf}.html`);
}
console.log('Done.');
