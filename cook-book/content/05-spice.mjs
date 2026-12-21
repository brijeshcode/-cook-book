const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const tx = (x, y, lines, size = 14, anchor = 'middle', weight = 400) =>
  lines.map((l, i) => `<text x="${x}" y="${y + i * (size + 3)}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="var(--ink)">${esc(l)}</text>`).join('');
// flow: row of boxes with arrows. items: [colorVar, [lines]]
const flow = (aria, items, cap) => {
  const n = items.length, gap = items.length > 3 ? 20 : 24, w = (560 - gap * (n - 1)) / n, h = 110, y = 60;
  let s = '';
  items.forEach(([c, lines], i) => {
    const x = 20 + i * (w + gap);
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" fill-opacity="0.28" stroke="${c}" stroke-width="2"/>`;
    s += tx(x + w / 2, y + 50 - (lines.length - 1) * 9, lines, n > 3 ? 12 : 14);
    if (i < n - 1) s += `<polygon points="${x + w + 4},${y + 48} ${x + w + gap - 4},${y + 55} ${x + w + 4},${y + 62}" fill="var(--ink-soft)"/>`;
  });
  return `<figure class="fig"><svg viewBox="0 0 600 230" role="img" aria-label="${aria}">${s}</svg><figcaption>${cap}</figcaption></figure>`;
};
// cols: side-by-side cards. items: [colorVar, heading, [lines]]
const cols = (aria, items, cap) => {
  const n = items.length, gap = 16, w = (560 - gap * (n - 1)) / n;
  let s = '';
  items.forEach(([c, h, lines], i) => {
    const x = 20 + i * (w + gap);
    s += `<rect x="${x}" y="20" width="${w}" height="200" rx="10" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="2"/>`;
    s += tx(x + w / 2, 50, [h], 15, 'middle', 700);
    s += tx(x + w / 2, 90, lines, 13);
  });
  return `<figure class="fig"><svg viewBox="0 0 600 240" role="img" aria-label="${aria}">${s}</svg><figcaption>${cap}</figcaption></figure>`;
};
// scale: three zones bar (too little / right / too much)
const scale = (aria, labels, cap) => {
  const cs = ['--cool', '--warm', '--char'];
  let s = '';
  labels.forEach((l, i) => {
    const cx = 20 + i * 187 + 93;
    s += `<rect x="${20 + i * 187}" y="70" width="186" height="60" fill="var(${cs[i]})" fill-opacity="0.4" stroke="var(${cs[i]})" stroke-width="2"/>`;
    s += tx(cx, 106, l[0], 15, 'middle', 700);
    s += tx(cx, 158, l[1], 13);
  });
  s += tx(300, 45, ['Heat and time  →'], 14);
  return `<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="${aria}">${s}</svg><figcaption>${cap}</figcaption></figure>`;
};
const H = 'var(--hot)', W = 'var(--warm)', C = 'var(--cool)', K = 'var(--char)', V = 'var(--veg)', S = 'var(--spice)';

