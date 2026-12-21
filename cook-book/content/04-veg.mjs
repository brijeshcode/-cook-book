import { gallery } from '../lib/cutart.mjs';
const HOW = {"veg-1":[["Wash vegetables first, then pat or spin them dry before cutting.","Salt late: add salt near the end for a dry sabzi; salt early only if you want water for a gravy.","Heat the pan until a drop of water sizzles at once, then add oil.","Cook in a single layer on medium-high heat, leaving gaps between pieces.","Let steam escape: keep the lid off until the water has gone, usually 4–6 minutes."],[["Aloo gobi","pat florets dry, cook in a wide kadhai without a lid; 12–15 min for light browning"],["Bhindi","wash, dry on a cloth 15 min, then cut; salt at the end"],["Cabbage sabzi","cook uncovered 6–8 min so its water evaporates, then add salt"],["Lauki sabzi","it releases its own water; add none, lid on 5 min then off"]]],"veg-2":[["Cut pieces to one even size so they soften together.","Choose the softness first: firm for stir-fry, very soft for mash or dal sabzi.","Start on medium heat; cover with a lid to steam if you want faster softening.","Test with a fork from the 8-minute mark and keep testing every 2 minutes.","Switch off when a fork slides in with light resistance; carry-over heat softens it a little more."],[["Dry aloo jeera","2 cm cubes, medium heat, lid on 8–10 min, then uncovered 3–4 min"],["Aloo for mash","big chunks, boil in salted water 15–20 min until a fork goes in with no resistance"],["Carrot-beans sabzi","1 cm pieces, 8–10 min with lid; stop while slightly firm"],["Pumpkin (kaddu)","2 cm cubes, 10–12 min with a splash of water until soft but still holding shape"]]],"veg-3":[["Decide how the vegetable should finish: firm, soft or mashed.","Cut slow vegetables small and fast ones larger.","Keep every piece in the pan about the same size, within a few millimetres.","Match the cut to the method: small for quick fry, big chunks for slow gravy.","Check one piece first; if the small ones finish early, remove them or add them later."],[["Aloo fry","1 cm cubes, 10–12 min"],["Dum aloo","whole baby potatoes or 3–4 cm chunks, 20–25 min"],["Carrot","2 mm thin rounds for a 5 min stir-fry; 2 cm chunks for 15 min in pulao"],["Peas","keep whole; they cook in 3–5 min"]]],"veg-4":[["List the vegetables from slowest to fastest: potato, carrot, cauliflower, beans, peas, leafy greens.","Cut the slow ones smaller and the fast ones bigger.","Add slow ones first and the fast ones later, in stages.","Cover during the slow stage, uncover for the fast stage.","Test the slowest piece at the end, not the fastest."],[["Mixed veg sabzi","potato and carrot first for 6 min, then cauliflower and beans for 5 min, peas for the last 3 min"],["Veg pulao","potato 1.5 cm and carrot 1 cm cubes go in with the rice; peas in the last 5 min"],["Sambar","carrot, drumstick and potato first (10–12 min); tomato and leafy greens last (3–4 min)"],["Aloo palak","potato 10 min first, spinach for the last 2–3 min"]]],"veg-5":[["Boil water with 1 tsp salt in a wide pot, about 1 litre per 250 g greens.","Cook greens uncovered so natural acids can escape; do not cover.","Blanch for 1–2 minutes only, until the colour turns bright green.","Plunge into cold or ice water at once to stop the cooking.","Add lemon, tomato or tamarind only at the very end, just before serving."],[["Palak","blanch 1 min, chill, blend; keeps palak paneer green"],["Green beans","boil 3–4 min uncovered, drain, then stir-fry 2 min"],["Peas","boil 2 min, cold water, add to pulao at the end"],["Dhaniya chutney","add lemon just before serving, not while it sits for hours"]]],"veg-6":[["Slice onions to even thickness; thin slices cook faster.","Start in hot oil with a pinch of salt; salt draws out water.","Cook on medium heat, stirring every 1–2 minutes; add a splash of water if sticking.","Stop at the stage you need: translucent (3–4 min), golden (8–10 min), brown (15–20 min).","Taste: sharp means raw, sweet means well cooked."],[["Jeera rice / tadka","translucent onion, 3–4 min"],["Paneer butter masala","golden onion, 8–10 min"],["Chole, rajma","deep brown onion, 15–20 min on medium-low"],["Birista (garnish)","slice thin, deep-fry at 160–170°C until golden, 8–10 min, drain on paper"]]],"veg-7":[["Choose the potato by the dish: waxy for holding shape, starchy for mash.","Start potatoes in cold salted water so they cook evenly; do not drop them into boiling water.","Simmer, not a hard boil; test with a fork at 15 minutes.","Drain, then let them steam-dry 2 minutes in the pot.","Mash hot with a masher, not a blender; add warm milk or ghee."],[["Dum aloo / aloo jeera","small waxy potatoes, boil in skin 12–15 min, then peel and fry"],["Aloo tikki / paratha filling","boil big chunks 20 min, drain, steam-dry, mash while hot"],["Fries","cut, soak 20 min in cold water, pat completely dry, then fry"],["Onion","fry it first for base flavour; add potato after, not together"]]],"veg-8":[["Use ripe red tomatoes; chop to 1–2 cm pieces or puree them.","Add them after the onion and spices have bloomed.","Cook on medium heat 8–10 minutes, pressing with the spoon, until oil separates at the edges.","If the tomato is sour, add a pinch of sugar; if too dry, add a splash of water.","Add salt once tomatoes soften; it helps release juice."],[["Dal tadka","chopped tomato, 3–4 min until soft, just lightly mashed"],["Sabzi masala","finely chopped tomato, 6–8 min until a thick paste"],["Butter masala gravy","tomato puree, 12–15 min on medium-low until oil rises"],["Rasam","tomato boiled soft 5 min, then added to the tamarind water"]]],"veg-9":[["Wash greens in 2–3 changes of water to remove grit.","Chop and drain them well; do not leave them soaking.","Heat oil and make the tadka first (garlic, cumin, dry chilli).","Add greens and stir on high heat for only 2–4 minutes.","Add salt at the end, because salt draws out water and the greens go limp."],[["Palak sabzi","chopped spinach, 3–4 min with garlic tadka"],["Methi aloo","potato cooked 8 min first, then methi leaves 3–4 min"],["Sarson ka saag","long cooking (30–40 min) to soften tough leaves, then mash"],["Cabbage thoran","cook 5–6 min uncovered with mustard seeds and coconut"]]],"veg-10":[["Decide: firm bite (stir-fry) or mushy (mash, soup).","For firm: cut larger, cook uncovered, stir little, stop early.","For mushy: cut small, cover, add a splash of water, cook longer.","Add acid late for firm texture; acid keeps vegetables from softening.","Rest 2 minutes after switching off so carry-over heat finishes the job."],[["Aloo matar","firm: potato 2 cm cubes, 10 min, stop when a fork slides in"],["Pav bhaji","mushy: boil potato, cauliflower, peas 15 min, mash with butter"],["Tomato or veg soup","simmer 20 min, then blend smooth"],["Beans poriyal","cook 5–6 min uncovered until firm and bright"]]],"veg-11":[["Choose when salt does the job: early to draw water, late to keep crisp.","Start with 1/4 tsp salt per 250 g vegetables, then adjust at the end.","For crunchy salad, salt just before serving.","To pull out bitter juices, salt 10 minutes before cooking and pat dry.","If you oversalt, add potato chunks or a spoon of yoghurt; do not add water to a dry sabzi."],[["Brinjal for fry","salt slices, rest 10 min, pat dry, then cook; absorbs less oil"],["Cabbage or cucumber","salt, rest 10 min, squeeze out water before paratha or raita"],["Bhindi, tindora","salt at the end, uncovered"],["Cucumber salad","salt and lemon only at the table"]]],"veg-12":[["Cut vegetables with more surface (florets, small cubes) so spice sticks.","Bloom the spices in hot oil first for 30 seconds.","Add the vegetable while the pan is hot; stir to coat.","Cover with a lid for 5 minutes so steam carries flavour inside, then uncover to dry.","Finish with a pinch of garam masala or amchur after switching off."],[["Gobi","florets 3 cm, spices 30 sec in oil, then cook 10 min"],["Baingan bharta","roast whole, mash, then cook with onion-tomato masala 10 min"],["Potato","cut 1.5 cm, add turmeric and chilli powder before any water goes in"],["Whole spices","cumin 15 sec, mustard until it pops, in hot oil first"]]],"veg-13":[["Use a heavy-bottomed pan or kadhai so heat spreads evenly.","Keep heat at medium after the first 1–2 minutes.","Stir every 1–2 minutes, scraping the bottom.","Add 2 tbsp water as soon as it sticks, then keep scraping.","Add powdered spices after the vegetable has begun to soften, so they do not scorch."],[["Aloo sabzi","medium heat, stir every 2 min, 2 tbsp water at the first sticking"],["Bhindi fry","wide pan, medium-high, stir gently; if it sticks, lower the heat"],["Onion masala","medium-low, stir every minute, splash of water if browning too fast"],["Dry gobi","lid on for 5 min, then lid off, stir every minute"]]]};
const how = (slug) => HOW[slug] ? `<h2>How to achieve it</h2>
<ol class="how">${HOW[slug][0].map(x => `<li>${x}</li>`).join('')}</ol>
<ul class="how-ex">${HOW[slug][1].map(([a, b]) => `<li><strong>${a}</strong> — ${b}</li>`).join('')}</ul>` : '';
export default {
  id: 'ch4', n: '4', name: 'Vegetables', emoji: '🥕', blurb: 'Every one has a personality',
  label: 'Chapter 4 · Vegetables', accent: 'veg',
  cover: 'veg-6',
  pages: [
    { slug: 'veg-1', num: '4.1', title: 'Why Vegetables Release Water',
      sub: 'Cut or heated cells let their water escape.',
      body: `<p class="key">Vegetables are mostly water stored inside tiny cells. Cutting and heating break the cells, so the water comes out.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Wet pan steams and stays cool; dry pan browns">
<rect x="40" y="150" width="230" height="14" fill="var(--ink-soft)"/><circle cx="110" cy="130" r="18" fill="var(--cool)"/><circle cx="160" cy="130" r="18" fill="var(--cool)"/><circle cx="210" cy="130" r="18" fill="var(--cool)"/>
<path d="M110 105 q-8 -15 0 -30 M160 105 q-8 -15 0 -30 M210 105 q-8 -15 0 -30" stroke="var(--cool)" stroke-width="3" fill="none"/>
<text x="155" y="190" text-anchor="middle" font-size="14" fill="var(--ink)">Wet: steam, no browning</text>
<rect x="330" y="150" width="230" height="14" fill="var(--ink-soft)"/><circle cx="400" cy="130" r="18" fill="var(--hot)"/><circle cx="450" cy="130" r="18" fill="var(--hot)"/><circle cx="500" cy="130" r="18" fill="var(--hot)"/>
<text x="445" y="190" text-anchor="middle" font-size="14" fill="var(--ink)">Dry: surface browns</text></svg><figcaption>Surface water must leave before browning starts.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Cells hold water. Cutting and heat break them open.</li><li>Water turns to steam and escapes.</li><li>While water is evaporating, the surface stays cooler.</li><li>As it dries, the surface gets hotter and browns.</li></ul>
${how('veg-1')}
<h2>How to spot it</h2>
<ul><li>Liquid and steam in the pan; soft sizzle.</li><li>Later: less steam, sharper frying sound, drier pieces.</li></ul>
<h2>Avoid</h2>
<ul><li>Dropping wet washed potatoes into hot oil. Pat them dry first.</li><li>Crowding the pan: trapped steam stops browning. Cook in batches.</li></ul>
<div class="try"><strong>Try it</strong><p>Make aloo sabzi in two batches: one with wet potatoes, one patted dry. Compare steam, browning and crispness.</p></div>
<p class="remember">Water in, steam out, then browning. Surface moisture matters most.</p>` },

    { slug: 'veg-2', num: '4.2', title: 'Why Vegetables Turn Soft',
      sub: 'Heat weakens what holds the cells together.',
      body: `<p class="key">Cooking weakens the structure that holds plant cells together, so firm vegetables become tender, then mushy.</p>
<figure class="fig"><svg viewBox="0 0 600 160" role="img" aria-label="Texture timeline from raw to mushy">
<rect x="40" y="60" width="130" height="30" fill="var(--veg)"/><rect x="170" y="60" width="130" height="30" fill="var(--warm)"/><rect x="300" y="60" width="130" height="30" fill="var(--hot)"/><rect x="430" y="60" width="130" height="30" fill="var(--char)"/>
<text x="105" y="115" text-anchor="middle" font-size="14" fill="var(--ink)">Raw</text><text x="235" y="115" text-anchor="middle" font-size="14" fill="var(--ink)">Tender</text><text x="365" y="115" text-anchor="middle" font-size="14" fill="var(--ink)">Very soft</text><text x="495" y="115" text-anchor="middle" font-size="14" fill="var(--ink)">Mushy</text>
<text x="300" y="40" text-anchor="middle" font-size="14" fill="var(--ink-soft)">more time and heat</text></svg><figcaption>Cooking is a slope, not an on/off switch.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>A raw vegetable is millions of firm cells packed together.</li><li>Heat softens the material gluing them and loosens their firmness.</li><li>Boiling keeps moisture high: soft all through.</li><li>Roasting dries the outside: browned outside, soft inside.</li></ul>
${how('veg-2')}
<h2>How to spot it</h2>
<ul><li>Press or pierce with a fork. Hard resistance means more time.</li><li>Falls apart at a touch: fine for mash, too far for dry sabzi.</li></ul>
<h2>Avoid</h2>
<ul><li>Cooking by the clock only. Test by texture.</li><li>Aiming for one softness. Stir-fry wants firm; dal sabzi wants very soft.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook one potato piece until just tender and another much longer. Compare firmness and shape.</p></div>
<p class="remember">The right texture depends on the dish. Use the fork, not the clock.</p>` },

    { slug: 'veg-3', num: '4.3', title: 'Why Cut Size Changes Cooking',
      sub: 'Smaller pieces cook faster.',
      body: `<p class="key">Heat enters from outside, so small pieces reach their centre sooner. Cutting is a cooking tool.</p>
${gallery("Large, medium and small cuts with cooking time", "Smaller pieces: shorter way to the centre, faster cooking.", [["dlarge","Large 3 cm","20–25 min"],["dmed","Medium 2 cm","12–15 min"],["dsmall","Small 1 cm","8–10 min"],["mince","Minced","2–3 min"]])}
<h2>What's happening</h2>
<ul><li>Small pieces: centre is close to the surface, so they cook fast.</li><li>Small pieces also have more surface for oil, spice and heat.</li><li>So they lose water, brown and soak up flavour faster, and overcook faster.</li></ul>
${how('veg-3')}
<h2>How to spot it</h2>
<ul><li>Big potato chunks: brown outside, hard inside.</li></ul>
<h2>Avoid</h2>
<ul><li>Asking "same size for all?" Ask "how should each finish?" Cut slow vegetables (potato, carrot) smaller; keep peas whole.</li></ul>
<div class="try"><strong>Try it</strong><p>Cut one potato into a large piece, four medium and many small. Cook together and see which is tender first.</p></div>
<p class="remember">Cut size sets cooking speed.</p>` },

    { slug: 'veg-4', num: '4.4', title: 'Why Some Vegetables Cook Faster',
      sub: 'Structure, starch and density set the speed.',
      body: `<p class="key">Vegetables are built differently, so they cook at different speeds. Adjust size and timing to finish together.</p>
${gallery("Vegetables from slowest to fastest", "Rough cooking time in a pan, same heat.", [["dlarge","Potato","15–20 min"],["batons","Carrot","8–10 min"],["florets","Cauliflower","8–10 min"],["shred","Spinach","2–3 min"]])}
<h2>What's happening</h2>
<ul><li>Dense, starchy vegetables (potato, carrot) heat slowly.</li><li>Thin or tender ones (spinach, peas) heat fast.</li><li>Thickness matters more than weight.</li><li>High water does not mean fast cooking.</li></ul>
${how('veg-4')}
<h2>How to spot it</h2>
<ul><li>Mixed sabzi: potato still firm while peas are mush.</li></ul>
<h2>Avoid</h2>
<ul><li>Adding everything together. Add slow vegetables first, fast ones last.</li><li>Raising the flame first. Check piece size, crowded pan, lid and moisture.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook large potato, medium carrot and whole peas together. Then repeat with everything the same size. Compare.</p></div>
<p class="remember">Slow vegetables: cut smaller or start first. Fast ones: cut bigger or add last.</p>` },

    { slug: 'veg-5', num: '4.5', title: 'Why Greens Lose Their Colour',
      sub: 'Long heat and acid dull chlorophyll.',
      body: `<p class="key">Green vegetables get their colour from chlorophyll. Long cooking and acid turn it dull olive.</p>
${gallery("Greens and how long to cook them", "Cook greens briefly and add acid last.", [["methi","Methi","3–4 min"],["shred","Spinach","2–3 min"],["florets","Broccoli","blanch 2 min"],["curry","Curry leaf","in tadka 30 sec"]])}
<h2>What's happening</h2>
<ul><li>Chlorophyll gives spinach, peas, beans and coriander their green.</li><li>Long heat changes it into olive-brown compounds.</li><li>Acid (tomato, lemon, tamarind) speeds this up.</li><li>Long boiling also moves colour into the water.</li></ul>
${how('veg-5')}
<h2>How to spot it</h2>
<ul><li>Bright green, firm and fresh-smelling means just done.</li><li>Dull, soft and flat-smelling means overcooked.</li></ul>
<h2>Avoid</h2>
<ul><li>Cooking longer "to be safe". Stop at the texture you want.</li><li>Adding tomato or lemon early to palak if you want bright green. Add later.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook spinach briefly and another portion much longer. Compare colour, smell and texture.</p></div>
<p class="remember">Colour, flavour and softness trade off. Pick the one you want.</p>` },

    { slug: 'veg-6', num: '4.6', title: 'Onion — From Sharp to Sweet',
      sub: 'One onion, five different flavours.',
      body: `<p class="key">Raw onion is sharp from sulfur compounds. Cooking softens it, concentrates its sugars and finally browns it.</p>
<figure class="fig"><svg viewBox="0 0 600 170" role="img" aria-label="Onion stages from raw to burnt">
<circle cx="70" cy="70" r="28" fill="var(--paper)" stroke="var(--ink)"/><circle cx="185" cy="70" r="28" fill="var(--card)" stroke="var(--ink)"/><circle cx="300" cy="70" r="28" fill="var(--warm)"/><circle cx="415" cy="70" r="28" fill="var(--hot)"/><circle cx="530" cy="70" r="28" fill="var(--char)"/>
<text x="70" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Raw</text><text x="185" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Soft</text><text x="300" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Golden</text><text x="415" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Brown</text><text x="530" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Burnt</text></svg><figcaption>Sharp, mild, sweet, rich, bitter.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Cutting makes sulfur compounds: sharp taste, strong smell, tears.</li><li>Heat softens it and water leaves.</li><li>Sugars concentrate and sulfur breaks down: it tastes sweeter.</li><li>Once dry enough, Maillard browning and caramelisation add deep flavour.</li></ul>
${how('veg-6')}
<h2>How to spot it</h2>
<ul><li>Translucent and soft: mild. Golden: sweet. Deep brown: rich.</li></ul>
<h2>Avoid</h2>
<ul><li>High heat to rush browning: outside burns, inside stays raw. Use medium heat, stir, be patient.</li><li>Timing by minutes. Cook to the stage your dish needs.</li></ul>
<div class="try"><strong>Try it</strong><p>Split one onion in four: raw, lightly cooked, golden, deep brown. Taste each.</p></div>
<p class="remember">Cook onions to a stage, not to a time.</p>` },

    { slug: 'veg-7', num: '4.7', title: 'Potatoes vs Onions',
      sub: 'Potato is about starch and water.',
      body: `<p class="key">Potato is full of starch. Water plus heat makes starch swell and soften. Drying the surface makes it crisp.</p>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Boiled soft potato versus fried crisp potato">
<ellipse cx="150" cy="90" rx="80" ry="50" fill="var(--warm)"/><text x="150" y="95" text-anchor="middle" font-size="14" fill="var(--ink)">soft all over</text><text x="150" y="170" text-anchor="middle" font-size="14" fill="var(--ink)">Boiled: water + heat</text>
<ellipse cx="450" cy="90" rx="80" ry="50" fill="var(--hot)"/><ellipse cx="450" cy="90" rx="55" ry="30" fill="var(--warm)"/><text x="450" y="95" text-anchor="middle" font-size="14" fill="var(--ink)">soft</text><text x="450" y="170" text-anchor="middle" font-size="14" fill="var(--ink)">Fried: crisp outside</text></svg><figcaption>Same potato, different cooking environment.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Heat and water make starch swell: potato turns soft and fluffy.</li><li>Boiling softens without browning.</li><li>Frying: surface water leaves, so the outside crisps and browns while the inside stays soft.</li><li>Too long and cells break down: mush.</li></ul>
<table><thead><tr><th></th><th>Onion</th><th>Potato</th></tr></thead><tbody><tr><td>Key factor</td><td>Sulfur and sugars</td><td>Starch and water</td></tr><tr><td>Overcooked</td><td>Very soft</td><td>Mushy</td></tr></tbody></table>
${how('veg-7')}
<h2>Avoid</h2>
<ul><li>Over-boiling potatoes for dry aloo sabzi. Stop when tender but holding shape.</li></ul>
<div class="try"><strong>Try it</strong><p>Boil one potato piece and pan-fry another in oil. Compare moisture and browning.</p></div>
<p class="remember">Water softens starch. Removing surface water makes it crisp.</p>` },

    { slug: 'veg-8', num: '4.8', title: 'How Tomatoes Break Down',
      sub: 'Water, acid and collapse make the gravy base.',
      body: `<p class="key">Tomato is watery and acidic. Heat collapses it into a sauce that thickens as water evaporates.</p>
<figure class="fig"><svg viewBox="0 0 600 170" role="img" aria-label="Tomato stages from firm to reduced masala">
<circle cx="80" cy="70" r="35" fill="var(--spice)"/><rect x="190" y="40" width="100" height="60" fill="var(--spice)"/><rect x="330" y="40" width="100" height="60" fill="var(--hot)"/><rect x="470" y="40" width="100" height="60" fill="var(--char)"/>
<text x="80" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Firm</text><text x="240" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Collapsed</text><text x="380" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Thick</text><text x="520" y="135" text-anchor="middle" font-size="13" fill="var(--ink)">Oil separates</text></svg><figcaption>Cooking removes water and concentrates flavour.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Tomato: lots of water, acids (citric, malic), sugar, pectin.</li><li>Heat weakens cells and it collapses into sauce.</li><li>Onion gives sweetness, tomato acidity, oil richness, spices aroma.</li><li>As water evaporates, the mixture thickens and oil shows at the edges.</li></ul>
${how('veg-8')}
<h2>How to spot it</h2>
<ul><li>"Oil separates" is a sign of lost moisture, not a guarantee of doneness.</li></ul>
<h2>Avoid</h2>
<ul><li>Stopping at oil separation. Also check smell, colour, thickness and that raw tomato taste is gone.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook tomato with a little oil and salt. Taste at raw, collapsed, thick and very reduced stages.</p></div>
<p class="remember">Tomato releases water, loses structure, then concentrates.</p>` },

    { slug: 'veg-9', num: '4.9', title: 'Why Leafy Vegetables Cook Fast',
      sub: 'Thin leaves wilt and shrink in minutes.',
      body: `<p class="key">Leaves are thin and mostly water, so heat reaches everywhere almost at once.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Big pile of spinach shrinks to small portion after cooking">
<ellipse cx="150" cy="110" rx="100" ry="70" fill="var(--veg)"/><rect x="290" y="100" width="40" height="20" fill="var(--ink-soft)"/><polygon points="350,110 325,92 325,128" fill="var(--ink-soft)"/>
<ellipse cx="450" cy="140" rx="50" ry="25" fill="var(--veg)"/>
<text x="150" y="205" text-anchor="middle" font-size="14" fill="var(--ink)">Raw</text><text x="450" y="205" text-anchor="middle" font-size="14" fill="var(--ink)">Cooked</text></svg><figcaption>A big pile becomes a small portion.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>A fresh leaf stays stiff from water pressure inside its cells (turgor).</li><li>Heat releases the water, pressure drops, leaf wilts and shrinks.</li><li>Much of the volume was water and air.</li><li>Long cooking dulls the chlorophyll colour.</li></ul>
${how('veg-9')}
<h2>How to spot it</h2>
<ul><li>Wilted and bright: done. Watery pan: too much water or too long.</li></ul>
<h2>Avoid</h2>
<ul><li>Adding extra water to palak or methi. The leaves bring their own.</li><li>Adding greens early. Add them late, in the last minutes.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook spinach briefly, then keep cooking another batch. Compare volume, colour and water released.</p></div>
<p class="remember">The thinner the vegetable, the faster it cooks.</p>` },

    { slug: 'veg-10', num: '4.10', title: 'Mushy vs Firm',
      sub: 'Pectin, acid and time decide texture.',
      body: `<p class="key">Pectin helps hold plant cells together. Heat breaks it down, and the more it breaks, the softer the vegetable.</p>
<figure class="fig"><svg viewBox="0 0 600 190" role="img" aria-label="Four controls of vegetable texture">
<rect x="30" y="50" width="120" height="60" fill="var(--hot)"/><rect x="170" y="50" width="120" height="60" fill="var(--warm)"/><rect x="310" y="50" width="120" height="60" fill="var(--veg)"/><rect x="450" y="50" width="120" height="60" fill="var(--cool)"/>
<text x="90" y="85" text-anchor="middle" font-size="15" fill="var(--ink)">Heat</text><text x="230" y="85" text-anchor="middle" font-size="15" fill="var(--ink)">Time</text><text x="370" y="85" text-anchor="middle" font-size="15" fill="var(--ink)">Size</text><text x="510" y="85" text-anchor="middle" font-size="15" fill="var(--ink)">Environment</text>
<text x="300" y="150" text-anchor="middle" font-size="14" fill="var(--ink-soft)">water, steam, oil, pressure, acid</text></svg><figcaption>Four dials you control.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Heat changes pectin, cell links weaken, vegetable softens.</li><li>Overcooking keeps breaking it down: firm, tender, soft, mushy.</li><li>Acid (tomato, tamarind, lemon, amchur) can keep vegetables firmer. Add late if you want them very soft.</li><li>Pressure cooking is hotter than boiling: much faster, easy to overdo.</li></ul>
${how('veg-10')}
<h2>How to spot it</h2>
<ul><li>Press a piece: hard, firm, tender or collapsing.</li></ul>
<h2>Avoid</h2>
<ul><li>Long pressure-cooker times for vegetables. Use short times and check.</li></ul>
<div class="try"><strong>Try it</strong><p>Boil carrot pieces and remove some at 5, 10, 15 and 20 minutes. Press each.</p></div>
<p class="remember">Soft is not the same as well cooked. Match texture to the dish.</p>` },

    { slug: 'veg-11', num: '4.11', title: 'Salt & Vegetables',
      sub: 'Salt pulls water out of cells.',
      body: `<p class="key">Salt on a vegetable pulls water out by osmosis. When you add it changes moisture and texture.</p>
<figure class="fig"><svg viewBox="0 0 600 190" role="img" aria-label="Salt on cucumber slice draws water out">
<rect x="200" y="70" width="200" height="30" fill="var(--veg)"/><circle cx="240" cy="55" r="3" fill="var(--ink)"/><circle cx="300" cy="50" r="3" fill="var(--ink)"/><circle cx="360" cy="55" r="3" fill="var(--ink)"/>
<path d="M230 100 v35 M300 100 v35 M370 100 v35" stroke="var(--cool)" stroke-width="4"/><ellipse cx="300" cy="150" rx="110" ry="12" fill="var(--cool)"/>
<text x="300" y="185" text-anchor="middle" font-size="14" fill="var(--ink)">Salt on top, water drawn out</text><text x="190" y="55" text-anchor="end" font-size="14" fill="var(--ink)">salt</text></svg><figcaption>Water moves toward the salty surface.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Salt outside the cells draws water out. Cucumber turns soft and wet.</li><li>Salt also makes sweetness and acidity (like tomato) stand out.</li><li>Salt during cooking seasons the vegetable as it cooks (aloo sabzi).</li><li>For crisp fried vegetables, early salt wets the surface.</li></ul>
${how('veg-11')}
<h2>How to spot it</h2>
<ul><li>A puddle forming under salted vegetables.</li></ul>
<h2>Avoid</h2>
<ul><li>Salting pakora vegetables or bhindi too early. Salt just before frying.</li><li>A fixed rule. Ask what you want from moisture and texture.</li></ul>
<div class="try"><strong>Try it</strong><p>Leave two cucumber pieces for 15-20 minutes, one salted, one not. Compare water, firmness and taste.</p></div>
<p class="remember">Salt seasons, moves water and sharpens flavour.</p>` },

    { slug: 'veg-12', num: '4.12', title: 'Why Some Vegetables Absorb Spice',
      sub: 'Masala mostly coats the surface.',
      body: `<p class="key">Spices mostly stick to the surface rather than soak in. Water, oil, heat and surface decide how well they cling.</p>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Potato coated with oil and spice layer">
<ellipse cx="300" cy="100" rx="130" ry="70" fill="var(--spice)"/><ellipse cx="300" cy="100" rx="115" ry="57" fill="var(--warm)"/>
<text x="300" y="105" text-anchor="middle" font-size="14" fill="var(--ink)">potato</text>
<line x1="185" y1="55" x2="215" y2="75" stroke="var(--ink)"/><text x="180" y="50" text-anchor="end" font-size="14" fill="var(--ink)">oil + spice coat</text></svg><figcaption>Most of the masala sits on the outside.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Spice with oil or water clings to the vegetable surface.</li><li>Many spice aromas dissolve in oil, so oil carries and spreads flavour.</li><li>Potato's starchy, slightly rough surface holds masala well.</li><li>Less water gives a more concentrated coating.</li><li>Bhindi releases slippery mucilage when cut. Cook it dry, with little water, to reduce it.</li></ul>
${how('veg-12')}
<h2>Avoid</h2>
<ul><li>Adding more spice to fix a bland dish. Control water, oil and heat first.</li><li>Drowning bhindi in liquid. Use space and dry heat.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook potato with spices three ways: lots of water, little water, oil until the surface dries. Compare the coating.</p></div>
<p class="remember">Good masala is control of water, oil, heat and surface, not just more spice.</p>` },

    { slug: 'veg-13', num: '4.13', title: 'Why Vegetables Burn',
      sub: 'Once water is gone, temperature jumps.',
      body: `<p class="key">Water keeps the surface from getting very hot. When it runs out, the surface heats fast and burns.</p>
<figure class="fig"><svg viewBox="0 0 600 210" role="img" aria-label="Temperature stays low then rises as water runs out">
<line x1="60" y1="170" x2="560" y2="170" stroke="var(--ink)"/><line x1="60" y1="170" x2="60" y2="20" stroke="var(--ink)"/>
<polyline points="60,150 250,140 330,120 400,70 460,35" fill="none" stroke="var(--hot)" stroke-width="4"/>
<text x="150" y="125" text-anchor="middle" font-size="14" fill="var(--cool)">wet: temp held</text><text x="470" y="95" font-size="14" fill="var(--char)">dry: burns fast</text>
<text x="310" y="195" text-anchor="middle" font-size="13" fill="var(--ink-soft)">time</text></svg><figcaption>Temperature rises sharply after the water is gone.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Heat goes into evaporating water, so the surface stays near boiling.</li><li>When water is gone, heat raises the surface temperature quickly.</li><li>Brown goes to dark brown to black in a short time, especially in hot oil.</li><li>Stirring moves pieces around and spreads heat. Too much stops browning; too little burns spots.</li></ul>
${how('veg-13')}
<h2>How to spot it</h2>
<ul><li>Sizzle changes to a sharper, drier frying sound: watch closely now.</li></ul>
<h2>Avoid</h2>
<ul><li>Walking away once the pan dries. Lower the flame and stir.</li><li>Fixing a burn smell with water. Move unburnt food to a new pan.</li></ul>
<div class="try"><strong>Try it</strong><p>Fry potato cubes in a little oil and listen. Note sound and colour as it goes from moist to golden to dark.</p></div>
<p class="remember">Sound tells you how much water is left. Dry means danger.</p>` },
  ],
};
