const fig = (label, cap, inner) => `<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="${label}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const T = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" font-size="14" text-anchor="${a}" fill="var(--ink)">${s}</text>`;
const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--${c})" opacity="0.35" stroke="var(--ink-soft)"/>`;
const arrow = (x1, y, x2) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ink)" stroke-width="2"/><polygon points="${x2},${y} ${x2 - 9},${y - 5} ${x2 - 9},${y + 5}" fill="var(--ink)"/>`;

export default {
  id: 'ch8', n: '8', name: 'Pulses & Legumes', emoji: '🫘', blurb: 'Soaking, softening & dal',
  label: 'Chapter 8 · Pulses & Legumes', accent: 'veg',
  cover: 'pulse-2',
  pages: [
    { slug: 'pulse-1', num: '8.1', title: 'What Are Pulses?', sub: 'Dried seeds that pack protein, starch and fibre.',
      body: `<p class="key">Pulses are the dried edible seeds of bean-family plants (legumes). Their skin and inner structure decide how long they cook.</p>
${fig('Cross-section of a dried chickpea', 'A dried seed: tough skin outside, dense starch and protein inside.',
  `<ellipse cx="300" cy="105" rx="120" ry="85" fill="var(--warm)" opacity="0.4" stroke="var(--ink)" stroke-width="3"/><ellipse cx="300" cy="105" rx="95" ry="62" fill="var(--card)" stroke="var(--ink-soft)"/>${T(300, 110, 'Starch + protein')}${T(100, 40, 'Tough skin', 'start')}<line x1="190" y1="45" x2="215" y2="62" stroke="var(--ink)"/>${T(300, 212, 'Chickpea, rajma, moong, toor, masoor')}`)}
<h2>What's happening</h2>
<ul><li>Legumes are the plants. Pulses are the dried seeds: chickpeas, rajma, lentils, dals.</li><li>Seeds are rich in protein, starch, fibre and minerals.</li><li>A thick skin (rajma, chole) slows water entry. Split, skinless dals (moong dal, masoor dal) cook fast.</li><li>Dense, dry seeds stay hard until water and heat loosen them.</li></ul>
<h2>How to spot it</h2>
<ul><li>Whole pulses with skins need more soaking and cooking time.</li><li>Split, husked dals look flat or halved and soften quickly.</li></ul>
<h2>Avoid</h2>
<ul><li>Treating all pulses the same. Fix: judge by size, skin and whether it is split.</li><li>Mixing old and new stock in one pot. Fix: cook by batch.</li></ul>
<div class="try"><strong>Try it</strong><p>Put a spoon of whole moong, split moong dal and rajma in three bowls. Compare size, skin and hardness before cooking.</p></div>
<p class="remember">Skin and structure set cooking time.</p>` },

    { slug: 'pulse-2', num: '8.2', title: 'Why Soaking Helps', sub: 'Water enters the seed, so it cooks faster and evenly.',
      body: `<p class="key">Soaking lets water move into a dry seed before heat arrives. The result is shorter cooking and even softness.</p>
${fig('Dry versus soaked bean', 'Soaking swells the seed so the centre is not left hard.',
  `${box(60, 50, 120, 100, 'warm')}${T(120, 105, 'Dry')}${arrow(200, 100, 380)}${T(290, 85, 'water 6-12 h')}<ellipse cx="480" cy="100" rx="75" ry="55" fill="var(--cool)" opacity="0.4" stroke="var(--ink)" stroke-width="2"/>${T(480, 105, 'Swollen')}${T(300, 200, 'Bigger, softer, cooks faster')}`)}
<h2>What's happening</h2>
<ul><li>Dry seeds absorb water through the skin, swelling and softening starch.</li><li>Pre-hydrated seeds cook evenly, with fewer hard centres.</li><li>Older pulses are drier and take longer to soften, even after soaking.</li><li>Soaking water carries some starch and dust. Discard it and rinse.</li></ul>
<h2>How to spot it</h2>
<ul><li>Soaked rajma or chole is plump and about double in size.</li><li>Cut a soaked bean: the colour should be even right to the centre.</li></ul>
<h2>Avoid</h2>
<ul><li>Soaking too long in a hot room. Fix: soak in a cool place or refrigerate in summer.</li><li>Cooking in the soaking water without thought. Fix: drain, rinse, add fresh water.</li></ul>
<div class="try"><strong>Try it</strong><p>Soak half a cup of chole overnight and keep half a cup dry. Cook both in separate pots and note the time to tenderness.</p></div>
<p class="remember">Soak, drain, rinse, then cook.</p>` },

    { slug: 'pulse-3', num: '8.3', title: 'Heat and Softening', sub: 'Heat and water loosen the structure, so give them time.',
      body: `<p class="key">Heat, plenty of water and time soften pulses. Rajma must always be boiled thoroughly and never eaten undercooked.</p>
${fig('Timeline of cooking a pulse', 'Boil first, then keep a steady simmer until tender.',
  `<rect x="40" y="90" width="520" height="30" rx="6" fill="var(--card)" stroke="var(--ink-soft)"/><rect x="40" y="90" width="110" height="30" rx="6" fill="var(--hot)" opacity="0.5"/><rect x="150" y="90" width="410" height="30" rx="6" fill="var(--warm)" opacity="0.4"/>${T(95, 80, 'Hard boil')}${T(355, 80, 'Gentle, steady simmer')}${T(300, 160, 'Tender when pressed')}`)}
<h2>What's happening</h2>
<ul><li>Heat loosens the cell walls and swells starch.</li><li>Seeds need enough water, topped up if it drops.</li><li>After the first boil, a gentle simmer cooks evenly. Violent boiling can split skins.</li><li>Raw or undercooked kidney beans (rajma) contain a natural toxin that thorough boiling destroys. Boil them hard and fully, until soft all through.</li></ul>
<h2>How to spot it</h2>
<ul><li>A pulse is done when it mashes easily between fingers.</li><li>No chalky or hard centre remains.</li></ul>
<h2>Avoid</h2>
<ul><li>Letting the pot run dry. Fix: keep water above the pulses.</li><li>Serving firm rajma. Fix: cook longer until fully soft.</li></ul>
<div class="try"><strong>Try it</strong><p>Every 10 minutes, press a bean from the pot. Note when it turns from hard to chalky to creamy.</p></div>
<p class="remember">Fully soft means fully cooked.</p>` },

    { slug: 'pulse-4', num: '8.4', title: 'Salt, Acid and Texture', sub: 'Strong acids slow softening; salt is fine.',
      body: `<p class="key">Salt does not automatically toughen beans. Acids such as tomato, tamarind and amchur slow softening if added early.</p>
${fig('Acid early versus late', 'Add acid after the pulse is tender.',
  `${T(150, 40, 'Acid early')}${box(60, 55, 180, 40, 'spice')}${T(150, 80, 'Hard, slow')}${T(450, 40, 'Acid after tender')}${box(360, 55, 180, 40, 'veg')}${T(450, 80, 'Soft, then flavour')}${T(300, 170, 'Cook first, tangy ingredients later')}`)}
<h2>What's happening</h2>
<ul><li>Acid helps keep cell walls firm, so seeds stay hard longer.</li><li>Tomato, tamarind, kokum, lemon and amchur are all acidic.</li><li>If a pulse is slow to soften, cook it until tender before adding strong acids.</li><li>Salt in moderate amounts during cooking seasons the inside and does not stop softening.</li></ul>
<h2>How to spot it</h2>
<ul><li>Beans still firm after long cooking in a tomato gravy point to early acid.</li></ul>
<h2>Avoid</h2>
<ul><li>Adding tamarind to hard chole at the start. Fix: cook until tender, then add it.</li><li>Seasoning only at the end. Fix: salt during cooking.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook two pots of whole moong. Add lemon juice to one at the start and to the other after tender. Compare softness.</p></div>
<p class="remember">Tender first, tangy later.</p>` },

    { slug: 'pulse-5', num: '8.5', title: 'Pressure Cooking', sub: 'Higher pressure means hotter water and faster softening.',
      body: `<p class="key">A pressure cooker raises the boiling point of water, so pulses soften much faster. Follow your cooker's instructions.</p>
${fig('Pressure cooker', 'Trapped steam raises pressure and temperature.',
  `<path d="M210 70 H390 V170 Q390 185 375 185 H225 Q210 185 210 170 Z" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><rect x="200" y="58" width="200" height="14" rx="4" fill="var(--ink-soft)"/><rect x="290" y="40" width="20" height="18" fill="var(--ink)"/>${T(300, 135, 'Steam: over 100 C')}${T(300, 30, 'Whistle')}`)}
<h2>What's happening</h2>
<ul><li>Higher pressure raises water's boiling point, so cooking is hotter and faster.</li><li>Time depends on type, age, soaking, quantity and the cooker.</li><li>Rajma and chole usually need more whistles than dal.</li><li>Release pressure by the maker's method before opening.</li></ul>
<h2>How to spot it</h2>
<ul><li>Test by pressing a seed. If hard, re-pressure for a few minutes.</li></ul>
<h2>Avoid</h2>
<ul><li>Forcing the lid open. Fix: wait until the pressure drops fully.</li><li>Copying whistle counts blindly. Fix: adjust for age and soaking.</li></ul>
<div class="try"><strong>Try it</strong><p>Pressure cook soaked chole and unsoaked chole for the same time. Note the difference in softness.</p></div>
<p class="remember">Pressure speeds cooking; release it safely.</p>` },

    { slug: 'pulse-6', num: '8.6', title: 'Dal Texture', sub: 'Each dal breaks down at its own pace.',
      body: `<p class="key">Some dals melt into cream. Others hold their shape. Mashing, whisking and blending change the final texture.</p>
${fig('Dals by texture', 'Creamy dals break down; others stay in shape.',
  `${box(50, 50, 220, 70, 'warm')}${T(160, 80, 'Creamy')}${T(160, 105, 'masoor, toor')}${box(330, 50, 220, 70, 'hot')}${T(440, 80, 'Holds shape')}${T(440, 105, 'chana dal, whole urad')}${T(300, 170, 'Whisk or mash to make it smoother')}`)}
<h2>What's happening</h2>
<ul><li>Soft dals release starch and thicken the pot.</li><li>Chana dal and whole urad have firmer cells and stay distinct.</li><li>Whisking or a wooden masher breaks seeds and blends the dal.</li><li>A blender makes it fully smooth, as for soups.</li></ul>
<h2>How to spot it</h2>
<ul><li>Creamy dal clings to a spoon. Shape-holding dal shows separate grains.</li></ul>
<h2>Avoid</h2>
<ul><li>Over-whisking a dal meant to stay whole. Fix: stir gently.</li><li>Dal too thick. Fix: add hot water, then simmer.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook toor dal until soft. Serve half as is and whisk the other half. Compare mouthfeel.</p></div>
<p class="remember">Choose the dal for the texture you want.</p>` },

    { slug: 'pulse-7', num: '8.7', title: 'Foam and Scum', sub: 'Foam is mostly proteins and starch in the water.',
      body: `<p class="key">Pulses release proteins and starch that form foam. Skimming is mainly for looks. Never overfill a pressure cooker.</p>
${fig('Foam rising in a pot', 'Foam can climb and block the vent.',
  `<path d="M200 90 V180 H400 V90" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><circle cx="240" cy="85" r="14" fill="var(--paper)" stroke="var(--ink-soft)"/><circle cx="280" cy="75" r="18" fill="var(--paper)" stroke="var(--ink-soft)"/><circle cx="330" cy="82" r="15" fill="var(--paper)" stroke="var(--ink-soft)"/><circle cx="370" cy="88" r="12" fill="var(--paper)" stroke="var(--ink-soft)"/>${T(300, 40, 'Foam / scum')}${T(300, 140, 'Dal and water')}`)}
<h2>What's happening</h2>
<ul><li>Proteins and starch move into the water and trap bubbles.</li><li>Foam is harmless. Skimming is optional and mainly cosmetic.</li><li>Foaming can spit through the vent of a pressure cooker.</li></ul>
<h2>How to spot it</h2>
<ul><li>Grey-white froth on top during the first boil.</li></ul>
<h2>Avoid</h2>
<ul><li>Filling the cooker past the marked limit, especially with foaming dal. Fix: stay below it.</li><li>Boil-over on an open pot. Fix: lower heat or use a bigger pot.</li></ul>
<div class="try"><strong>Try it</strong><p>Boil rinsed and unrinsed dal side by side. Compare how much foam forms.</p></div>
<p class="remember">Skim if you like; never overfill.</p>` },

    { slug: 'pulse-8', num: '8.8', title: 'Combining Pulses', sub: 'Different pulses cook at different speeds.',
      body: `<p class="key">When pulses differ a lot in cooking time, cook them separately and combine them later.</p>
${fig('Cooking times', 'Fast and slow pulses finish at different times.',
  `<rect x="130" y="45" width="100" height="26" rx="5" fill="var(--veg)" opacity="0.5"/>${T(120, 63, 'Moong dal', 'end')}<rect x="130" y="95" width="230" height="26" rx="5" fill="var(--warm)" opacity="0.5"/>${T(120, 113, 'Toor dal', 'end')}<rect x="130" y="145" width="380" height="26" rx="5" fill="var(--hot)" opacity="0.5"/>${T(120, 163, 'Rajma', 'end')}`)}
<h2>What's happening</h2>
<ul><li>Each pulse softens at its own speed.</li><li>In one pot, fast ones turn mushy while slow ones stay hard.</li><li>Pulses with similar times (moong and masoor dal) can cook together.</li></ul>
<h2>How to spot it</h2>
<ul><li>Mushy dal with hard bits means the times were mismatched.</li></ul>
<h2>Avoid</h2>
<ul><li>Mixing chana dal with moong dal from the start. Fix: cook separately, then combine.</li><li>Losing texture control. Fix: combine at the end and simmer briefly.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook moong dal and chana dal in the same pot, then in separate pots. Compare the texture of each.</p></div>
<p class="remember">Cook apart, combine after.</p>` },

    { slug: 'pulse-9', num: '8.9', title: 'Storing Cooked Pulses', sub: 'Cooked pulses spoil quickly if kept warm.',
      body: `<p class="key">Cool cooked pulses promptly, refrigerate them covered and reheat until piping hot.</p>
${fig('Safe storage', 'Long at room temperature: risky. Fridge or freezer: safe.',
  `${box(50, 55, 150, 70, 'spice')}${T(125, 85, 'Room temp')}${T(125, 108, 'avoid long')}${box(225, 55, 150, 70, 'cool')}${T(300, 85, 'Fridge')}${T(300, 108, 'covered')}${box(400, 55, 150, 70, 'cool')}${T(475, 85, 'Freezer')}${T(475, 108, 'in portions')}`)}
<h2>What's happening</h2>
<ul><li>Moist, starchy foods let bacteria multiply when left warm.</li><li>Cooling fast and keeping cold slows growth.</li><li>Small portions cool quicker, and you thaw only what you need.</li></ul>
<h2>How to spot it</h2>
<ul><li>Sour smell, slimy film or bubbles mean spoilage. Throw it out; do not taste it to test.</li></ul>
<h2>Avoid</h2>
<ul><li>Leaving dal out all day. Fix: refrigerate within a couple of hours.</li><li>Half-warming leftovers. Fix: heat until steaming throughout.</li></ul>
<div class="try"><strong>Try it</strong><p>Divide cooked chole into small containers, label the date and freeze. Reheat one portion fully when needed.</p></div>
<p class="remember">Cool fast, store cold, reheat hot.</p>` },

    { slug: 'pulse-10', num: '8.10', title: 'Recap and Practice', sub: 'Tender is the test of doneness.',
      body: `<p class="key">Hydration, age, variety, heat, acidity and time decide how pulses cook. Tenderness is the doneness test.</p>
${fig('Six levers', 'These factors control pulse cooking.',
  `${box(40, 40, 160, 50, 'cool')}${T(120, 72, 'Hydration')}${box(220, 40, 160, 50, 'warm')}${T(300, 72, 'Age')}${box(400, 40, 160, 50, 'veg')}${T(480, 72, 'Variety')}${box(40, 120, 160, 50, 'hot')}${T(120, 152, 'Heat')}${box(220, 120, 160, 50, 'spice')}${T(300, 152, 'Acidity')}${box(400, 120, 160, 50, 'accent')}${T(480, 152, 'Time')}`)}
<h2>What's happening</h2>
<ul><li>Soaking hydrates; older seeds need longer.</li><li>Each variety softens at its own pace.</li><li>Acid added early slows softening.</li><li>Rajma must be boiled fully.</li></ul>
<h2>How to spot it</h2>
<ul><li>Press a seed: it should mash easily with no hard core.</li></ul>
<h2>Avoid</h2>
<ul><li>Timing by clock alone. Fix: always test for tenderness.</li></ul>
<div class="try"><strong>Try it</strong><p>Soak and cook one pulse (chole) and one lentil (masoor). Compare hydration, time, skin and final texture.</p></div>
<p class="remember">Judge by tenderness, not the clock.</p>` },
  ],
};
