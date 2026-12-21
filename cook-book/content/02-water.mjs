const CH = {
  id: 'ch2', n: '2', name: 'Water & Moisture', emoji: '💧', blurb: 'How energy behaves in food',
  label: 'Chapter 2 · Water & Moisture', accent: 'water',
  cover: 'water-2',
  pages: [
    { slug: 'water-1', num: '2.1', title: 'Water Is a Cooking Tool',
      sub: 'Water caps temperature, so wet cooking softens and dry cooking browns.',
      body: `<p class="key">At normal pressure boiling water stays near 100°C, however high the flame. Extra energy just makes more steam. Dry heat has no such limit.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Wet environment versus dry environment">
<rect x="20" y="20" width="260" height="180" rx="10" fill="var(--card)" stroke="var(--line)"/>
<text x="150" y="45" text-anchor="middle" font-size="15" fill="var(--ink)">Wet: boil or steam</text>
<rect x="50" y="110" width="200" height="70" rx="6" fill="var(--cool)" opacity="0.6"/>
<ellipse cx="150" cy="140" rx="35" ry="18" fill="var(--warm)"/>
<text x="150" y="100" text-anchor="middle" font-size="13" fill="var(--ink)">stays near 100°C</text>
<rect x="320" y="20" width="260" height="180" rx="10" fill="var(--card)" stroke="var(--line)"/>
<text x="450" y="45" text-anchor="middle" font-size="15" fill="var(--ink)">Dry: roast or fry</text>
<rect x="350" y="150" width="200" height="12" rx="3" fill="var(--hot)"/>
<ellipse cx="450" cy="140" rx="35" ry="14" fill="var(--hot)"/>
<text x="450" y="100" text-anchor="middle" font-size="13" fill="var(--ink)">surface gets much hotter</text>
<text x="150" y="195" text-anchor="middle" font-size="13" fill="var(--ink-soft)">soft, mild, little browning</text>
<text x="450" y="195" text-anchor="middle" font-size="13" fill="var(--ink-soft)">browned, crisp, roasted</text>
</svg><figcaption>Same potato, different environment, different result.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Water transfers heat, softens food, dissolves flavour and moves it around.</li><li>It also prevents burning, because water soaks up heat as it turns to steam.</li><li>Boiled potato: soft, moist, mild. Roasted potato: browned, crisp, richer.</li><li>The ingredient did not change. The cooking conditions did.</li></ul>
<h2>How to spot it</h2>
<ul><li>Liquid around food, bubbling: wet cooking.</li><li>Sizzle, then dry surface and colour: dry cooking.</li></ul>
<h2>Avoid</h2>
<ul><li>Roasting food crowded and wet, then wondering why it will not brown. Give it space and let steam escape.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook one potato in two ways: boiled in water, and pan-roasted in oil with no water. Compare texture, surface, colour and flavour.</p></div>
<p class="remember">Water softens. Dry heat browns.</p>` },
    { slug: 'water-2', num: '2.2', title: 'Water Controls Temperature',
      sub: 'Adding water cools a pan. Too much water stops browning.',
      body: `<p class="key">While water evaporates, it eats up the energy, so food stays cooler. When the water is gone, the temperature jumps and browning starts.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Surface temperature rising as water decreases">
<line x1="60" y1="190" x2="560" y2="190" stroke="var(--ink)"/><line x1="60" y1="190" x2="60" y2="20" stroke="var(--ink)"/>
<text x="310" y="212" text-anchor="middle" font-size="13" fill="var(--ink-soft)">time</text>
<text x="20" y="110" font-size="13" fill="var(--ink-soft)" transform="rotate(-90 20 110)">temperature</text>
<polyline points="60,160 120,120 200,118 300,117 380,100 450,60 520,35" fill="none" stroke="var(--hot)" stroke-width="3"/>
<line x1="60" y1="118" x2="560" y2="118" stroke="var(--cool)" stroke-dasharray="6 5"/>
<text x="560" y="110" text-anchor="end" font-size="12" fill="var(--cool)">about 100°C</text>
<text x="220" y="145" text-anchor="middle" font-size="13" fill="var(--ink)">water evaporating</text>
<text x="400" y="150" text-anchor="middle" font-size="13" fill="var(--ink)">water gone: browning</text>
</svg><figcaption>Temperature stalls near boiling, then climbs once water is gone.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Masala sticking? A splash of water absorbs heat and stops it burning. You add it for temperature, not for liquid.</li><li>Too much water: energy goes to evaporation, so onions soften but do not brown.</li><li>Less water gives faster surface heating, more browning and crispness.</li></ul>
<h2>How to spot it</h2>
<ul><li>Loud hiss with steam: lots of water. Quiet, sticking and darkening: water is gone.</li></ul>
<h2>Avoid</h2>
<ul><li>Adding lots of water to fry onions. Use a little, or none, and be patient.</li><li>Letting masala catch. Add a small splash and stir.</li></ul>
<div class="try"><strong>Try it</strong><p>Fry sliced onions in two pans. In one add a quarter cup of water at the start. Compare how fast each browns.</p></div>
<p class="remember">Ask: where is the water right now, and where is it going?</p>` },
    { slug: 'water-3', num: '2.3', title: 'Hydration, Starch and Softening',
      sub: 'Water enters dry food and changes its structure.',
      body: `<p class="key">When starch gets enough water and heat, it swells and softens. This is called gelatinisation. It is why rice, potatoes and dal become soft.</p>
<figure class="fig"><svg viewBox="0 0 600 190" role="img" aria-label="Rice grain absorbing water and softening">
<g text-anchor="middle" font-size="14" fill="var(--ink)">
<ellipse cx="80" cy="85" rx="28" ry="12" fill="var(--paper)" stroke="var(--ink)"/><text x="80" y="140">Dry, hard</text>
<ellipse cx="260" cy="85" rx="36" ry="15" fill="var(--paper)" stroke="var(--ink)"/><circle cx="215" cy="60" r="4" fill="var(--cool)"/><circle cx="305" cy="110" r="4" fill="var(--cool)"/><text x="260" y="140">Soaked, swells</text>
<ellipse cx="460" cy="85" rx="48" ry="20" fill="var(--card)" stroke="var(--ink)"/><text x="460" y="140">Cooked, soft</text>
</g>
<path d="M120 85h80M310 85h60" stroke="var(--ink)" stroke-width="2"/>
<text x="160" y="72" text-anchor="middle" font-size="12" fill="var(--cool)">+ water</text><text x="340" y="72" text-anchor="middle" font-size="12" fill="var(--hot)">+ heat</text>
</svg><figcaption>Water first, then heat, turns a hard grain soft.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Starch is stored energy in rice, wheat, potato and pulses. It reacts strongly to water and heat.</li><li>Soaking is water plus time. It prepares chickpeas and rajma for cooking. Cooking adds heat.</li><li>Dal turns creamy as lentils break down and release starch. Mashing or whisking gives more body.</li><li>Atta plus water plus kneading forms gluten, an elastic dough.</li></ul>
<h2>How to spot it</h2>
<ul><li>Rice swells and turns soft. Dal goes from separate lentils to a thick liquid.</li></ul>
<h2>Avoid</h2>
<ul><li>Too much water with rice: soft, sticky, broken grains. Measure the water.</li><li>Starting dry chickpeas and rajma unsoaked: they cook slowly and unevenly. Soak first.</li></ul>
<div class="try"><strong>Try it</strong><p>Weigh a handful of dry rice, cook it, and weigh it again. The extra weight is the water now held inside the grains.</p></div>
<p class="remember">Ask: is water entering the food, leaving it, or both?</p>` },
    { slug: 'water-4', num: '2.4', title: 'Salt and Osmosis',
      sub: 'Salt moves water out of food and moves itself in.',
      body: `<p class="key">Salt outside food pulls water out of its cells. This is osmosis. Over time, salt also moves in and seasons the food.</p>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Salt drawing water out of a tomato slice">
<ellipse cx="200" cy="110" rx="90" ry="30" fill="var(--spice)"/>
<g fill="var(--ink)"><rect x="150" y="70" width="6" height="6"/><rect x="190" y="62" width="6" height="6"/><rect x="235" y="70" width="6" height="6"/></g>
<g fill="var(--cool)"><circle cx="130" cy="150" r="5"/><circle cx="190" cy="158" r="5"/><circle cx="260" cy="154" r="5"/><circle cx="300" cy="142" r="5"/></g>
<text x="200" y="35" text-anchor="middle" font-size="14" fill="var(--ink)">Salt on the outside</text>
<text x="200" y="185" text-anchor="middle" font-size="14" fill="var(--cool)">water comes out</text>
<path d="M420 40v60M420 100l-8-12M420 100l8-12" stroke="var(--ink)" stroke-width="2.5" fill="none" transform="rotate(180 420 70)"/>
<text x="455" y="75" text-anchor="start" font-size="14" fill="var(--ink)">Water leaves cells</text>
<text x="455" y="100" text-anchor="start" font-size="14" fill="var(--ink)">toward the salt</text>
</svg><figcaption>Liquid on salted tomato comes from inside the tomato.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Salted cucumber, tomato or cabbage turns watery as water leaves the cells.</li><li>Boiling potatoes in salted water lets salt travel inward, so the whole potato is seasoned. Salt sprinkled afterwards stays on the surface.</li><li>Salt has two jobs: seasoning, and a cooking function such as drawing out moisture.</li><li>Salt also reduces bitterness and changes how we taste other flavours.</li></ul>
<h2>How to spot it</h2>
<ul><li>Beads of liquid on cut vegetables within minutes.</li></ul>
<h2>Avoid</h2>
<ul><li>Salting early if you want a dry, browned vegetable. Salt near the end.</li><li>Over-salting. Add little, taste, then add more.</li></ul>
<div class="try"><strong>Try it</strong><p>Place two tomato slices on a plate. Salt only one. After 10-15 minutes compare liquid, firmness and taste.</p></div>
<p class="remember">Salt seasons and also moves water.</p>` },
    { slug: 'water-5', num: '2.5', title: 'Evaporation and Reduction',
      sub: 'Removing water concentrates everything left behind.',
      body: `<p class="key">When water leaves a curry, the flavour compounds stay behind and become stronger. A lid keeps water in. No lid lets it out.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Reduction: same flavour in less water">
<g stroke="var(--ink)" fill="none" stroke-width="2"><path d="M70 40v140h120V40"/><path d="M360 40v140h120V40"/></g>
<rect x="72" y="70" width="116" height="108" fill="var(--cool)" opacity="0.5"/>
<rect x="362" y="120" width="116" height="58" fill="var(--cool)" opacity="0.5"/>
<g fill="var(--spice)"><circle cx="100" cy="150" r="5"/><circle cx="130" cy="130" r="5"/><circle cx="160" cy="155" r="5"/><circle cx="110" cy="100" r="5"/><circle cx="165" cy="105" r="5"/>
<circle cx="390" cy="150" r="5"/><circle cx="420" cy="140" r="5"/><circle cx="450" cy="155" r="5"/><circle cx="400" cy="162" r="5"/><circle cx="445" cy="132" r="5"/></g>
<path d="M210 110h130" stroke="var(--ink)" stroke-width="2.5"/><polygon points="340,103 352,110 340,117" fill="var(--ink)"/>
<text x="275" y="100" text-anchor="middle" font-size="13" fill="var(--hot)">simmer, no lid</text>
<text x="130" y="205" text-anchor="middle" font-size="13" fill="var(--ink)">Thin, mild</text><text x="420" y="205" text-anchor="middle" font-size="13" fill="var(--ink)">Thick, strong</text>
</svg><figcaption>Same amount of flavour, less water.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Lid on: steam hits the lid and drips back. Food stays moist and softens. Lid off: steam escapes and the dish dries.</li><li>Reduction concentrates what is already there. It does not make new flavour.</li><li>A too-salty or too-spicy curry gets saltier or spicier when reduced.</li><li>Tomato masala: water releases, then evaporates, the masala thickens, then browns. "Cook until oil separates" means most water has gone.</li><li>A wide pan reduces faster than a narrow one because more surface is exposed.</li></ul>
<h2>How to spot it</h2>
<ul><li>Thicker, darker, stronger smell. Oil appearing at the edges of masala.</li></ul>
<h2>Avoid</h2>
<ul><li>Walking away at the end. A thick masala burns at the bottom, so stir and lower the flame.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook a tomato mixture in two pans, one covered and one uncovered, at the same heat. Compare thickness, colour and strength.</p></div>
<p class="remember">Adding water dilutes. Removing water concentrates.</p>` },
    { slug: 'water-6', num: '2.6', title: 'Steam and Pressure Cooking',
      sub: 'Steam carries heat well. Pressure makes it hotter.',
      body: `<p class="key">A sealed pressure cooker raises the boiling point, so food cooks hotter than 100°C and stays moist. That is why dal and rajma soften fast.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Open pot versus pressure cooker">
<text x="150" y="15" text-anchor="middle" font-size="15" fill="var(--ink)">Open pot</text>
<path d="M80 60v110h140V60" fill="none" stroke="var(--ink)" stroke-width="2"/>
<rect x="82" y="100" width="136" height="68" fill="var(--cool)" opacity="0.5"/>
<path d="M120 55c-8-8 8-12 0-20M180 55c-8-8 8-12 0-20" stroke="var(--ink-faint)" fill="none" stroke-width="2"/>
<text x="150" y="200" text-anchor="middle" font-size="13" fill="var(--ink)">about 100°C, steam escapes</text>
<text x="450" y="25" text-anchor="middle" font-size="15" fill="var(--ink)">Pressure cooker</text>
<path d="M380 60v110h140V60z" fill="none" stroke="var(--ink)" stroke-width="2.5"/>
<rect x="382" y="100" width="136" height="68" fill="var(--cool)" opacity="0.5"/>
<rect x="378" y="52" width="144" height="8" fill="var(--ink)"/>
<g fill="var(--hot)"><circle cx="410" cy="85" r="4"/><circle cx="450" cy="80" r="4"/><circle cx="490" cy="88" r="4"/></g>
<text x="450" y="200" text-anchor="middle" font-size="13" fill="var(--ink)">hotter than 100°C, sealed in</text>
</svg><figcaption>Sealed steam builds pressure and heat.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Boiling: food sits in liquid water. Steaming: food sits in hot steam, so vegetables stay firmer and less waterlogged.</li><li>Steam condenses on cooler food and releases a lot of heat. That is why steaming works quickly.</li><li>Pressure cooker: higher temperature plus little water loss. Great for dal, chickpeas, rajma and potatoes.</li><li>A normal lid does not build pressure but does keep the environment humid.</li></ul>
<h2>How to spot it</h2>
<ul><li>Dal that collapses into soft, smooth pulp. Vegetables turning from firm to tender to mushy.</li></ul>
<h2>Avoid</h2>
<ul><li>Overcooking: mushy vegetables, broken grains. Time matters, so use shorter times for vegetables.</li><li>Opening a pressure cooker before the pressure has fully released. Wait.</li></ul>
<div class="try"><strong>Try it</strong><p>Steam and boil equal potato pieces for the same time. Compare firmness and how watery they feel.</p></div>
<p class="remember">Cooking is controlled change, not maximum change.</p>` },
    { slug: 'water-7', num: '2.7', title: 'Moisture and Texture',
      sub: 'Where the water is decides soft versus crisp.',
      body: `<p class="key">A dry surface gives crispness. A wet surface turns crisp food soft. Water also moves from wet areas to dry ones.</p>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Moisture moving from curry into a pakora">
<rect x="20" y="110" width="270" height="70" rx="8" fill="var(--hot)" opacity="0.5"/>
<ellipse cx="155" cy="95" rx="55" ry="35" fill="var(--warm)"/>
<text x="155" y="92" text-anchor="middle" font-size="14" fill="var(--ink)">Pakora</text>
<text x="155" y="165" text-anchor="middle" font-size="14" fill="var(--ink)">Wet curry</text>
<path d="M155 150v-14M148 142l7-8 7 8" stroke="var(--cool)" stroke-width="2.5" fill="none"/>
<text x="155" y="30" text-anchor="middle" font-size="13" fill="var(--ink-soft)">moisture moves in</text>
<rect x="330" y="30" width="250" height="150" rx="10" fill="var(--card)" stroke="var(--line)"/>
<text x="455" y="60" text-anchor="middle" font-size="14" fill="var(--ink)">Crisp outside</text>
<text x="455" y="80" text-anchor="middle" font-size="12" fill="var(--ink-soft)">dry surface</text>
<text x="455" y="115" text-anchor="middle" font-size="14" fill="var(--ink)">Soft inside</text>
<text x="455" y="135" text-anchor="middle" font-size="12" fill="var(--ink-soft)">moisture kept</text>
<text x="455" y="165" text-anchor="middle" font-size="12" fill="var(--ink-soft)">Roasted potato</text>
</svg><figcaption>Wet curry makes crisp pakoras soft. A roasted potato keeps wet inside, dry outside.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>One potato can be boiled, steamed, roasted, fried or mashed. Moisture and time make the difference.</li><li>Crisp food has a dry surface that got hot enough to brown. Water on the surface kills the crisp.</li><li>Moisture migration: pakoras in curry go soft as water moves in.</li><li>Roti left open dries and hardens. Covered, it stays soft.</li><li>Cooked rice changes on cooling because starch reorganises (retrogradation). Cooling changes texture too.</li></ul>
<h2>How to spot it</h2>
<ul><li>Soggy fried food near steam or gravy. Stale roti. Firm cold rice.</li></ul>
<h2>Avoid</h2>
<ul><li>Pouring gravy over fried items early. Add it at serving.</li><li>Leaving roti uncovered. Wrap it in a cloth or box.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook a potato three ways: boiled, steamed and pan-roasted. Compare moisture, surface, texture and colour in a small table.</p></div>
<p class="remember">Texture is moisture management.</p>` },
  ],
};
const HOW = {"water-1":[["Choose the job: simmer for gentle softening, boil to start rice or dal, steam for veg, dry heat when you want colour.","Use enough water: lentils 3 to 4 times by volume, rice 1.5 to 2 times, vegetables just to cover or none for steaming.","Bring to a boil, then lower to hold; the water will not get hotter.","Add salt early for soft foods, late for fast ones.","Drain or reduce when done; extra water dilutes flavour."],[["Dal","3–4 parts water, simmer 20–30 min (or 3–4 whistles)"],["Rice","1:1.5 to 1:2 water, 12–15 min, lid on"],["Potato for tikki","boil whole 15–20 min, cool, then pan-fry for crispness"],["Idli","steam 10–12 min; no boiling water touches the batter"]]],"water-2":[["Notice the water: while it is there, the pan stays near 100°C.","If masala sticks or darkens, add 2–3 tablespoons of water, scrape, and keep stirring.","To brown, boil off the water first: wide pan, no lid, medium-high.","Add the next ingredient only when the pan is dry and oil is separating.","If you want soft not brown, add a splash of water early and cover."],[["Onion-tomato masala","cook 8–10 min until oil separates; a splash of water if it sticks"],["Bhindi","dry, no water, high heat so it browns and avoids sliminess"],["Aloo jeera","1–2 tbsp water and lid to finish soft, then open to dry off"],["Bhuna masala","add water in small splashes, 2–3 times"]]],"water-3":[["Soak: chickpeas and rajma 8–12 h, whole moong 4–6 h, chana dal 1–2 h, rice 20–30 min.","Cook in plenty of water; starch needs it to swell.","Cook until you can crush a grain between two fingers with no hard centre.","Mash or whisk the dal to release more starch for creaminess.","Dough: atta plus water, knead 5–8 min, rest 20–30 min so it relaxes."],[["Rajma","soak overnight, pressure cook 6–8 whistles or 35–40 min"],["Dal","wash, cook with 3–4 times water, whisk at the end"],["Basmati","soak 20–30 min, 1:1.5 water, 12–15 min"],["Roti dough","softer atta dough gives softer rotis; stiff dough gives harder"]]],"water-4":[["Decide the goal: season through (salt in water), draw out water (salt on food) or finish (sprinkle at end).","To season through: salt boiling water at about 1% (10 g per litre) for vegetables, more for rice or pasta.","To draw out water: salt cut cabbage, cucumber or brinjal, rest 10–20 min, squeeze or pat dry.","To keep crisp: salt just before serving.","Taste and adjust last; reduction makes salt stronger."],[["Boiled potatoes","salted water, fully seasoned inside"],["Cabbage or cucumber for raita / thoran","salt 10 min, squeeze, no watery dish"],["Brinjal slices","salt 15 min, rinse, pat dry before frying; less oil absorbed"],["Raw salad","salt right before serving, not before"]]],"water-5":[["Choose lid on to cook soft, lid off to thicken.","Use a wide pan when you need to reduce; a narrow one is slow.","Simmer, not hard boil, so it does not splash or catch at the base.","Stir the base every 1–2 min as it thickens.","Check by drawing a spoon across the pan: the line stays for 2–3 s when it is ready.","Salt after reducing, not before."],[["Watery gravy","simmer 5–10 min uncovered on medium, stirring"],["Tomato masala","10–12 min until oil separates"],["Kadhi","30–40 min on low, partially covered"],["Chai","boil 3–4 min for strong colour; the longer, the stronger"],["Kheer","simmer 40–50 min on low, stir often"]]],"water-6":[["Rinse and soak the dal or beans.","Use the right water: 2:1 for toor dal, 3:1 for rajma, 1.5:1 for rice; cooker no more than two-thirds full.","Seal, bring to full pressure on high, then lower the flame.","Count whistles or time from the first whistle; switch off after.","Let pressure drop by itself for dal and beans (10 min); quick release only for veg.","Steaming: use a rack above boiling water, lid on, no water touching food."],[["Toor dal","3 whistles (about 8–10 min) after soaking 30 min"],["Rajma / chole","6–8 whistles after overnight soak, or 35–40 min"],["Rice","1–2 whistles, or 10 min on simmer, natural release"],["Potatoes","1–2 whistles, quick release"],["Idli / dhokla","steam 10–15 min without pressure"]]],"water-7":[["Decide the target: crisp, soft or chewy.","For crisp: dry the surface, high heat, no lid, no crowding, serve soon.","For soft: add moisture, cover, or rest after cooking.","Keep crisp and wet parts apart until serving; sauce goes on at the end.","Store crisp food uncovered or loose, soft food covered."],[["Pakora","pat veg dry, batter thick, oil 170–180°C, serve in 10 min"],["Roti / chapati","wrap in cloth or foil in a box to stay soft"],["Papad","store airtight; a few seconds on flame crisps it"],["Rice","use warm for fluffy, cold for fried rice (starch has set so grains separate)"]]]};
for (const p of CH.pages) {
  const h = HOW[p.slug]; if (!h) continue;
  const i = p.body.indexOf('<h2>', p.body.indexOf('<h2>') + 4);
  p.body = p.body.slice(0, i) + `<h2>How to achieve it</h2><ol class="how">${h[0].map(x => `<li>${x}</li>`).join('')}</ol><ul class="how-ex">${h[1].map(([k, v]) => `<li><strong>${k}</strong> — ${v}</li>`).join('')}</ul>` + p.body.slice(i);
}
export default CH;
