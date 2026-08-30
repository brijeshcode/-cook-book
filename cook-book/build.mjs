// Build the Cooking Science Handbook: markdown notes -> styled HTML pages.
// Run:  node build.mjs   (from the cook-book/ folder)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, '..', 'readme');  // markdown notes live in ../readme/
const OUT = HERE;                        // site is written into cook-book/
mkdirSync(join(OUT, 'pages'), { recursive: true });

marked.setOptions({ gfm: true, breaks: true });

// remote images downloaded into assets/img/ -> rewrite to local paths (offline)
let IMG_MAP = {};
try { IMG_MAP = JSON.parse(readFileSync(join(OUT, 'assets', 'img', 'manifest.json'), 'utf8')); }
catch { /* no images */ }
function localizeImages(html) {
  for (const [url, file] of Object.entries(IMG_MAP)) {
    html = html.split(url).join('../assets/img/' + file);
  }
  return html;
}

/* ---- course structure ---------------------------------------------------- */
const SECTIONS = [
  { id: 'intro', label: 'Introduction', accent: 'neutral', emoji: '',
    pages: [
      { src: '01-file.md', slug: 'approach', num: '01',
        title: 'Learn Cooking Like Physics',
        sub: 'A recipe-follower knows 500 dishes. A cook understands the few laws behind all of them.' },
      { src: '02-file.md', slug: 'philosophy', num: '02',
        title: 'The Cooking-Science Philosophy',
        sub: 'Not “I can make 100 dishes,” but “give me anything and I’ll know what to do.”' },
      { src: '03-file.md', slug: 'blueprint', num: '03',
        title: 'The Course Blueprint',
        sub: 'Volume 1 — the Science of Indian Cooking, laid out chapter by chapter.' },
    ] },
  { id: 'ch1', label: 'Chapter 1 · Heat', accent: 'heat', emoji: '🔥',
    pages: [
      { src: 'chapter-1-heat-part-1.md', slug: 'heat-1', num: '1.1',
        title: 'The Invisible Ingredient',
        sub: 'What heat is, how it travels, and why the food — not the clock — is in charge.' },
      { src: 'chapter-1-heat-part-2.md', slug: 'heat-2', num: '1.2',
        title: 'Reading Your Stove',
        sub: 'Preheating, pan thermal mass, and recognising heat without a thermometer.' },
    ] },
  { id: 'ch2', label: 'Chapter 2 · Water & Moisture', accent: 'water', emoji: '💧',
    pages: [
      { src: 'chapter-2-water-and-moisture-part-1.md', slug: 'water-1', num: '2.1',
        title: 'How Water Behaves',
        sub: 'Why wet cooking softens and dry cooking browns.' },
      { src: 'chapter-2-water-and-moisture-part-2.md', slug: 'water-2', num: '2.2',
        title: 'Hydration, Starch & Softening',
        sub: 'Soaking, gelatinisation, and why dal turns creamy.' },
      { src: 'chapter-2-water-and-moisture-part-3.md', slug: 'water-3', num: '2.3',
        title: 'Salt, Osmosis & Moisture Movement',
        sub: 'How salt pulls water, firms texture, and seasons from the inside.' },
      { src: 'chapter-2-water-and-moisture-part-4.md', slug: 'water-4', num: '2.4',
        title: 'Evaporation, Reduction & Concentration',
        sub: 'Turning thin liquid into deep, clinging gravy.' },
      { src: 'chapter-2-water-and-moisture-part-5.md', slug: 'water-5', num: '2.5',
        title: 'Moisture, Steam, Pressure & Texture',
        sub: 'Steam, the pressure cooker, and the texture they build.' },
    ] },
  { id: 'ch3', label: 'Chapter 3 · Oils & Fats', accent: 'oil', emoji: '🫒',
    pages: [
      { src: 'chapter-3-oil-and-fats-part-1.md', slug: 'oil-1', num: '3.1',
        title: 'What Oil Actually Does',
        sub: 'Heat carrier, flavour solvent, browning agent — long before it makes food “oily”.' },
      { src: 'chapter-3-oil-and-fats-part-2.md', slug: 'oil-2', num: '3.2',
        title: 'When Is Oil Ready?',
        sub: 'Reading oil temperature by sight, sound and smell.' },
      { src: 'chapter-3-oil-and-fats-part-3.md', slug: 'oil-3', num: '3.3',
        title: 'Why So Many Cooking Oils?',
        sub: 'Smoke points, flavour, and choosing the right fat for the job.' },
      { src: 'chapter-3-oil-and-fats-part-4.md', slug: 'oil-4', num: '3.4',
        title: 'Fat + Spices — Why Tadka Works',
        sub: 'How hot fat unlocks, dissolves and carries the aroma of spice.' },
      { src: 'chapter-3-oil-and-fats-part-5.md', slug: 'oil-5', num: '3.5',
        title: 'Oil + Water — Why They Don’t Mix',
        sub: 'Emulsions: why gravy “releases oil”, and how onion, nuts and cream turn it smooth.' },
      { src: 'chapter-3-oil-and-fats-part-6.md', slug: 'oil-6', num: '3.6',
        title: 'Fat, Heat & Browning',
        sub: 'How fat carries high heat into the crisping, roasting and browning of food.' },
      { src: 'chapter-3-oil-and-fats-part-7.md', slug: 'oil-7', num: '3.7',
        title: 'Ghee, Butter & Dairy Fats',
        sub: 'Milk fat, milk solids, and why ghee behaves so differently from oil.' },
      { src: 'chapter-3-oil-and-fats-part-8.md', slug: 'oil-8', num: '3.8',
        title: 'Choosing the Right Fat for the Job',
        sub: 'Matching oil to the dish — flavour, smoke point and technique.' },
    ] },
  { id: 'ch4', label: 'Chapter 4 · Vegetables', accent: 'veg', emoji: '🥕',
    pages: [
      { src: 'chapter-4-vegetables-part-1.md', slug: 'veg-1', num: '4.1',
        title: 'Why Vegetables Release Water',
        sub: 'The water hiding inside every vegetable, and where it goes when heated.' },
      { src: 'chapter-4-vegetables-part-2.md', slug: 'veg-2', num: '4.2',
        title: 'Why Vegetables Turn Soft',
        sub: 'Cell walls, pectin, and the heat that breaks them down.' },
      { src: 'chapter-4-vegetables-part-3.md', slug: 'veg-3', num: '4.3',
        title: 'Why Cut Size Changes Cooking',
        sub: 'Surface area — and why smaller pieces cook so much faster.' },
      { src: 'chapter-4-vegetables-part-4.md', slug: 'veg-4', num: '4.4',
        title: 'Why Some Vegetables Cook Faster',
        sub: 'Density, water and starch decide the speed.' },
      { src: 'chapter-4-vegetables-part-5.md', slug: 'veg-5', num: '4.5',
        title: 'Why Greens Lose Their Colour',
        sub: 'Chlorophyll, heat, and how to keep vegetables bright.' },
      { src: 'chapter-4-vegetables-part-6.md', slug: 'veg-6', num: '4.6',
        title: 'Onion — From Sharp to Sweet',
        sub: 'The dramatic transformation onions make under heat.' },
      { src: 'chapter-4-vegetables-part-7.md', slug: 'veg-7', num: '4.7',
        title: 'Potatoes vs Onions',
        sub: 'Why starchy potatoes behave nothing like watery onions.' },
      { src: 'chapter-4-vegetables-part-8.md', slug: 'veg-8', num: '4.8',
        title: 'How Tomatoes Break Down',
        sub: 'Why tomatoes melt into the base of Indian gravies.' },
      { src: 'chapter-4-vegetables-part-9.md', slug: 'veg-9', num: '4.9',
        title: 'Why Leafy Vegetables Cook Fast',
        sub: 'Thin, watery leaves and their quick collapse.' },
      { src: 'chapter-4-vegetables-part-10.md', slug: 'veg-10', num: '4.10',
        title: 'Mushy vs Firm',
        sub: 'Why some vegetables hold their shape and others fall apart.' },
      { src: 'chapter-4-vegetables-part-11.md', slug: 'veg-11', num: '4.11',
        title: 'Salt & Vegetables',
        sub: 'What salt does to vegetables — and exactly when to add it.' },
      { src: 'chapter-4-vegetables-part-12.md', slug: 'veg-12', num: '4.12',
        title: 'Why Some Vegetables Absorb Spice',
        sub: 'Texture, water, and how flavour actually gets inside.' },
      { src: 'chapter-4-vegetables-part-13.md', slug: 'veg-13', num: '4.13',
        title: 'Why Vegetables Burn',
        sub: 'How food with water inside can still scorch.' },
    ] },
  { id: 'ch5', label: 'Chapter 5 · Spices', accent: 'spice', emoji: '🌶️',
    pages: [
      { src: 'chapter-5-spices-part-1.md', slug: 'spice-1', num: '5.1',
        title: 'Spice Meets Hot Oil',
        sub: 'What actually happens the instant a spice hits hot oil.' },
      { src: 'chapter-5-spices-part-2.md', slug: 'spice-2', num: '5.2',
        title: 'Whole vs Powdered Spices',
        sub: 'Why the form of a spice changes when you should add it.' },
      { src: 'chapter-5-spices-part-3.md', slug: 'spice-3', num: '5.3',
        title: 'Spice Blooming',
        sub: 'How heat and oil unlock a spice’s aroma.' },
      { src: 'chapter-5-spices-part-4.md', slug: 'spice-4', num: '5.4',
        title: 'Why the Same Chilli Tastes Different',
        sub: 'Heat, colour and variety inside a single spice.' },
      { src: 'chapter-5-spices-part-5.md', slug: 'spice-5', num: '5.5',
        title: 'Different Spices, Different Treatment',
        sub: 'Why one rule can’t possibly cover every spice.' },
      { src: 'chapter-5-spices-part-6.md', slug: 'spice-6', num: '5.6',
        title: 'Why Spices Burn',
        sub: 'Controlling heat so spices release their flavour, not scorch.' },
      { src: 'chapter-5-spices-part-7.md', slug: 'spice-7', num: '5.7',
        title: 'Why Roasting Changes Spices',
        sub: 'The new aromas that appear when spices toast.' },
      { src: 'chapter-5-spices-part-8.md', slug: 'spice-8', num: '5.8',
        title: 'Why Garam Masala Goes in Last',
        sub: 'Protecting delicate aromas from the heat.' },
      { src: 'chapter-5-spices-part-9.md', slug: 'spice-9', num: '5.9',
        title: 'Why Fresh-Ground Smells Stronger',
        sub: 'What grinding releases — and why it fades so fast.' },
      { src: 'chapter-5-spices-part-10.md', slug: 'spice-10', num: '5.10',
        title: 'Spices in Oil vs Water',
        sub: 'Why the same spice tastes different in each.' },
      { src: 'chapter-5-spices-part-11.md', slug: 'spice-11', num: '5.11',
        title: 'Grinding — Flavour vs Freshness',
        sub: 'The trade-off every ground spice quietly makes.' },
      { src: 'chapter-5-spices-part-12.md', slug: 'spice-12', num: '5.12',
        title: 'Why You Add a Spice Twice',
        sub: 'Layering the same spice at different stages.' },
      { src: 'chapter-5-spices-part-13.md', slug: 'spice-13', num: '5.13',
        title: 'Why Hing Is Used in Pinches',
        sub: 'The tiny-dose spice with an outsized effect.' },
    ] },
];