export default {
  id: 'ch5', n: '5', name: 'Spices', emoji: '🌶️', blurb: 'What each spice contributes',
  label: 'Chapter 5 · Spices', accent: 'spice',
  cover: 'spice-3',
  pages: [
    { slug: 'spice-1', num: '5.1', title: 'Spice Meets Hot Oil',
      sub: 'Oil pulls aroma out of a spice and carries it through the dish.',
      body: `<p class="key">Many spice aromas dissolve in fat, not water. Hot oil pulls them out and spreads them through the food. This is why tadka works.</p>
${flow('Cumin in hot oil gives flavoured oil that coats the dish', [[S, ['Cumin seed']], [H, ['+ hot oil']], [W, ['Aroma moves', 'into the oil']], [V, ['Oil carries it', 'through the dish']]], 'Oil is the flavour carrier.')}
<h2>What's happening</h2>
<ul>
<li>Spices are bundles of aroma chemicals. Many are fat-soluble.</li>
<li>Heat makes these chemicals move out of the spice and into the oil.</li>
<li>Heat also makes them airy (volatile), so you smell cumin almost at once.</li>
<li>Spices are small and dry, so they get hot fast. Too much heat turns aroma into bitter, burnt taste.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Seeds sizzle and the smell jumps from mild to strong.</li>
<li>The oil looks slightly tinted and smells of the spice.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Waiting for a timer. Watch and smell; add the next ingredient as soon as the aroma peaks.</li>
<li>Leaving dry spice in hot oil with nothing wet. Add onion, tomato or water to cool the pan.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Put a pinch of cumin in cold oil and heat both together. Next time, heat the oil first and then add the cumin. Compare when the aroma appears. Use a tiny amount and moderate heat.</p></div>
<p class="remember">Oil carries, heat extracts. Stop before it burns.</p>` },

    { slug: 'spice-2', num: '5.2', title: 'Whole vs Powdered Spices',
      sub: 'Whole spices release slowly; powders release and burn fast.',
      body: `<p class="key">The finer a spice is ground, the faster heat acts on it. Whole spices go in early; powders need short, gentle heat.</p>
${cols('Whole seed releases slowly, powder releases fast', [[V, 'Whole spice', ['Aroma sealed inside', 'Slow release', 'Forgiving', 'Goes in early']], [S, 'Powdered spice', ['Many tiny particles', 'Fast release', 'Burns fast', 'Needs moisture']]], 'Same spice, very different behaviour in the pan.')}
<h2>What's happening</h2>
<ul>
<li>A whole seed keeps aroma inside, so it heats gradually.</li>
<li>Grinding makes thousands of particles with huge surface area. They heat, release and burn quickly.</li>
<li>Whole examples: cumin, mustard, fennel, cardamom, cloves, cinnamon.</li>
<li>Turmeric's yellow (curcumin) mixes well with oil, but the powder is very fine, so heat it briefly.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Powder changes colour and smell within seconds; whole seeds take longer.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Frying powders for a long time. Add tomato or water right after them.</li>
<li>Thinking "frying spices" means high heat. It means controlled heat.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Heat two small pans of oil. Add whole cumin to one and a pinch of cumin powder to the other. Watch how fast the aroma, colour change and harshness arrive.</p></div>
<p class="remember">Whole = slow and forgiving. Powder = fast and delicate.</p>` },

    { slug: 'spice-3', num: '5.3', title: 'Spice Blooming',
      sub: 'Bloom spices at the right heat, judged by senses, not a timer.',
      body: `<p class="key">Blooming means warming a spice in fat just enough to release its aroma, without burning it.</p>
${scale('Three stages of blooming cumin', [[['Too little'], ['Raw smell,', 'weak aroma']], [['Just right'], ['Fragrant, toasty,', 'light gold']], [['Too much'], ['Dark, harsh,', 'bitter']]], 'Aim for the middle stage.')}
<h2>What's happening</h2>
<ul>
<li>Fat dissolves aroma chemicals and spreads them over onion, potato, dal.</li>
<li>Blooming is not deep-frying. You want warm enough to release, not as hot as possible.</li>
<li>Mustard seeds pop because their moisture turns to steam. The sound shows the spice is meeting hot oil.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Sizzle, then a strong pleasant smell, before the seeds darken.</li>
<li>Experienced cooks follow smell and colour, not seconds.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Heating oil until it smokes. That can scorch spices before they bloom; use properly hot oil, not smoking oil.</li>
<li>Walking away. Keep the next ingredient ready.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Bloom a little cumin in gently heated oil. Notice the three stages: faint, strong and pleasant, then dark and harsh. Practise stopping at stage two.</p></div>
<p class="remember">Cook to a sensory endpoint, not a timer.</p>` },

    { slug: 'spice-4', num: '5.4', title: 'Why the Same Chilli Tastes Different',
      sub: 'Variety, fat, water and heat all change how chilli behaves.',
      body: `<p class="key">Chilli heat comes from capsaicin, which dissolves in fat, not water. How you cook chilli decides whether it tastes bright or bitter.</p>
${cols('Chilli in water, in oil and in very hot oil', [[C, 'In water', ['Heat stays put', 'Dull colour']], [W, 'In warm oil', ['Colour and heat', 'spread widely']], [K, 'Very hot oil', ['Burns fast', 'Bitter, harsh']]], 'Same powder, three different results.')}
<h2>What's happening</h2>
<ul>
<li>Capsaicin triggers heat receptors. It is a chemical sensation, not a real burn.</li>
<li>It is fat-soluble, so oil spreads chilli across the dish and a rich, oily curry can feel hotter than expected.</li>
<li>For the same reason, water does little to cool a burning mouth. Milk, yoghurt or ghee work better.</li>
<li>Varieties differ. Kashmiri chilli gives red colour with mild heat; others are fiery.</li>
<li>Heat (capsaicin), aroma and flavour are three separate things.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Leaving chilli powder in hot oil. Add tomato or water straight after.</li>
<li>Assuming red colour means hot. Check the variety.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Make three tiny samples of the same chilli powder: in water, in warm oil, in very hot oil. Compare colour and aroma. Do not burn it on purpose.</p></div>
<p class="remember">Enough heat for flavour, enough moisture to protect it.</p>` },

    { slug: 'spice-5', num: '5.5', title: 'Different Spices, Different Treatment',
      sub: 'Each spice has its own job in the dish.',
      body: `<p class="key">More spice does not mean more flavour. Each spice has a job, and cooking method decides how well it does it.</p>
${flow('Layers of flavour from whole spice to finishing spice', [[W, ['1 Oil +', 'whole spice']], [V, ['2 Onion']], [S, ['3 Ground', 'spices']], [C, ['4 Tomato /', 'water']], [H, ['5 Finishing', 'spice']]], 'Flavour is built in layers.')}
<h2>What's happening</h2>
<ul>
<li><strong>Cumin:</strong> earthy, warm base aroma. Suits hot oil.</li>
<li><strong>Coriander powder:</strong> body, mild citrus. Needs oil plus moisture, not long dry heat.</li>
<li><strong>Turmeric:</strong> yellow colour, earthy, slightly bitter. Too much tastes dry or medicinal.</li>
<li><strong>Red chilli:</strong> heat, colour or both, by variety.</li>
<li><strong>Garam masala:</strong> blend that gives complex finishing aroma.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Dumping every spice in at once. This gives flat or harsh flavour; add them in layers.</li>
<li>Adding extra turmeric for colour until the dish turns bitter.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Take four portions of plain boiled potato. Add cumin, coriander powder, turmeric and garam masala to one each. Ask "what does this spice contribute?", not "which is best?".</p></div>
<p class="remember">Every spice has a job. Make them work together.</p>` },

    { slug: 'spice-6', num: '5.6', title: 'Why Spices Burn',
      sub: 'Burning comes from dry heat, small size and too much time.',
      body: `<p class="key">Spices burn when heat is high, the spice is dry and exposure is long. Water in the pan is your brake.</p>
${cols('Cool, good and too hot oil', [[C, 'Too cool', ['Spice sits quiet', 'Weak smell']], [V, 'Good', ['Sizzle, crackle', 'Aroma fast', 'No darkening']], [K, 'Too hot', ['Darkens at once', 'Smoke, harsh smell']]], 'Read the pan, then add the spice.')}
<h2>What's happening</h2>
<ul>
<li>A potato cube is big and wet, so it heats slowly. Spice powder is tiny and dry, so it burns in seconds.</li>
<li>Water caps temperature while it evaporates. Add tomato or water right after the powder and the spice is protected.</li>
<li>Onion in the pan brings water too. In aloo sabzi: oil, cumin, onion, powders, potato.</li>
<li>Low, medium and high are not real temperatures. A thick pan and a thin pan behave differently.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Trusting the burner knob. Test with the pan itself.</li>
<li>Adding powder to an empty hot pan. Lower the heat or have liquid ready.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Heat oil and drop in one cumin seed. No reaction means too cool, a gentle sizzle means good, instant dark means too hot. It is a built-in thermometer.</p></div>
<p class="remember">Control the pan by what you see, hear and smell.</p>` },

    { slug: 'spice-7', num: '5.7', title: 'Why Roasting Changes Spices',
      sub: 'Dry heat creates new aromas, not just stronger ones.',
      body: `<p class="key">Dry roasting changes a spice's chemistry. Roasted coriander smells toasty and nutty, not just louder.</p>
${flow('Roasting goes from raw through toasty to burnt', [[V, ['Raw', 'green, mild']], [W, ['Roasted', 'toasty, nutty']], [H, ['Deep', 'dark, strong']], [K, ['Burnt', 'bitter']]], 'Stop at the toasty stage.')}
<h2>What's happening</h2>
<ul>
<li>In a dry pan there is little water, so the spice gets much hotter than it would in a gravy.</li>
<li>Moisture drops, aroma compounds break down and new ones form. Some of this is Maillard-type browning, which we study in Chapter 6.</li>
<li>That is why boiled coriander and roasted coriander differ.</li>
<li>Whole seeds may pop as trapped moisture turns to steam.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>A stronger, toasted smell and slightly deeper colour.</li>
<li>Popping hints at heat, but do not rely on it alone.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Roasting on high heat without stirring. Use low to medium heat and keep the spice moving.</li>
<li>Roasting until dark. Remove at peak aroma and cool on a plate.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Smell raw coriander seeds. Dry-roast a spoonful gently, stirring, until the smell turns toasty. Cool and smell again.</p></div>
<p class="remember">Roasting changes the aroma. Stop before it turns bitter.</p>` },

    { slug: 'spice-8', num: '5.8', title: 'Why Garam Masala Goes in Last',
      sub: 'Aroma compounds escape with long heat, so timing matters.',
      body: `<p class="key">Garam masala's aroma is volatile. The longer it cooks, the more escapes. Adding it late keeps the fresh smell.</p>
${flow('Timeline from beginning to middle to end of cooking', [[W, ['Beginning', 'Whole spices', 'build the base']], [S, ['Middle', 'Ground spices', 'blend in']], [V, ['End', 'Finishing spice', 'keeps aroma']]], 'Early builds a base; late keeps the fresh aroma.')}
<h2>What's happening</h2>
<ul>
<li>Much of "spice flavour" is smell, not taste. That is why a blocked nose makes food seem bland.</li>
<li>Heat helps aroma molecules leave the food. Cook too long and they evaporate or break down.</li>
<li>Garam masala (cardamom, cinnamon, cloves, cumin, pepper) is rich in these molecules.</li>
<li>Early addition gives a deeper, cooked-in spice. Late addition gives fresh, noticeable aroma. Neither is wrong; it is your goal.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Boiling garam masala for a long time in a thin gravy, then wondering why it is flat.</li>
<li>Treating "add at the end" as a law. Rules are tools.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Make a small onion-tomato masala and split it. Add garam masala early to one half and in the last minute to the other. Compare depth and aroma.</p></div>
<p class="remember">Early builds the base. Late keeps the aroma.</p>` },

    { slug: 'spice-9', num: '5.9', title: 'Why Fresh-Ground Smells Stronger',
      sub: 'Grinding exposes aroma, which hits your nose at once.',
      body: `<p class="key">Grinding turns one seed into thousands of particles. Far more surface is exposed, so the aroma rushes out.</p>
${cols('Whole seed vs freshly ground vs old powder', [[V, 'Whole seed', ['Aroma sealed', 'Small surface', 'Mild smell']], [S, 'Fresh ground', ['Surface opened', 'Aroma bursts out', 'Strong smell']], [C, 'Old powder', ['Aroma partly gone', 'Flat, dull']]], 'Same spice, three moments.')}
<h2>What's happening</h2>
<ul>
<li>Inside a whole seed, aroma compounds are protected.</li>
<li>Grinding breaks cells and exposes them, so volatile compounds escape and your nose catches them.</li>
<li>Black pepper is a classic case: fresh grind is sharp and lively.</li>
<li>Grinding does not create more flavour. It makes the same flavour reach you faster.</li>
</ul>
<h2>How to spot it</h2>
<ul>
<li>Fresh powder smells vivid and complex. Old powder smells weak, dusty or one-note.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Using the same amount of old powder as fresh. Taste and adjust. Old spice still gives colour and basic flavour.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Smell whole cumin, grind a little and smell at once. Leave the powder out an hour and smell again.</p></div>
<p class="remember">Grinding releases aroma at once. Storage is in the next lessons.</p>` },

    { slug: 'spice-10', num: '5.10', title: 'Spices in Oil vs Water',
      sub: 'Oil and water carry different flavour compounds.',
      body: `<p class="key">Oil and water extract different parts of a spice. Indian cooking uses both, which is why a masala tastes richer than spices boiled in water.</p>
${cols('Oil carries aroma, water carries soluble compounds', [[W, 'Oil / ghee', ['Fat-loving aroma', 'compounds', 'Quick, vivid smell']], [C, 'Water', ['Water-soluble', 'compounds', 'Spreads through gravy']], [S, 'Oil + water', ['Broadest range', 'Deeper, layered', 'flavour']]], 'Different media, different flavours.')}
<h2>What's happening</h2>
<ul>
<li>A spice holds many compounds: aroma, taste, pungency, colour. Some prefer fat, some prefer water.</li>
<li>A masala has both a fat phase and a water phase: oil, whole spice, onion, powders, tomato or water.</li>
<li>Tadka on plain dal adds aroma fast. You change how the spice is delivered, not how much.</li>
<li>Hot fat releases volatile aroma at once, so the kitchen smells good in seconds.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Thinking "oil extracts flavour, water does not." Both extract; they extract different things.</li>
<li>Dropping dry spice powder into watery dal and expecting a tadka effect.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Take two cups of warm water. Stir cumin powder into one. Into the other, add oil in which you bloomed cumin. Compare the smell.</p></div>
<p class="remember">Use both: oil for aroma, water for spread.</p>` },

    { slug: 'spice-11', num: '5.11', title: 'Grinding — Flavour vs Freshness',
      sub: 'Grinding gives flavour now but costs shelf life.',
      body: `<p class="key">Grinding makes flavour easy to release, and also easy to lose. Store whole; grind when you need it.</p>
${flow('Whole stays protected, ground loses aroma over time', [[V, ['Whole', 'protected']], [S, ['Freshly', 'ground', 'released']], [C, ['Stored', 'ground', 'fading']]], 'Flavour moves from protected to released to lost.')}
<h2>What's happening</h2>
<ul>
<li>More surface means more contact with air, moisture, heat and light.</li>
<li>Oxygen changes some compounds, and volatile ones simply evaporate.</li>
<li>Old powder still gives colour and some taste, but loses its lively aroma.</li>
<li>Whole spices keep aroma longer because it stays inside.</li>
</ul>
<h2>Store it right</h2>
<ul>
<li>Keep ground spices cool, dry, dark and airtight, in small jars.</li>
<li>Open jars less. Each opening lets in fresh air.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Storing spices above the stove. Heat and steam speed up loss.</li>
<li>Using a wet spoon in the jar. Moisture clumps spice and spoils it.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Compare freshly cracked black pepper with old pre-ground pepper. Smell, then taste a tiny pinch. Note the aroma gap versus plain bite.</p></div>
<p class="remember">Grind for peak aroma. Store whole for shelf life.</p>` },

    { slug: 'spice-12', num: '5.12', title: 'Why You Add a Spice Twice',
      sub: 'Early spice gives depth; late spice gives aroma.',
      body: `<p class="key">The same spice added at two times gives two layers: a deep background and a bright top note.</p>
${cols('Early spice is foundation, late spice is top aroma', [[W, 'Early', ['Cooked in oil', 'Deep, blended', 'Background']], [V, 'Middle', ['Cooked with food', 'Integrated', 'Body']], [H, 'Late', ['Hot tadka on top', 'Fresh, bright', 'Aroma first']]], 'Layers from foundation to finish.')}
<h2>What's happening</h2>
<ul>
<li>Early cumin spends time in the dish, so it blends into the background.</li>
<li>Late cumin (roasted powder or a final tadka) keeps its fresh smell and meets your nose first.</li>
<li>Chilli works the same way. Early gives built-in heat; late adds fresh chilli aroma and top-level kick.</li>
<li>Dal is the classic: cook it with spices, then pour a hot ghee tadka of cumin, dried chilli and hing on top.</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Putting the whole quantity in at one moment. Split it.</li>
<li>Adding the late spice long before serving. Do it just before.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Split cooked dal in three. Leave one plain. Stir roasted cumin powder into the second minutes before eating. Pour a fresh cumin tadka over the third. Notice where the cumin shows up.</p></div>
<p class="remember">Early spice gives depth. Late spice gives aroma. Both give layers.</p>` },

    { slug: 'spice-13', num: '5.13', title: 'Why Hing Is Used in Pinches',
      sub: 'Powerful ingredients work best in tiny amounts.',
      body: `<p class="key">Hing is very concentrated. A pinch in hot ghee turns a sharp raw smell into a savoury background note.</p>
${scale('Too little, right amount and too much hing', [[['Too little'], ['Hard to notice']], [['Right'], ['Savoury', 'background']], [['Too much'], ['Harsh, dominant']]], 'The right pinch makes the dish feel complete.')}
<h2>What's happening</h2>
<ul>
<li>Hing (asafoetida) has strong sulfur compounds. Raw, it smells sharp and unpleasant.</li>
<li>Warm fat disperses them and mellows the smell. Add hing to hot oil or ghee before cumin or mustard, for dal, khichdi, bean and some vegetable dishes.</li>
<li>Many shop hing powders are mixed with flour or starch, so strength varies by brand.</li>
<li>A dish has primary flavours (potato), supporting ones (cumin, coriander, chilli) and background ones (hing).</li>
</ul>
<h2>Avoid</h2>
<ul>
<li>Adding a spoonful because more feels better. Start with a pinch and judge by smell.</li>
<li>Leaving it in dry hot oil for long. It scorches fast.</li>
</ul>
<div class="try"><strong>Try it</strong><p>Make a cumin tadka for dal. Next time add a very small pinch of hing first. You should notice that something is different, not that it tastes of hing.</p></div>
<p class="remember">Not every spice should stand out. Some belong in the background.</p>` },
  ],
};
