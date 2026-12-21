const CH = {
  id: 'ch3', n: '3', name: 'Oils & Fats', emoji: '🫒', blurb: 'Heat, flavour & browning',
  label: 'Chapter 3 · Oils & Fats', accent: 'oil',
  cover: 'oil-2',
  pages: [
    { slug: 'oil-1', num: '3.1', title: 'What Oil Does',
      sub: 'Oil moves heat, makes things crisp, and carries flavour.',
      body: `
<p class="key">Water can't get hotter than about 100°C. Oil can. That is why oil browns and crisps food and boiling can't.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Bars: boiling water tops out near 100 degrees, hot oil reaches 180 degrees or more">
<text x="20" y="30" font-size="15" fill="var(--ink)">Highest temperature the liquid can reach</text>
<rect x="20" y="60" width="520" height="40" rx="6" fill="var(--card)" stroke="var(--line)"/>
<rect x="20" y="60" width="190" height="40" rx="6" fill="var(--cool)"/>
<text x="30" y="86" font-size="14" fill="var(--ink)">Water ~100°C (boils)</text>
<rect x="20" y="130" width="520" height="40" rx="6" fill="var(--card)" stroke="var(--line)"/>
<rect x="20" y="130" width="450" height="40" rx="6" fill="var(--hot)"/>
<text x="30" y="156" font-size="14" fill="var(--ink)">Oil 150–190°C+ (frying)</text>
<text x="20" y="205" font-size="13" fill="var(--ink-soft)">Above 100°C surfaces dry out and brown.</text>
</svg><figcaption>Boiling water stays near 100°C; oil keeps climbing.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Oil does not mix with water. It forms a layer around food, so heat spreads evenly and food sticks less.</li>
<li>Frying crisps in steps: surface water turns to steam, steam escapes, the surface dries, then it browns. Result: crisp outside, soft inside.</li>
<li>Oil carries flavour. Many spice aromas dissolve in fat, not water. That is why tadka works.</li>
<li>Same potato, three textures: boiled (soft), pan-fried (browned edges), deep-fried (crisp shell).</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Sound: a lively sizzle means water is leaving as steam. Silence means the oil is too cool.</li>
<li>Sight: a dry, golden surface means the crisping stage has arrived.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Too little oil in aloo sabzi: spices burn and potatoes stick. Use enough to coat the pan.</li>
<li>Thinking more oil means less sticking. Correct heat and timing matter more.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Cook one potato in water and one in a little hot oil. Compare sound, colour, smell and texture.</p></div>
<p class="remember">Choose oil for the texture you want, not just the amount a recipe says.</p>` },

    { slug: 'oil-2', num: '3.2', title: 'Oil Temperature',
      sub: 'Judge oil by what it is doing, not by seconds.',
      body: `
<p class="key">"Heat oil for 30 seconds" is a poor instruction. Watch, listen and smell instead.</p>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Three stages of oil: cold, shimmering and ready, smoking and too hot">
<rect x="20" y="40" width="170" height="90" rx="8" fill="var(--cool)"/>
<text x="105" y="80" font-size="15" text-anchor="middle" fill="var(--ink)">Cold</text>
<text x="105" y="104" font-size="13" text-anchor="middle" fill="var(--ink)">still, no ripples</text>
<rect x="215" y="40" width="170" height="90" rx="8" fill="var(--warm)"/>
<text x="300" y="80" font-size="15" text-anchor="middle" fill="var(--ink)">Shimmering</text>
<text x="300" y="104" font-size="13" text-anchor="middle" fill="var(--ink)">ready to use</text>
<rect x="410" y="40" width="170" height="90" rx="8" fill="var(--char)"/>
<text x="495" y="80" font-size="15" text-anchor="middle" fill="var(--paper)">Smoking</text>
<text x="495" y="104" font-size="13" text-anchor="middle" fill="var(--paper)">too hot, bitter</text>
<text x="20" y="170" font-size="14" fill="var(--ink-soft)">Shimmer is not smoke.</text>
</svg><figcaption>Aim for the middle stage.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Every method has its own range: gentle sauté is lower, deep frying is about 160–190°C.</li>
<li>Smoke point is where oil starts to break down and smoke. It is a limit, not a target.</li>
<li>Spices burn fast in oil that is too hot. Have everything ready before the tadka.</li>
<li>Adding food cools the oil. Let it recover before adding more.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Sight: oil looks thinner and shimmers, with faint ripples.</li>
<li>Cumin test: it sizzles at once and turns fragrant when ready. Nothing happens if oil is cold. It darkens in seconds if too hot.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Waiting until oil smokes. Take it off the heat and let it settle.</li>
<li>Dumping in all the food at once. Add in batches so the oil stays hot.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Heat a little oil. Drop in one cumin seed at three stages: cold, warm, shimmering. Note the sound and aroma at each.</p></div>
<p class="remember">Ask "what is the oil doing now?" not "how long has it heated?"</p>` },

    { slug: 'oil-3', num: '3.3', title: 'Oil, Water & Splatter',
      sub: 'Why wet food makes hot oil spit.',
      body: `
<p class="key">Water in hot oil turns to steam instantly and throws oil out. Dry the food first.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="A water drop sinks under hot oil and bursts into steam, flinging oil out">
<rect x="150" y="130" width="300" height="70" rx="8" fill="var(--warm)"/>
<text x="300" y="190" font-size="14" text-anchor="middle" fill="var(--ink)">hot oil ~180°C</text>
<circle cx="300" cy="150" r="12" fill="var(--cool)"/>
<text x="300" y="120" font-size="14" text-anchor="middle" fill="var(--ink)">water drop sinks</text>
<path d="M270 100 L240 60 M300 95 L300 55 M330 100 L360 60" stroke="var(--hot)" stroke-width="3" fill="none"/>
<text x="300" y="35" font-size="14" text-anchor="middle" fill="var(--ink)">steam bursts, oil flies</text>
</svg><figcaption>Water is heavier than oil, sinks, and flashes to steam.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Water sinks below the oil and boils in an instant. Steam expands hard and pushes oil out.</li>
<li>Wet food can cool the oil overall yet still splatter, because the bursts are local.</li>
<li>Dry spices splatter far less than wet ones like washed curry leaves or chopped tomato.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Loud crackling and popping the moment food hits the oil.</li>
<li>Oil temperature drops, then slowly recovers.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Wet curry leaves or damp veg in hot oil: pat dry first.</li>
<li>Adding water-heavy food all at once: add gradually, with a lid ready.</li>
<li>Pouring water on an oil fire. Never. Cover the pan and turn off the heat.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Add dry curry leaves to warm oil, then a few that are damp (stand back, lid ready). Compare the splatter.</p></div>
<p class="remember">Dry the food, lower the heat, add gently.</p>` },

    { slug: 'oil-4', num: '3.4', title: 'Types of Fats',
      sub: 'Oil vs fat, saturated vs unsaturated, refined vs unrefined.',
      body: `
<p class="key">Fats differ in structure, flavour and processing. Solid or liquid alone does not tell you if a fat is "good".</p>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Straight saturated chains pack tight and are solid; kinked unsaturated chains pack loosely and are liquid">
<text x="150" y="30" font-size="15" text-anchor="middle" fill="var(--ink)">Saturated</text>
<g stroke="var(--hot)" stroke-width="4" fill="none"><polyline points="60,60 240,60"/><polyline points="60,85 240,85"/><polyline points="60,110 240,110"/></g>
<text x="150" y="150" font-size="13" text-anchor="middle" fill="var(--ink)">straight, packed: solid (ghee, butter)</text>
<text x="450" y="30" font-size="15" text-anchor="middle" fill="var(--ink)">Unsaturated</text>
<g stroke="var(--veg)" stroke-width="4" fill="none"><polyline points="360,60 400,60 420,80 450,50 480,60 540,60"/><polyline points="360,100 410,100 430,120 460,90 490,100 540,100"/></g>
<text x="450" y="150" font-size="13" text-anchor="middle" fill="var(--ink)">kinked, loose: liquid (most oils)</text>
</svg><figcaption>Bent chains cannot pack tightly.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Saturated fats have straight chains, so they pack tight and tend to be solid (ghee, butter). Unsaturated ones have kinks and stay liquid (most plant oils).</li>
<li>Coconut oil is plant-based yet semi-solid and high in saturated fat. Looks can mislead.</li>
<li>Refined oils are filtered and neutral in flavour. Unrefined oils (mustard, cold-pressed sesame) keep their aroma.</li>
<li>Fat is an ingredient. Dal with ghee, mustard oil or sesame oil tastes different each time.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Smell: refined oil is nearly odourless; mustard oil is sharp and pungent.</li>
<li>Touch: at room temperature, ghee and coconut oil are semi-solid.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Judging health by smoke point or label alone. Use a suitable fat, don't overheat it, don't reuse it endlessly.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Make two small batches of plain dal tadka, one with neutral oil and one with ghee. Taste side by side.</p></div>
<p class="remember">Fat is an ingredient, not just a cooking medium.</p>` },

    { slug: 'oil-5', num: '3.5', title: 'Indian Cooking Oils',
      sub: 'Neutral versus aromatic oils, and what each is for.',
      body: `
<p class="key">Neutral oils stay in the background. Aromatic oils become part of the dish's flavour.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Scale from neutral to strongly flavoured oils">
<line x1="40" y1="90" x2="560" y2="90" stroke="var(--ink)" stroke-width="3"/>
<circle cx="70" cy="90" r="9" fill="var(--warm)"/><text x="70" y="125" font-size="13" text-anchor="middle" fill="var(--ink)">Sunflower</text><text x="70" y="143" font-size="13" text-anchor="middle" fill="var(--ink)">Rice bran</text>
<circle cx="230" cy="90" r="9" fill="var(--warm)"/><text x="230" y="125" font-size="13" text-anchor="middle" fill="var(--ink)">Soybean</text><text x="230" y="143" font-size="13" text-anchor="middle" fill="var(--ink)">Groundnut</text>
<circle cx="390" cy="90" r="9" fill="var(--hot)"/><text x="390" y="125" font-size="13" text-anchor="middle" fill="var(--ink)">Ghee</text><text x="390" y="143" font-size="13" text-anchor="middle" fill="var(--ink)">Coconut</text>
<circle cx="535" cy="90" r="9" fill="var(--spice)"/><text x="535" y="125" font-size="13" text-anchor="middle" fill="var(--ink)">Mustard</text><text x="535" y="143" font-size="13" text-anchor="middle" fill="var(--ink)">Sesame</text>
<text x="40" y="60" font-size="14" fill="var(--ink)">Neutral</text><text x="560" y="60" font-size="14" text-anchor="end" fill="var(--ink)">Strong flavour</text>
</svg><figcaption>Left: background oils. Right: flavour oils.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Sunflower, soybean, rice bran, refined groundnut: mild, good for everyday sautéing and frying.</li>
<li>Mustard oil: sharp and pungent. Traditional in Bengali and north Indian pickles and sabzis.</li>
<li>Sesame and coconut oil: nutty or sweet, common in southern dishes.</li>
<li>Ghee: nutty, rich, great for dal and finishing.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Smell the raw oil. A strong smell means it will show in the dish.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Assuming one bottle is "healthiest". Sensible amounts and variety matter more.</li>
<li>Reusing oil until it darkens, smokes early or smells off. Strain, store sealed, and discard it then.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Smell three oils from your kitchen. Then cook the same dal with two of them and compare.</p></div>
<p class="remember">Pick the oil for its flavour as well as its heat.</p>` },

    { slug: 'oil-6', num: '3.6', title: 'Why Tadka Works',
      sub: 'Hot oil pulls flavour out of spices and spreads it through the dish.',
      body: `
<p class="key">Tadka is controlled extraction. Spice aromas dissolve into hot fat, which then carries them into the whole dish.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Tadka order: mustard seeds, cumin, hing, then powders">
<rect x="20" y="70" width="120" height="60" rx="8" fill="var(--warm)"/><text x="80" y="105" font-size="14" text-anchor="middle" fill="var(--ink)">Mustard</text>
<rect x="165" y="70" width="120" height="60" rx="8" fill="var(--warm)"/><text x="225" y="105" font-size="14" text-anchor="middle" fill="var(--ink)">Cumin</text>
<rect x="310" y="70" width="120" height="60" rx="8" fill="var(--hot)"/><text x="370" y="105" font-size="14" text-anchor="middle" fill="var(--ink)">Hing</text>
<rect x="455" y="70" width="125" height="60" rx="8" fill="var(--spice)"/><text x="517" y="105" font-size="14" text-anchor="middle" fill="var(--ink)">Powders</text>
<path d="M140 100 L165 100 M285 100 L310 100 M430 100 L455 100" stroke="var(--ink)" stroke-width="3"/>
<text x="20" y="170" font-size="14" fill="var(--ink)">Tough seeds first, delicate spices last.</text>
<text x="20" y="195" font-size="13" fill="var(--ink-soft)">Blooming is covered in Chapter 5.</text>
</svg><figcaption>Rough order; ground spices burn fastest.</figcaption></figure>
<figure class="fig"><img src="../assets/img/oil4-fig1.jpg" alt="Cumin, dried red chillies and curry leaves cooking in hot oil in a pan"><figcaption>Whole spices bloom in hot oil.</figcaption></figure>
<figure class="fig"><img src="../assets/img/oil4-fig3.jpg" alt="Cumin seeds dropped into shimmering oil in a steel pan"><figcaption>Cumin hits shimmering oil and fizzes.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Many spice flavour compounds dissolve in fat, not water. Cumin in oil tastes different from cumin boiled in dal.</li>
<li>Whole spices need real heat to bloom. Chilli powder, turmeric and hing need only brief contact.</li>
<li>Mustard seeds pop and cumin darkens and smells nutty when ready. Garlic turns golden, then burns suddenly.</li>
<li>Poured over dal, the oil spreads the flavour evenly.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Smell is the best signal: nutty and fragrant is ready; sharp and acrid is burnt.</li>
<li>Colour: cumin goes golden-brown; garlic goes pale gold.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Burnt, bitter spices: prepare everything first and move on at the first aroma.</li>
<li>Powder in very hot oil: lower the heat first.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Split plain dal in two. Stir raw cumin into one. Pour cumin bloomed in hot oil over the other. Compare.</p></div>
<p class="remember">Cook until fragrant, not for a fixed number of seconds.</p>` },

    { slug: 'oil-7', num: '3.7', title: 'Oil, Water & Creamy Gravy',
      sub: 'Why some curries split and others turn smooth.',
      body: `
<p class="key">Oil and water don't mix. A smooth gravy is oil broken into tiny droplets and held in place.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Left: large oil blobs floating on water. Right: tiny oil droplets spread through gravy">
<rect x="20" y="40" width="260" height="140" rx="8" fill="var(--cool)"/>
<ellipse cx="90" cy="70" rx="50" ry="14" fill="var(--warm)"/><ellipse cx="200" cy="95" rx="45" ry="12" fill="var(--warm)"/>
<text x="150" y="30" font-size="14" text-anchor="middle" fill="var(--ink)">Split: oil floats</text>
<rect x="320" y="40" width="260" height="140" rx="8" fill="var(--hot)"/>
<g fill="var(--warm)"><circle cx="360" cy="70" r="4"/><circle cx="410" cy="100" r="4"/><circle cx="460" cy="65" r="4"/><circle cx="510" cy="120" r="4"/><circle cx="380" cy="140" r="4"/><circle cx="450" cy="150" r="4"/><circle cx="540" cy="80" r="4"/></g>
<text x="450" y="30" font-size="14" text-anchor="middle" fill="var(--ink)">Emulsion: creamy</text>
</svg><figcaption>Same fat, different structure.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Plain oil and water separate, so a curry can look oily on top.</li>
<li>Blending, whisking or grinding breaks oil into tiny droplets. This is an emulsion.</li>
<li>Onions, tomatoes, nuts and dairy hold the droplets apart. That is why blended gravies look smooth.</li>
<li>Creamy is not the same as oily. Creaminess comes from tiny droplets and fine particles, not from lots of fat.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Oil pooling on top of the gravy means it has separated.</li>
<li>Even colour and a velvety texture means it is emulsified.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Fixing a greasy curry by adding water. It only hides the oil for a moment; skim off the extra instead.</li>
<li>Believing oil must always separate before the masala is ready. Judge by smell and thickness.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Shake oil and water in a jar. Watch it split. Repeat with a spoon of blended onion paste added.</p></div>
<p class="remember">Smooth gravy is about structure, not more fat.</p>` },

    { slug: 'oil-8', num: '3.8', title: 'Fat, Heat & Browning',
      sub: 'Oil helps food go above 100°C, where flavour builds.',
      body: `
<p class="key">Boiling cooks food but doesn't brown it. Oil lets the surface go hotter and dry out, so browning starts. (Covered in depth in Chapter 6.)</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Boiled potato stays pale, pan-cooked potato turns golden, over-cooked turns dark">
<circle cx="110" cy="90" r="45" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>
<circle cx="300" cy="90" r="45" fill="var(--warm)" stroke="var(--ink)" stroke-width="3"/>
<circle cx="490" cy="90" r="45" fill="var(--char)" stroke="var(--ink)" stroke-width="3"/>
<text x="110" y="170" font-size="14" text-anchor="middle" fill="var(--ink)">Boiled</text><text x="110" y="190" font-size="13" text-anchor="middle" fill="var(--ink-soft)">soft, pale</text>
<text x="300" y="170" font-size="14" text-anchor="middle" fill="var(--ink)">Pan-cooked</text><text x="300" y="190" font-size="13" text-anchor="middle" fill="var(--ink-soft)">golden, rich</text>
<text x="490" y="170" font-size="14" text-anchor="middle" fill="var(--ink)">Burnt</text><text x="490" y="190" font-size="13" text-anchor="middle" fill="var(--ink-soft)">bitter</text>
</svg><figcaption>Same potato, three environments.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Water holds food near 100°C, so no browning. Oil can go higher, and a dry hot surface browns.</li>
<li>Onions in oil turn sweet, savoury and roasted, with no added sugar.</li>
<li>Onions steam and stay pale if the pan is crowded or too cool. Use a wider pan or cook in batches.</li>
<li>Gravy stages: soften onion, brown it, add tomato and spices, add water, simmer to thicken.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Colour goes pale, golden, then brown. Smell turns sweet and roasted.</li>
<li>Sound: a steady sizzle, not wet bubbling.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Cranking the flame to brown faster: it burns. Reduce moisture and stir.</li>
<li>Confusing browned with cooked. A browned aloo can still be raw inside.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Cook equal potato cubes three ways: boiled, pan-fried in a little oil, and shallow-fried. Compare colour and taste.</p></div>
<p class="remember">Browning and doneness are two separate things.</p>` },

    { slug: 'oil-9', num: '3.9', title: 'Ghee, Butter & Dairy Fats',
      sub: 'Removing water and milk solids changes how a fat cooks.',
      body: `
<p class="key">Ghee is butter with the water and milk solids cooked out. That makes it stable and nutty.</p>
<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="Butter is fat plus water plus milk solids; ghee is almost pure fat">
<rect x="40" y="50" width="200" height="110" rx="8" fill="var(--card)" stroke="var(--ink)"/>
<rect x="40" y="50" width="160" height="110" rx="8" fill="var(--warm)"/>
<rect x="200" y="50" width="40" height="55" fill="var(--cool)"/><rect x="200" y="105" width="40" height="55" fill="var(--hot)"/>
<text x="140" y="190" font-size="14" text-anchor="middle" fill="var(--ink)">Butter: fat + water + solids</text>
<path d="M265 105 L335 105" stroke="var(--ink)" stroke-width="3"/><text x="300" y="95" font-size="13" text-anchor="middle" fill="var(--ink)">simmer</text>
<rect x="360" y="50" width="200" height="110" rx="8" fill="var(--warm)"/>
<text x="460" y="190" font-size="14" text-anchor="middle" fill="var(--ink)">Ghee: almost pure fat</text>
</svg><figcaption>Cooking removes the water and the milk solids.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Butter foams as its water boils off. Then the milk solids brown and soon burn.</li>
<li>Ghee has no water or solids, so it doesn't foam and tolerates more heat.</li>
<li>Its nutty smell comes from the milk solids browning while ghee is made. That is why a little ghee transforms dal.</li>
<li>Milk and yogurt are fat, water and protein together. Malai is the skin that forms on heated milk. Overheated curd can split.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Butter: foam settles and turns light brown (nutty stage); the next stage is burnt.</li>
<li>Ghee: clear and fragrant.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Butter at high heat for tadka: use ghee or oil.</li>
<li>Drowning dal in ghee: a spoonful is enough. More fat is not always better.</li>
<li>Calling ghee magically healthy or unhealthy. It is a rich fat: enjoy moderate amounts within the whole diet.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Heat a spoon of butter and a spoon of ghee in two small pans. Watch the foam, colour and smell.</p></div>
<p class="remember">Ghee is not stronger butter. It is butter with the water and solids removed.</p>` },

    { slug: 'oil-10', num: '3.10', title: 'Choosing the Right Fat',
      sub: 'A simple way to pick a fat for any job.',
      body: `
<p class="key">Start with the cooking job, then ask: do I want the fat's flavour?</p>
<figure class="fig"><svg viewBox="0 0 600 230" role="img" aria-label="Decision flow: what job, do I want fat flavour, then neutral oil or aromatic fat">
<rect x="20" y="30" width="150" height="50" rx="8" fill="var(--card)" stroke="var(--ink)"/><text x="95" y="60" font-size="14" text-anchor="middle" fill="var(--ink)">1. What job?</text>
<rect x="215" y="30" width="190" height="50" rx="8" fill="var(--card)" stroke="var(--ink)"/><text x="310" y="60" font-size="14" text-anchor="middle" fill="var(--ink)">2. Want its flavour?</text>
<path d="M170 55 L215 55 M405 55 L435 55" stroke="var(--ink)" stroke-width="3"/>
<rect x="435" y="10" width="150" height="40" rx="8" fill="var(--warm)"/><text x="510" y="36" font-size="14" text-anchor="middle" fill="var(--ink)">No: neutral oil</text>
<rect x="435" y="60" width="150" height="40" rx="8" fill="var(--hot)"/><text x="510" y="86" font-size="14" text-anchor="middle" fill="var(--ink)">Yes: ghee, etc.</text>
<text x="20" y="150" font-size="14" fill="var(--ink)">Deep fry: stable neutral oil, hold the temperature.</text>
<text x="20" y="178" font-size="14" fill="var(--ink)">Finishing and tadka: ghee or aromatic oil.</text>
<text x="20" y="206" font-size="14" fill="var(--ink)">Everyday sabzi: neutral oil.</text>
</svg><figcaption>Job first, flavour second.</figcaption></figure>
<h2>What's happening</h2>
<ul>
<li>Tadka and jeera rice: pick the aroma you want (ghee, mustard, sesame).</li>
<li>Sabzi and sautéing: neutral oil lets the vegetables lead; use aromatic oil when the dish expects it.</li>
<li>Deep frying needs a stable temperature. Add food, oil drops, let it recover.</li>
<li>Amount depends on the job: enough to coat and carry spices, not so much the dish turns greasy.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Too little: sticking, burnt spices, dry taste.</li>
<li>Too much: pooled oil and heavy mouthfeel.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Cutting oil to the bare minimum. Use the minimum that does the job.</li>
<li>Reusing fry oil that is dark, foamy or smells off. Strain it, and store sealed away from heat and light.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Cook the same sabzi twice, once in neutral oil and once in mustard oil. Which would you repeat?</p></div>
<p class="remember">Match the fat to the job and to the flavour you want.</p>` },
  ],
};
const HOW = {"oil-1":[["Choose your texture: boil for soft, shallow-fry for browned edges, deep-fry for crisp shell.","Dry the food well first.","Heat the oil until it shimmers, then add food.","Keep the heat steady; do not stir constantly.","Drain on paper or a rack; steam in a closed container softens the crust."],[["Aloo (boiled)","10–15 min in water, soft and mild"],["Aloo (shallow-fry)","2 tbsp oil, medium-high, 8–10 min with turning"],["Aloo (deep-fried, fries or vada)","170–180°C oil, 4–6 min until golden"],["Tadka","1–2 tbsp ghee or oil to carry spice flavour into dal"]]],"oil-2":[["Heat the pan dry for 1–2 min, then add oil.","Wait 15–30 s until the oil flows thinly and shimmers; a light haze is the upper limit.","Test: drop in one cumin seed or a drop of batter. A fast steady sizzle is right.","Add food in small batches; the oil temperature will drop 10–20°C.","Let the oil return to a steady sizzle before the next batch.","If the oil smokes heavily, switch off, cool and start again."],[["Tadka","cumin seeds sizzle in 2–3 s; 160–180°C"],["Pakora, puri","170–180°C; batter rises in 3–5 s"],["Samosa, kachori","medium-low oil about 150–160°C; 12–15 min, so pastry cooks through"],["Shallow fry","medium-high, oil just shimmering"]]],"oil-3":[["Dry washed food: spread on a cloth for 10–15 min, or pat with paper.","Dry curry leaves, cut chillies and tomato; put them in last.","Keep a lid or splatter guard nearby, and add wet things away from you.","Lower the flame before adding anything wet.","Add wet food slowly, with the lid ajar, to let steam out."],[["Curry leaves in tadka","pat dry, add at arm length, step back"],["Batter pakoras","drop gently from near the oil surface, not from height"],["Tomato in masala","add after onion, lower flame, lid ajar"],["Fish or paneer","pat dry with towel before it touches oil"]]],"oil-4":[["Match the fat to the job (high heat, low heat, flavour).","Use stable fats for frying: refined oils, ghee. Use cold-pressed oils at lower heat.","Store oils sealed, away from light and heat; ghee with a clean dry spoon.","Use a little of an aromatic fat at the end for flavour.","Do not reuse deep-frying oil more than 2–3 times, and strain between uses."],[["Ghee","dal tadka, rice, sweets, parathas"],["Mustard oil","heat until it just smokes to mellow the raw bite, then cool slightly (pickles, sabzi, Bengali dishes)"],["Refined oil","everyday frying and sautéing"],["Coconut oil","south Indian sabzi, thoran, tadka"]]],"oil-5":[["Start with neutral oil for everyday sabzi and frying.","Use mustard oil when the dish needs pungency: heat until it just smokes, cool 20–30 s, then add spices.","Use sesame or coconut oil for tadka and chutney in south Indian dishes.","Use ghee at the end for dal, khichdi and parathas.","Mix: oil for browning, a spoon of ghee at the end gives both."],[["Aloo gobi","neutral oil, 2–3 tbsp for 500 g veg"],["Aloo bharta, achar","mustard oil, smoked then cooled"],["Sambar tadka","sesame or coconut oil, mustard seeds, curry leaves"],["Dal fry","oil for onion-tomato, ghee tadka on top"]]],"oil-6":[["Have everything ready before heating: spices, curry leaves, chopped garlic, the dal.","Heat 1–2 tbsp ghee or oil on medium-high until a cumin seed sizzles at once.","Add whole spices in order: mustard seeds (pop), cumin (10–15 s), then dried chillies, hing (2–3 s).","Add garlic last and stir for 20–40 s until just golden.","Take the pan off heat before powders; chilli powder needs 5–10 s only.","Pour over the dal at once; it will sizzle."],[["Dal tadka","1 tbsp ghee, cumin 15 s, garlic 30 s, red chilli, pour"],["Sambar","oil, mustard seeds till they pop, curry leaves, hing, pour"],["Raita","ghee, cumin, hing, off heat, pour on curd"],["Khichdi","ghee, cumin, ginger, add rice"]]],"oil-7":[["Cook onions and tomatoes until soft and the oil begins to separate.","Blend or grind to a smooth paste; a blender breaks oil into droplets.","Return to the pan on medium-low; add a little warm water, not cold.","Stir in cream, cashew paste, or yogurt (whisked, on low heat) to hold the droplets.","Simmer 5–8 min, stirring, until it is creamy; do not boil hard after dairy."],[["Butter paneer / makhani","cashew paste plus cream, simmer 5–8 min on low"],["Korma","fried onion paste plus whisked yogurt, low heat, stir constantly"],["Palak paneer","blend greens, add cream at the end"],["Split gravy","whisk off heat with a splash of warm water, or blend for 10 s"]]],"oil-8":[["Use enough oil: 2–3 tbsp for 2 big onions.","Use a wide pan so steam can escape.","Start medium-high 3–4 min, then medium, stir every 1–2 min.","Brown the onions in stages: translucent, golden, deep brown.","Add tomato and spices only after the onion has the colour you want.","Add a splash of water when it catches, then continue."],[["Onion for sabzi","golden, 10–12 min"],["Onion for gravy","golden to light brown, 15–20 min"],["Birista (fried onions)","20–25 min, 160–170°C oil, drain on paper to crisp"],["Tomato after onion","5–8 min until oil separates"]]],"oil-9":[["Use ghee for tadka, parathas, halwa and browning; its smoke point is about 250°C, higher than butter (about 150°C).","Use butter at medium to low heat for taste: pav bhaji, naan, toast.","To make ghee: melt unsalted butter on low, simmer 15–20 min until it stops foaming and turns golden with a nutty smell, strain.","For curd gravies: whisk first, keep the heat low, add last.","Store ghee airtight, cool and dry, with a clean spoon."],[["Home ghee","1 kg butter gives about 750 g ghee; stop before dark brown specks"],["Paratha","1 tsp ghee per side on medium tawa"],["Pav bhaji","butter at medium heat, with a drop of oil to stop burning"],["Kadhi, raita","whisk the curd, add on low heat to avoid splitting"]]],"oil-10":[["Name the job: tadka, sabzi, deep frying, baking, pickle.","Ask if you want the fat flavour (ghee, mustard, sesame) or none (neutral).","Check the heat: deep frying needs 170–190°C, so a stable oil.","Measure the amount: tadka 1–2 tbsp, sabzi 1–2 tbsp per 500 g, shallow fry 3–4 tbsp, deep fry enough for 3–4 cm depth.","Adjust: reduce if greasy, add a teaspoon if food sticks."],[["Dal tadka","1 tbsp ghee"],["Sabzi (500 g)","1–2 tbsp neutral oil"],["Shallow fry cutlets, tikki","3–4 tbsp, medium-high"],["Pakoras, puri","3–4 cm oil in kadhai, 170–180°C"],["Achar","mustard oil, smoked then cooled"]]]};
for (const p of CH.pages) {
  const h = HOW[p.slug]; if (!h) continue;
  const i = p.body.indexOf('<h2>', p.body.indexOf('<h2>') + 4);
  p.body = p.body.slice(0, i) + `<h2>How to achieve it</h2><ol class="how">${h[0].map(x => `<li>${x}</li>`).join('')}</ol><ul class="how-ex">${h[1].map(([k, v]) => `<li><strong>${k}</strong> — ${v}</li>`).join('')}</ul>` + p.body.slice(i);
}
export default CH;
