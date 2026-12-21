export default {
  id: 'ch1', n: '1', name: 'Heat', emoji: '🔥', blurb: 'The language of cooking',
  label: 'Chapter 1 · Heat', accent: 'heat',
  cover: 'heat-2',
  pages: [
    { slug: 'heat-1', num: '1.1', title: 'What Is Heat?',
      sub: 'Heat is energy moving from hot to cold.',
      body: `<p class="key">Heat is energy moving from something hotter to something colder. Your flame never touches the food directly. The energy travels through a chain.</p>
<figure class="fig"><svg viewBox="0 0 600 190" role="img" aria-label="Heat chain from flame to pan to oil to onion">
<g font-size="15" text-anchor="middle" fill="var(--paper)">
<rect x="10" y="60" width="110" height="60" rx="10" fill="var(--spice)"/><text x="65" y="96">Flame</text>
<rect x="165" y="60" width="110" height="60" rx="10" fill="var(--hot)"/><text x="220" y="96">Pan</text>
<rect x="320" y="60" width="110" height="60" rx="10" fill="var(--warm)"/><text x="375" y="96" fill="var(--ink)">Oil</text>
<rect x="475" y="60" width="110" height="60" rx="10" fill="var(--veg)"/><text x="530" y="96">Onion</text>
</g>
<g stroke="var(--ink)" stroke-width="2.5" fill="none"><path d="M122 90h40M277 90h40M432 90h40"/></g>
<g fill="var(--ink)"><polygon points="162,84 174,90 162,96"/><polygon points="317,84 329,90 317,96"/><polygon points="472,84 484,90 472,96"/></g>
<text x="300" y="160" text-anchor="middle" font-size="14" fill="var(--ink-soft)">Energy flows hot to cold, step by step</text>
</svg><figcaption>Flame, pan, oil, onion: each step hands energy on.</figcaption></figure>
<h2>What's happening</h2>
<ul><li><strong>Conduction:</strong> direct contact. Pan to onion. Key for frying, tawa roti, paratha.</li><li><strong>Convection:</strong> moving liquid or air. In boiling dal, hot water rises and cool water sinks, so heat circulates.</li><li><strong>Radiation:</strong> heat as invisible waves. You feel it near a hot tawa without touching it.</li><li>That is why the pan matters so much.</li></ul>
<h2>How to spot it</h2>
<ul><li>Hold your hand above a hot tawa: you feel radiation.</li><li>Watch dal boil: you can see convection moving it.</li></ul>
<h2>Avoid</h2>
<ul><li>Thinking the flame cooks the food. Check the pan and the contents too.</li></ul>
<div class="try"><strong>Try it</strong><p>Heat an empty pan for one minute, then add a little oil. Watch how it thins and shimmers. That is energy moving from pan to oil.</p></div>
<p class="remember">Flame, then pan, then oil or water, then food.</p>` },
    { slug: 'heat-2', num: '1.2', title: 'Flame Is Not Temperature',
      sub: 'A bigger flame means more energy per second, not a fixed heat.',
      body: `<p class="key">Turning the flame up adds energy faster. It does not set the food to a fixed temperature. Cooking is heat plus time.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Onion browning at low, medium and high heat over time">
<g font-size="14" fill="var(--ink)"><text x="10" y="40">Low</text><text x="10" y="110">Medium</text><text x="10" y="180">High</text></g>
<g>
<rect x="90" y="20" width="490" height="30" rx="6" fill="var(--warm)" opacity="0.5"/>
<rect x="90" y="90" width="260" height="30" rx="6" fill="var(--warm)"/><rect x="350" y="90" width="110" height="30" rx="6" fill="var(--hot)"/><rect x="460" y="90" width="120" height="30" rx="6" fill="var(--char)"/>
<rect x="90" y="160" width="80" height="30" rx="6" fill="var(--hot)"/><rect x="170" y="160" width="410" height="30" rx="6" fill="var(--char)"/>
</g>
<text x="335" y="40" text-anchor="middle" font-size="12" fill="var(--ink)">slow, gentle softening</text>
<text x="220" y="110" text-anchor="middle" font-size="12" fill="var(--ink)">golden</text>
<text x="520" y="110" text-anchor="middle" font-size="12" fill="var(--paper)">burnt</text>
<text x="375" y="180" text-anchor="middle" font-size="12" fill="var(--paper)">burnt outside, raw inside</text>
<text x="90" y="212" font-size="12" fill="var(--ink-soft)">start</text><text x="580" y="212" text-anchor="end" font-size="12" fill="var(--ink-soft)">time</text>
</svg><figcaption>Same 10 minutes, three very different onions.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Food temperature depends on pan material, thickness, amount of food, water, oil and lid.</li><li>"Medium flame" is a rough instruction, not a temperature.</li><li>High heat browns the outside before the inside softens: burnt outside, raw inside.</li><li>Low heat softens slowly and builds sweetness. Cooking is control of energy over time.</li></ul>
<h2>How to spot it</h2>
<ul><li>Too high: fast browning, smoke, bitter smell.</li><li>Too low: no sizzle, food just sits and turns pale.</li></ul>
<h2>Avoid</h2>
<ul><li>"High is faster so it is better." Match heat to the goal.</li><li>Stopping at 8 minutes because the recipe says so. Look at the food. Your pan, onion and flame differ from the author's.</li></ul>
<div class="try"><strong>Try it</strong><p>Split one sliced onion into three batches. Cook on low, medium and high. Note colour, smell, sound, texture and taste of each.</p></div>
<p class="remember">The food is the final authority, not the clock.</p>` },
    { slug: 'heat-3', num: '1.3', title: 'Pans, Preheating and Thermal Mass',
      sub: 'A pan stores heat like a battery.',
      body: `<p class="key">A heavy pan stores more heat. Adding cold food drains it. Preheat so food meets a hot surface, but do not overheat.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Thin pan versus heavy pan temperature drop">
<text x="150" y="25" text-anchor="middle" font-size="15" fill="var(--ink)">Thin pan</text>
<rect x="50" y="90" width="200" height="12" rx="3" fill="var(--hot)"/>
<rect x="100" y="60" width="100" height="26" rx="4" fill="var(--veg)"/>
<text x="150" y="130" text-anchor="middle" font-size="13" fill="var(--ink)">heats fast, cools fast</text>
<text x="150" y="152" text-anchor="middle" font-size="13" fill="var(--ink-soft)">big drop with cold food</text>
<text x="450" y="25" text-anchor="middle" font-size="15" fill="var(--ink)">Heavy pan</text>
<rect x="350" y="80" width="200" height="30" rx="3" fill="var(--hot)"/>
<rect x="400" y="50" width="100" height="26" rx="4" fill="var(--veg)"/>
<text x="450" y="130" text-anchor="middle" font-size="13" fill="var(--ink)">heats slowly, holds heat</text>
<text x="450" y="152" text-anchor="middle" font-size="13" fill="var(--ink-soft)">small drop with cold food</text>
<line x1="300" y1="20" x2="300" y2="170" stroke="var(--line)"/>
<text x="300" y="205" text-anchor="middle" font-size="13" fill="var(--ink-soft)">Overcrowding drops pan heat: steaming, not browning</text>
</svg><figcaption>Thicker metal holds more stored energy.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>A hot pan hands energy to cold food and gets cooler. The stove must refill it.</li><li>Preheated pan: surface moisture flashes off fast, so potatoes brown. Cold pan: moisture lingers and browning is weak.</li><li>Indian dishes often go high, then medium, then low. High heats the pan and browns. Medium cooks masala. Low develops flavour.</li></ul>
<h2>How to spot it</h2>
<ul><li>A drop of water dances and vanishes on a properly hot pan.</li><li>Crowded food hisses, then goes quiet and wet.</li></ul>
<h2>Avoid</h2>
<ul><li>Dumping all vegetables at once. Cook in batches.</li><li>A pan so hot spices burn. Lower the flame before adding them.</li></ul>
<div class="try"><strong>Try it</strong><p>Roast potato cubes in a cold pan, then in a preheated pan. Compare browning and sound.</p></div>
<p class="remember">Preheat for browning, but never past smoking.</p>` },
    { slug: 'heat-4', num: '1.4', title: 'Reading Heat Without a Thermometer',
      sub: 'Your senses and the water in food tell you the heat.',
      body: `<p class="key">Water in food limits its temperature. While water is leaving, food stays near boiling. When it is mostly gone, the food can get much hotter and brown.</p>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Onion stages as water leaves">
<g font-size="13" text-anchor="middle" fill="var(--ink)">
<circle cx="70" cy="80" r="38" fill="var(--paper)" stroke="var(--ink)"/><text x="70" y="140">Raw</text><text x="70" y="158" font-size="12" fill="var(--ink-soft)">lots of water</text>
<circle cx="200" cy="80" r="38" fill="var(--card)" stroke="var(--ink)"/><text x="200" y="140">Sizzling</text><text x="200" y="158" font-size="12" fill="var(--ink-soft)">water to steam</text>
<circle cx="330" cy="80" r="38" fill="var(--warm)"/><text x="330" y="140">Soft</text><text x="330" y="158" font-size="12" fill="var(--ink-soft)">less moisture</text>
<circle cx="460" cy="80" r="38" fill="var(--hot)"/><text x="460" y="140">Browning</text><text x="460" y="158" font-size="12" fill="var(--ink-soft)">surface gets hot</text>
<circle cx="565" cy="80" r="26" fill="var(--char)"/><text x="565" y="128">Burnt</text>
</g>
<path d="M110 80h50M240 80h50M370 80h50M500 80h35" stroke="var(--ink)" stroke-width="2"/>
</svg><figcaption>As water leaves, temperature climbs.</figcaption></figure>
<h2>What's happening</h2>
<ul><li>Low heat: gentle bubbles, slow sizzle, slow softening.</li><li>Medium: steady sizzle, steady evaporation, onions slowly colouring.</li><li>High: loud sizzle, fast evaporation, quick browning.</li><li>Use eyes, ears, nose, touch and taste together. One clue alone misleads.</li></ul>
<h2>How to spot it</h2>
<ul><li>Sound: loud hiss means water is boiling off. Quieter means it is mostly gone.</li><li>Smell: raw garlic, then cooked, then browned, then burnt. Each is different.</li></ul>
<h2>Avoid</h2>
<ul><li>Ignoring a sudden quiet pan. Dry food heats fast, so stir or add a splash of water.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook sliced onions in a little oil. Note when the sound changes, when they soften, and when colour starts. Then try adding a splash of water.</p></div>
<p class="remember">Heat + moisture + time = transformation.</p>` },
  ],
};