/* flat ordered list for prev/next */
const FLAT = [];
for (const s of SECTIONS) for (const p of s.pages) FLAT.push({ ...p, section: s });

/* ---- helpers ------------------------------------------------------------- */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// remove the repetitive "Cooking Science Course / Chapter X / Part Y" banner
// and a leading conversational filler line, so each page gets one clean header.
// strip leading chat filler sentences ("Absolutely. Let's continue.") from the
// first content line, whether standalone or glued to the start of a paragraph.
const FILLER = /^\s*((Absolutely|Perfect|Great|Exactly|Sure|Okay|OK|Wonderful|Nice|Good|Alright)\b[^.!?]*[.!?]+|(Let[’']?s|Let us)\s+(continue|move|begin|start|dive|jump|go|proceed|get|pick|carry)\b[^.!?]*[.!?]+|We[’']?re\s+at\b[^.!?]*[.!?]+|(?:👍|👌|🙌|🎉|✅)\s*[^.!?]*[.!?]+)\s*/i;
function stripFiller(lines) {
  if (!lines.length || /^[#>*\-|`]/.test(lines[0].trim())) return; // skip headings/lists/quotes
  let first = lines[0], guard = 0;
  while (guard++ < 4) { const m = first.match(FILLER); if (!m) break; first = first.slice(m[0].length); }
  lines[0] = first;
  if (!lines[0].trim()) lines.shift();
}

function cleanMarkdown(md) {
  let lines = md.replace(/\r\n/g, '\n').split('\n');
  const dropBlank = () => { while (lines.length && !lines[0].trim()) lines.shift(); };
  dropBlank();
  stripFiller(lines);                         // filler before the banner (Ch.1 style)
  const isBanner = (l) =>
    /^#{1,4}\s/.test(l) &&
    /(Cooking Science Course|Chapter\s*\d|Part\s*\d|Lesson\s*\d)/i.test(l);
  let moved = true;
  while (moved) { moved = false; dropBlank();
    if (lines.length && isBanner(lines[0])) { lines.shift(); moved = true; } }
  dropBlank();
  // strip a leading descriptive subtitle heading ("## Why Onion Changes…") — but
  // keep real numbered section headings ("# 1. What is heat?").
  if (lines.length && /^##\s+(?!\d)/.test(lines[0])) lines.shift();
  dropBlank();
  if (lines.length && /^\*\*.+\*\*$/.test(lines[0].trim())) lines.shift();
  dropBlank();
  stripFiller(lines);                         // filler after the banner (Ch.3 style)
  return lines.join('\n').trim();
}

// sets the theme before first paint (no flash): stored choice, else system pref
const THEME_INIT = `<script>(function(){try{var t=localStorage.getItem('cshb-theme');` +
  `if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';` +
  `document.documentElement.setAttribute('data-theme',t);}catch(e){}})();</script>`;

const THEME_BTN = `<button class="theme-toggle" id="themeToggle" type="button" aria-label="Toggle dark mode">☾</button>`;

const THEME_JS = `var tb=document.getElementById('themeToggle');
  function ti(){var d=document.documentElement.getAttribute('data-theme')==='dark';
    if(tb){tb.textContent=d?'☀':'☾';tb.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');}}
  ti();
  if(tb)tb.addEventListener('click',function(){
    var d=document.documentElement.getAttribute('data-theme')==='dark',t=d?'light':'dark';
    document.documentElement.setAttribute('data-theme',t);
    try{localStorage.setItem('cshb-theme',t);}catch(e){} ti();});`;

const HEAD = (title, accent) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${THEME_INIT}
<link rel="stylesheet" href="../assets/style.css">
</head>
<body data-accent="${accent}">`;

const PROGRESS = `<div class="progress"><div class="progress__fill" id="pf"></div></div>`;

// One shared sidebar for every page (PHP-include style). Instead of baking the
// nav into each file, we emit it once as assets/nav.js and every page mounts it
// at runtime — edit the nav in one place and all pages update.
function writeNav() {
  const data = SECTIONS.map((s) => ({
    label: s.label, emoji: s.emoji,
    pages: s.pages.map((p) => ({ slug: p.slug, num: p.num, title: p.title })),
  }));
  const js = `/* Shared sidebar navigation — generated by build.mjs (single source of
   truth: the SECTIONS list). Every chapter page loads this one file, so editing
   the nav here (or in build.mjs) updates all pages at once. */
(function () {
  var SECTIONS = ${JSON.stringify(data)};
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function render() {
    var mount = document.getElementById('toc');
    if (!mount) return;
    var here = (location.pathname.split('/').pop() || '').toLowerCase();
    var h = '<a class="toc__home" href="../index.html">Cooking Science<span>Handbook</span></a>';
    SECTIONS.forEach(function (s) {
      h += '<nav class="toc__group"><div class="toc__label">' + (s.emoji ? esc(s.emoji) + ' ' : '') + esc(s.label) + '</div>';
      s.pages.forEach(function (p) {
        var cur = (p.slug + '.html').toLowerCase() === here ? ' aria-current="page"' : '';
        h += '<a class="toc__item" href="' + p.slug + '.html"' + cur + '><span class="n">' + esc(p.num) + '</span><span>' + esc(p.title) + '</span></a>';
      });
      h += '</nav>';
    });
    mount.innerHTML = h;
    mount.querySelectorAll('.toc__item').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
    });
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

/* ---- shared nav + chapter pages ----------------------------------------- */
writeNav();
FLAT.forEach((page, i) => {
  const raw = readFileSync(join(SRC, page.src), 'utf8');
  const body = localizeImages(marked.parse(cleanMarkdown(raw)));
  const prev = FLAT[i - 1], next = FLAT[i + 1];

  const pager = `<nav class="pager">
    ${prev ? `<a class="prev" href="${prev.slug}.html"><span class="dir">← Previous</span><span class="ttl">${esc(prev.title)}</span></a>`
           : `<a class="prev" href="../index.html"><span class="dir">← Back</span><span class="ttl">Contents</span></a>`}
    ${next ? `<a class="next" href="${next.slug}.html"><span class="dir">Next →</span><span class="ttl">${esc(next.title)}</span></a>`
           : `<a class="next spacer" href="#">.</a>`}
  </nav>`;

  const html = `${HEAD(page.title + ' · Cooking Science Handbook', page.section.accent)}
${PROGRESS}
${THEME_BTN}
<div class="topbar">
  <button class="topbar__burger" id="burger" aria-label="Open contents">☰</button>
  <div class="topbar__title"><span>${esc(page.section.label)}</span>${esc(page.title)}</div>
</div>
<div class="shell">
<aside class="toc" id="toc" aria-label="Chapter contents"></aside>
<main class="main">
  <article class="doc">
    <header class="page-head">
      <span class="num">${page.num}</span>
      <div class="eyebrow">${page.section.emoji ? page.section.emoji + ' ' : ''}${esc(page.section.label)}</div>
      <h1>${esc(page.title)}</h1>
      <p class="lede">${esc(page.sub)}</p>
    </header>
    <div class="prose">
${body}
    </div>
    ${pager}
  </article>
</main>
</div>
<div class="scrim" id="scrim"></div>
<script src="../assets/nav.js"></script>
${SCRIPT}
</body></html>`;

  writeFileSync(join(OUT, 'pages', page.slug + '.html'), html);
  console.log('  ✓ pages/' + page.slug + '.html');
});

/* ---- index / cover ------------------------------------------------------- */
const progressRows = [
  ['1', '🔥 Heat', 'The language of cooking', 'done', 'Completed'],
  ['2', '💧 Water & Moisture', 'How energy behaves in food', 'wip', 'In progress'],
  ['3', '🫒 Oils & Fats', 'Heat, flavour & browning', 'wip', 'In progress'],
  ['4', '🥕 Vegetables', 'Every one has a personality', 'done', 'Completed'],
  ['5', '🌶️ Spices', 'What each spice contributes', 'done', 'Completed'],
  ['6', '🔥 Browning', 'Maillard & caramelisation', 'todo', 'Not started'],
  ['7', '⚖️ Flavour Balancing', 'Diagnose & fix any dish', 'todo', 'Not started'],
  ['8', '🍽️ Texture', 'Crisp, creamy, chewy, juicy', 'todo', 'Not started'],
  ['9', '🫘 Proteins', 'Paneer, milk, yogurt, dal', 'todo', 'Not started'],
  ['10', '🌾 Starches', 'Rice, flour, potato, cornflour', 'todo', 'Not started'],
  ['11', '⏱️ Timing', 'The order of ingredients', 'todo', 'Not started'],
  ['12', '🧑‍🍳 Your Own Dishes', 'Cook without recipes', 'todo', 'Not started'],
];

const ledger = progressRows.map(([n, c, s, cls, lbl]) => `
    <div class="ledger__row">
      <span class="rn">${n}</span>
      <span class="rc">${c}<small>${s}</small></span>
      <span class="pill ${cls}">${lbl}</span>
    </div>`).join('');

const contents = SECTIONS.map((s) => {
  const cards = s.pages.map((p) => `
      <a class="card" href="pages/${p.slug}.html" style="--ca:var(--${s.accent === 'heat' ? 'hot' : s.accent === 'water' ? 'cool' : s.accent === 'oil' ? 'warm' : s.accent === 'veg' ? 'veg' : s.accent === 'spice' ? 'spice' : 'accent'})">
        <div class="card__ey">${p.num} · ${esc(s.label)}</div>
        <div class="card__t">${esc(p.title)}</div>
        <p class="card__s">${esc(p.sub)}</p>
      </a>`).join('');
  return `
    <div>
      <h3><span class="cx">${s.emoji}</span>${esc(s.label)}</h3>
      <div class="cards">${cards}</div>
    </div>`;
}).join('');

const indexHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Cooking Science Handbook</title>
${THEME_INIT}
<link rel="stylesheet" href="assets/style.css">
</head>
<body data-accent="heat">
<div class="progress"><div class="progress__fill" id="pf"></div></div>
${THEME_BTN}

<header class="cover">
  <div class="kicker">A Kitchen Lab Notebook · Indian Vegetarian Cooking</div>
  <h1>Understand <em>why</em><br>cooking works.</h1>
  <p class="sub">Not another pile of recipes. Learn the handful of <b>laws</b> — heat, water, fat, salt, aroma — that sit behind every dish, and you can walk into any kitchen and know what to do.</p>

  <div class="heatscale" aria-hidden="true">
    <div class="heatscale__bar"></div>
    <div class="heatscale__labels">
      <span>Raw</span><span>Soft</span><span>Golden</span><span>Brown</span><span>Burnt</span>
    </div>
    <p class="heatscale__note">One onion, one flame — every stage is just heat over time. That is the whole course in a single line.</p>
  </div>
</header>

<section class="band">
  <div class="band__head">The Course · Contents</div>
  <div class="chapter-cards">
    ${contents}
  </div>
</section>

<section class="band">
  <div class="band__head">Progress Ledger</div>
  <div class="ledger">${ledger}</div>
</section>

<section class="band">
  <div class="band__head">How Every Lesson Works</div>
  <div class="two">
    <ul class="framework">
      <li><strong>What is happening?</strong> — the science inside the food.</li>
      <li><strong>Why does it happen?</strong> — the cause, not the step.</li>
      <li><strong>How do I recognise it?</strong> — sight, sound, smell, touch, taste.</li>
    </ul>
    <ul class="framework">
      <li><strong>Common mistakes</strong> — and why they happen.</li>
      <li><strong>Kitchen experiment</strong> — a small test you run yourself.</li>
      <li><strong>Real dishes</strong> — where the principle shows up.</li>
    </ul>
  </div>
</section>

<section class="band">
  <div class="band__head">Recommended Resources</div>
  <div class="two resources">
    <div>
      <h4>Watch</h4>
      <ul>
        <li><b>Ranveer Brar</b><span>Indian cooking science</span></li>
        <li><b>Ethan Chlebowski</b><span>Cooking science</span></li>
        <li><b>Helen Rennie</b><span>Fundamentals</span></li>
        <li><b>America’s Test Kitchen</b><span>Technique</span></li>
        <li><b>Adam Ragusea</b><span>Food science</span></li>
      </ul>
    </div>
    <div>
      <h4>Read</h4>
      <ul>
        <li><b>Salt, Fat, Acid, Heat</b><span>Samin Nosrat</span></li>
        <li><b>On Food and Cooking</b><span>Harold McGee</span></li>
        <li><b>The Food Lab</b><span>J. Kenji López-Alt</span></li>
      </ul>
    </div>
  </div>
</section>

<footer class="footer">
  <span>The Cooking Science Handbook</span>
  <span>Goal — cook by understanding, not by memory.</span>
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

writeFileSync(join(OUT, 'index.html'), indexHtml);
console.log('  ✓ index.html');
console.log('Done — ' + FLAT.length + ' chapter pages + index.');
