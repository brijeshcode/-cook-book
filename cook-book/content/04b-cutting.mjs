import { gallery } from '../lib/cutart.mjs';
const li = a => a.map(x => `<li>${x}</li>`).join('');
const tbl = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const how = (steps, ex) => `<h2>How to achieve it</h2>
<ol class="how">${li(steps)}</ol>
<ul class="how-ex">${ex.map(([k, v]) => `<li><strong>${k}</strong> — ${v}</li>`).join('')}</ul>`;
const L = ({ slug, num, title, sub, key, fig = '', table = '', what, achieve, spot, avoid, tr, rem }) => ({
  slug, num, title, sub,
  body: `<p class="key">${key}</p>
${fig}${table}
<h2>What's happening</h2>
<ul>${li(what)}</ul>
${achieve ? how(...achieve) : ''}
<h2>How to spot it</h2>
<ul>${li(spot)}</ul>
<h2>Avoid</h2>
<ul>${li(avoid)}</ul>
<div class="try"><strong>Try it</strong><p>${tr}</p></div>
<p class="remember">${rem}</p>`,
});

// shapes: items [w, h, colour, label, sub] drawn as scaled rectangles in equal columns
const shapes = (aria, cap, items) => {
  const n = items.length, cw = 600 / n;
  return `<figure class="fig"><svg viewBox="0 0 600 190" role="img" aria-label="${aria}">` + items.map(([w, h, c, a, b], i) => {
    const cx = cw * i + cw / 2;
    return `<rect x="${cx - w / 2}" y="${95 - h / 2}" width="${w}" height="${h}" rx="2" fill="var(--${c})" fill-opacity=".7" stroke="var(--ink)"/>` +
      `<text x="${cx}" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${a}</text>` +
      `<text x="${cx}" y="177" text-anchor="middle" font-size="12" fill="var(--ink-soft)">${b}</text>`;
  }).join('') + `</svg><figcaption>${cap}</figcaption></figure>`;
};
// steps: labelled boxes joined by arrows
const steps = (aria, cap, items, c = 'veg') => {
  const n = items.length, g = 20, w = (570 - (n - 1) * g) / n;
  return `<figure class="fig"><svg viewBox="0 0 600 150" role="img" aria-label="${aria}">` + items.map((s, i) => {
    const x = 15 + i * (w + g), p = s.split('|');
    return `<rect x="${x}" y="40" width="${w}" height="70" rx="8" fill="var(--${c})" fill-opacity=".6" stroke="var(--ink)"/>` +
      p.map((t, j) => `<text x="${x + w / 2}" y="${75 + (j - (p.length - 1) / 2) * 17}" text-anchor="middle" font-size="13" fill="var(--ink)">${t}</text>`).join('') +
      (i < n - 1 ? `<polygon points="${x + w + 3},69 ${x + w + 16},75 ${x + w + 3},81" fill="var(--ink)"/>` : '');
  }).join('') + `</svg><figcaption>${cap}</figcaption></figure>`;
};

export default {
  id: 'ch4b', n: '4B', name: 'Cutting & Peeling', emoji: '🔪', blurb: 'Shapes, sizes, safe knife work and what to peel',
  label: 'Chapter 4B · Cutting & Peeling', accent: 'veg',
  cover: 'cut-1',
  pages: [
    L({ slug: 'cut-1', num: '4B.1', title: 'Why Cut Size and Shape Matter',
      sub: 'The knife decides how the vegetable cooks before the pan does.',
      key: 'Smaller pieces have more surface for their volume. They cook faster, brown more, soften more and hold more masala. Uneven pieces cook unevenly: mush outside, raw inside.',
      fig: shapes('Same potato cut into large, medium and small cubes', 'Same potato, three sizes. Smaller means faster, softer and more browned.', [
        [74, 74, 'warm', '20 mm', 'Large: slowest'], [44, 44, 'warm', '12 mm', 'Medium'], [18, 18, 'warm', '4 mm', 'Small: fastest']]),
      what: ['Heat travels from the surface inward. Cooking time rises roughly with the square of thickness, so a 20 mm cube takes about 4 times as long as a 10 mm one.',
        'More cut surface means more browning (jeera aloo), more masala sticking, but also more water loss and breakdown.',
        'Tiny pieces dissolve into gravy (onion in a thick base). Bigger pieces keep shape (aloo in dum aloo).',
        'Mixed sizes in one pan: small bits turn to mush while big bits stay hard.'],
      achieve: [['Decide the dish texture first: dissolving, soft but whole, or crisp.', 'Choose size: small for quick dishes and bases, large for long simmers.', 'Cut every piece of one vegetable to the same size, within about 2 mm.', 'When cooking different vegetables together, cut the denser one smaller.', 'Adjust cooking time to the size you cut, not the recipe.'],
        [['Poha, upma', 'small 4–5 mm dice so veg cook in a minute or two'], ['Dum aloo, 30 min sabzi', 'large 20–25 mm, or whole baby potatoes'], ['Sambar, avial', 'big pieces (25–40 mm) that hold shape in liquid'], ['Gravy base', 'fine chop or paste so it melts away']]],
      spot: ['Right: all pieces finish together and a fork slides into each.', 'Uneven: some pieces broken, some hard when tested.', 'Too small for the dish: veg disappears into mush.'],
      avoid: ['Cutting some pieces thick and some thin in the same pan.', 'Using one cut for every dish. A fry and a stew need different sizes.'],
      tr: 'Boil potato cubes of 10 mm and 25 mm in separate pans. Note how long each takes to become fork-tender.',
      rem: 'Same size, right size, for the dish.' }),

    L({ slug: 'cut-2', num: '4B.2', title: 'Knife Basics and Safety',
      sub: 'A sharp knife, a steady board and the right grip prevent most cuts.',
      key: 'A sharp knife is safer than a dull one: a dull knife slips and needs force. A stable board and curled fingertips keep your hands out of the way.',
      fig: steps('Safe cutting steps', 'Stable board, pinch grip, claw hand, flat face first.', ['Damp cloth|under board', 'Pinch grip|on the blade', 'Claw hand|fingers curled', 'Flat face|cut first']),
      table: tbl(['Tool', 'Best for', 'Notes'], [
        ['Chef\'s knife (15–20 cm)', 'Onion, cabbage, big vegetables, herbs', 'The all-rounder; rock the blade'],
        ['Paring / small knife (8–10 cm)', 'Peeling, chilli, garlic, trimming', 'Close control in the hand'],
        ['Serrated knife', 'Tomato, bread, soft fruit', 'Saws through skin without crushing'],
        ['Boti / hasua (fixed blade, cut while seated)', 'Greens, large vegetables, cutting in bulk', 'Blade stays still, you move the vegetable. Keep fingers behind the blade'],
        ['Peeler', 'Potato, carrot, lauki, raw banana', 'Faster and thinner than a knife'],
      ]),
      what: ['A sharp edge cuts with little force, so the blade goes where you aim it.', 'A dull blade crushes cells, bruises herbs and tomatoes, and slips off skin.', 'Boards that move mid-cut cause most kitchen injuries.'],
      achieve: [['Put a damp cloth or wet paper towel under the board so it does not slide.', 'Hold the knife with a pinch grip: thumb and forefinger pinch the blade just ahead of the handle, other fingers wrap the handle.', 'Make the vegetable stable: cut a thin slice off one side and lay it flat.', 'Hold the food with a claw: fingertips curled in, knuckles guide the side of the blade.', 'Cut slowly and let the blade do the work. Hone before use; sharpen when it no longer slices a tomato cleanly.'],
        [['Round vegetables (potato, onion, tomato)', 'slice a flat base first so it cannot roll'], ['Long vegetables (carrot, bhindi, beans)', 'cut in 8–10 cm lengths first, then slice'], ['Honing', 'a few strokes on a steel before each session keeps the edge true'], ['Sharpening', 'whetstone or pull-through every 1–2 months of home use']]],
      spot: ['Sharp: the blade slides through tomato skin with almost no pressure.', 'Dull: you press hard and the skin dents before it splits.', 'Safe: fingertips are never in front of the blade.'],
      avoid: ['Catching a falling knife.', 'Leaving knives loose in a sink of soapy water.', 'Cutting on a slippery or wobbly board.', 'Using the knife tip to pry or open tins.'],
      tr: 'Cut a tomato with a dull knife and a sharp one. Compare effort and the cut surface.',
      rem: 'Sharp, stable, claw.' }),

    L({ slug: 'cut-3', num: '4B.3', title: 'The Basic Cuts with Sizes',
      sub: 'Names and millimetres you can follow.',
      key: 'Every cut name means a size. Knowing the numbers gives the same result every time and lets you match the cut to the dish.',
      fig: gallery("Basic cuts at a glance", "The common cuts, drawn so you can recognise them.", [["chop","Chop","rough, 10–15 mm"],["mince","Fine chop / mince","under 3 mm"],["dsmall","Small dice","3–5 mm"],["dmed","Medium dice","10–12 mm"],["dlarge","Large dice","18–20 mm"],["julienne","Julienne","2–3 mm × 5 cm"],["batons","Batons","6–8 mm × 5 cm"],["slices","Slices","1–8 mm thick"],["halfmoon","Half-moon","3–5 mm"],["rings","Rings","3–5 mm"],["wedges","Wedges","1/6 to 1/8"],["diagonal","Diagonal","5–8 mm at 45°"],["grated","Grated","fine under 2 mm"],["shred","Shredded","1–2 mm strips"]], 4),
      table: tbl(['Cut', 'Size', 'Used for'], [
        ['Fine chop / mince', 'under 2–3 mm', 'Garlic, ginger, green chilli, herbs for masala and chutney'],
        ['Small dice', '3–5 mm', 'Poha, upma, pav bhaji veg, raita, kachumber'],
        ['Medium dice', '10–12 mm', 'Pulao, jeera aloo, mixed veg, sambar'],
        ['Large dice / chunks', '18–30 mm', 'Dum aloo, aloo gobhi, paneer sabzi, stews'],
        ['Julienne (matchsticks)', '2–3 mm thick, 5–6 cm long', 'Salads, ginger garnish, carrot halwa strips'],
        ['Baton', '6–8 mm × 5–6 cm', 'Carrot or cucumber sticks, aloo fingers'],
        ['Thin slice', '1–2 mm', 'Onion for raita, potato wafers, cucumber salad'],
        ['Thick slice', '5–8 mm', 'Aloo tikki, baingan rounds, bhindi rounds'],
        ['Half-moon', '3–5 mm', 'Onion for biryani and dal, lauki'],
        ['Rings', '3–5 mm', 'Onion rings, capsicum rings'],
        ['Wedges', '1/6 to 1/8 of the whole', 'Tomato salad, onion wedges, masala potato wedges'],
        ['Diagonal (bias)', '5–8 mm at 45°', 'Carrot, beans, cucumber: more surface, looks longer'],
        ['Shred', '1–2 mm strips', 'Cabbage for sabzi and slaw, mooli'],
        ['Grate', 'coarse 3–4 mm, fine under 2 mm', 'Carrot, ginger, mooli, lauki (halwa, koftas)'],
      ]),
      what: ['The longer the cooking, the larger the cut should be.', 'Thin cuts brown and cook fast; thick cuts hold shape.', 'Even pieces cook evenly.'],
      achieve: [['Trim the vegetable and cut a flat face.', 'Cut slices of the width you want (the thickness of your final stick or dice).', 'Stack 2–3 slices and cut into sticks of the same width.', 'Turn the sticks and cut across into cubes.', 'On your first try, check a few pieces against a ruler.'],
        [['Potato dice', 'slice 10 mm, stack, cut 10 mm sticks, cut across'], ['Carrot julienne', 'cut a long diagonal slice, stack, cut thin strips'], ['Cucumber salad', 'cut lengthwise in four, then 5 mm pieces'], ['Cabbage shred', 'quarter, cut out the core, slice 2 mm across']]],
      spot: ['Right: pieces look like twins and line up in a row.', 'Wrong: mixed sizes, ragged edges, crushed surface.'],
      avoid: ['Cutting vegetables into whatever size is easiest.', 'Using a dull knife on round vegetables.'],
      tr: 'Make one batch each of 5 mm, 10 mm and 20 mm potato dice. Fry in oil for 8 minutes. Which are soft, which are crisp?',
      rem: 'Know the mm; match it to the dish.' }),

    L({ slug: 'cut-4', num: '4B.4', title: 'Onions: Chop, Slice, Paste',
      sub: 'The same onion, four cuts, four different dishes.',
      key: 'Onion shape decides the dish. Fine chop melts into masala, thin half-moons brown into birista, petals stay crunchy in tikka. Paste thickens a gravy.',
      fig: gallery("Onion cuts", "Same onion, different cuts for different dishes.", [["onionHalf","Half-moon","2–3 mm, biryani"],["onionRings","Rings","3–5 mm, salad"],["onionFine","Fine chop","3–5 mm, masala"],["onionRough","Rough chop","10–15 mm"],["petals","Petals","20 mm, tikka"],["onionWedge","Wedges","1/8, roast"],["paste","Paste","smooth, gravy"]], 4),
      table: tbl(['Cut', 'Size', 'Dish', 'Effect'], [
        ['Fine chop', '3–5 mm', 'Dal fry, bhurji, pav bhaji, masala base', 'Melts, thickens, sweetens'],
        ['Medium chop', '8–10 mm', 'Kadhai, rajma, chole, matar paneer', 'Soft but visible'],
        ['Thin half-moon', '2–3 mm', 'Biryani birista, pyaaz pakora', 'Browns evenly and crisps'],
        ['Thick half-moon', '5–8 mm', 'Pulao, sabzi, stir-fry', 'Holds shape'],
        ['Petals (quarter, layers separated)', '20 mm', 'Paneer tikka, kadhai paneer', 'Crunchy contrast'],
        ['Rings', '3–5 mm', 'Salad, laccha pyaaz', 'Raw crunch'],
        ['Paste (blended)', 'smooth', 'Korma, butter masala, kofta gravy', 'Smooth, rich base'],
      ]),
      what: ['Cutting breaks cells and releases sulphur compounds that make you cry and give raw onion its bite. Cooking turns them sweet.', 'Fine pieces dissolve; thin half-moons brown crisp; thick ones stay soft.', 'Uneven pieces: thin ones burn before thick ones soften.'],
      achieve: [['Chill the onion for 15 minutes (fewer tears) and use a sharp knife.', 'Trim the top, leave the root end on. Peel the skin.', 'Halve through the root. Lay flat side down.', 'To chop: make 2–3 horizontal cuts toward the root, 4–6 vertical cuts, then slice across.', 'For half-moons: slice across the half. Cut the root off last.'],
        [['Biryani birista', 'slice 2 mm half-moons, dry well, fry in oil at medium heat until deep golden-brown'], ['Masala base', 'fine chop 3–5 mm, cook until golden, 8–10 minutes'], ['Raita / salad', 'thin rings, rinse in cold water 5 minutes to soften the bite'], ['Tikka petals', 'quarter, separate layers, thread with paneer']]],
      spot: ['Good: pieces uniform, no half-chopped bits.', 'Tears: dull knife, warm onion, or root cut off early.'],
      avoid: ['Cutting off the root first: the onion falls apart.', 'Mixing fine and thick pieces in one pan.', 'Frying wet slices: they steam instead of browning.'],
      tr: 'Make the same masala twice: onion chopped fine vs 10 mm. Compare how fast the gravy thickens.',
      rem: 'Fine melts, thin crisps, thick stays.' }),

    L({ slug: 'cut-5', num: '4B.5', title: 'Tomato, Ginger, Garlic and Green Chilli',
      sub: 'Chop, grate, crush or puree changes flavour and heat.',
      key: 'The smaller you break ginger, garlic or chilli, the more cells burst and the sharper the flavour. Fine paste is strong. Coarse pieces are mild.',
      fig: gallery("Ginger, garlic, tomato and chilli cuts", "From mild to sharp: bigger pieces are gentler, finer ones hit harder.", [["gingerJul","Ginger julienne","1–2 mm, garnish"],["gingerGrated","Grated ginger","fine, strong"],["garlicCrushed","Crushed garlic","flattened"],["garlicSliced","Sliced garlic","1–2 mm, tadka"],["garlicMinced","Minced garlic","1–3 mm"],["tomChop","Chopped tomato","10–15 mm"],["tomPuree","Tomato puree","smooth"],["chilliSlit","Slit chilli","one lengthwise cut"],["chilliRounds","Chilli rounds","2–4 mm"]], 3),
      table: tbl(['Ingredient', 'Cut', 'Size', 'Flavour effect', 'Use'], [
        ['Tomato', 'Chopped', '10–15 mm', 'Pulp and some shape', 'Sabzi, dal, upma'],
        ['Tomato', 'Puree', 'smooth', 'Even, saucy', 'Butter masala, pav bhaji'],
        ['Tomato', 'Wedges', '1/6', 'Fresh', 'Salad, kachumber'],
        ['Ginger', 'Julienne', '1–2 mm', 'Mild, crisp', 'Garnish, pulao, poha'],
        ['Ginger', 'Grated / paste', 'fine', 'Hot, sharp', 'Gravy, chai, dal'],
        ['Garlic', 'Sliced', '1–2 mm', 'Mild, sweet when fried', 'Tadka (lasooni dal)'],
        ['Garlic', 'Crushed / minced', '1–3 mm', 'Strong', 'Masala, chutney'],
        ['Garlic', 'Paste', 'smooth', 'Sharpest', 'Marinade, gravy'],
        ['Green chilli', 'Slit whole', 'one lengthwise slit', 'Gentle heat', 'Dal, curry'],
        ['Green chilli', 'Rings / chopped', '2–4 mm', 'Hotter', 'Poha, upma, raita'],
        ['Green chilli', 'Deseeded', 'seeds and white ribs removed', 'Much less heat', 'Kids, raita, garnish'],
      ]),
      what: ['Garlic makes its sharp compound (allicin) only when cut or crushed. Resting chopped garlic 10 minutes before heating gives more of it.', 'Most heat in chilli sits in the white ribs (seeds pick up some by contact), so removing both lowers heat.', 'Tomato skin does not soften in quick cooking and can curl in gravy; peeled or pureed tomato is smoother.'],
      achieve: [['Ginger: scrape the skin off with the edge of a spoon, then slice, then cut across the fibres or grate.', 'Garlic: press the clove with the flat of the knife, peel, then mince or slice.', 'Green chilli: cut off the stem, slit lengthwise, scrape out the seeds with the knife tip if you want it mild.', 'Tomato: score a small cross at the base, drop in boiling water for 30–60 s, then into cold water. The skin slips off.', 'Wash hands with soap after chilli. Do not touch eyes.'],
        [['Lasooni dal', 'thin garlic slices fried until pale gold in ghee'], ['Butter masala', 'blanched, pureed tomato for a smooth sauce'], ['Raita', 'deseeded chilli minced fine for mild heat'], ['Poha', 'finely chopped ginger and chilli so there are no big bites']]],
      spot: ['Right: garlic pale gold and fragrant.', 'Wrong: garlic dark brown and bitter.'],
      avoid: ['Browning garlic: it turns bitter fast.', 'Grating ginger along the fibres: it clogs and stays stringy.', 'Rubbing your eyes after cutting chilli.'],
      tr: 'Add sliced garlic to one dal and crushed garlic to another. Compare sharpness.',
      rem: 'Smaller means stronger. Slit for mild, mince for sharp.' }),

    L({ slug: 'cut-6', num: '4B.6', title: 'Peeling: What To Peel and What To Keep',
      sub: 'Peel what is tough, bitter or dirty. Keep the rest.',
      key: 'Skin often holds fibre, nutrients and flavour. Peel only when it is waxy, bitter, tough or too dirty to wash.',
      fig: gallery("Three ways to peel", "Peeler for smooth veg, knife for knobbly ones, spoon for ginger.", [["peeler","Peeler stroke","away from you, ~1 mm"],["knifePeel","Knife peeling","thin strip, turn the veg"],["spoon","Spoon scraping","ginger: edge of a spoon"]], 3),
      table: tbl(['Vegetable', 'Peel?', 'How', 'Note'], [
        ['Potato (new, small)', 'Optional', 'Scrub, keep skin', 'Fibre and potassium in skin; good for jeera aloo'],
        ['Potato (old, thick skin)', 'Usually yes', 'Peeler', 'Or boil first, peel after'],
        ['Carrot', 'Scrub or light peel', 'Peeler', 'Peel if waxed or very dirty'],
        ['Ginger', 'Yes', 'Edge of a spoon', 'Follows the folds better than a knife'],
        ['Lauki (bottle gourd)', 'Yes, thinly', 'Peeler', 'Skin is tough in mature lauki'],
        ['Tori / ridge gourd', 'Peel only the ridges', 'Peeler along the ridges', 'Skin between ridges is tender'],
        ['Kaddu / pumpkin', 'Optional', 'Cut into wedges, then peel', 'Thin skin softens in sabzi; tough skin is cut off'],
        ['Raw banana', 'Yes', 'Oil hands, peel with a knife', 'Sap stains hands'],
        ['Arbi (colocasia)', 'Yes, after boiling', 'Boil 10 min, cool, slip skin off', 'Oil hands; raw arbi can itch'],
        ['Yam / suran', 'Yes, with care', 'Oiled hands or gloves; rinse cut pieces in water with a little tamarind or vinegar', 'Raw yam causes itch'],
        ['Beetroot', 'After boiling', 'Boil whole, cool, rub skin off', 'Less colour loss'],
        ['Brinjal', 'Optional', 'Leave skin on for most dishes; peel after roasting for bharta', 'Skin holds shape'],
        ['Cucumber', 'If waxed or bitter', 'Peeler', 'Taste the end for bitterness'],
      ]),
      what: ['Skins protect the vegetable and hold much of its fibre and some nutrients.', 'A peeler removes about 1 mm; a knife often takes 3 mm or more and wastes flesh.', 'Arbi and yam contain tiny calcium oxalate crystals that itch when raw. Cooking destroys them.', 'Cut potato, brinjal and raw banana turn brown when enzymes meet air.'],
      achieve: [['Scrub the vegetable under running water first.', 'Decide: is the skin tender, bitter, waxy or dirty?', 'Use a peeler for firm, smooth vegetables, a spoon for ginger, a knife for knobbly ones.', 'For potato, arbi and beetroot, boil first and slip the skins off once cool enough to handle.', 'Drop cut potato, brinjal and raw banana into a bowl of cold water as you work.'],
        [['Aloo gobhi', 'peel old potatoes, keep tender cauliflower stems'], ['Aloo paratha', 'boil potatoes whole, peel when cool enough to handle'], ['Baingan bharta', 'roast whole, peel the charred skin after'], ['Arbi fry', 'boil, peel, flatten and shallow fry']]],
      spot: ['Right: thin, even peel and little wasted flesh.', 'Itchy hands: raw arbi or yam. Rinse with vinegar water, oil your hands next time.'],
      avoid: ['Peeling everything out of habit. You lose fibre and flavour.', 'Leaving cut potato in the air. It turns grey.', 'Frying potatoes straight from the water bath: dry them well or they spit and steam.'],
      tr: 'Cook jeera aloo with and without skin. Compare flavour and texture.',
      rem: 'Peel only what is tough, bitter, waxy or dirty.' }),

    L({ slug: 'cut-7', num: '4B.7', title: 'Leafy Greens and Herbs',
      sub: 'Wash, dry, stack, roll and cut once, cleanly.',
      key: 'Leaves bruise and darken when crushed by a dull knife or cut wet. Cut dry leaves with a sharp knife in as few strokes as possible.',
      fig: gallery("Leafy greens and herbs", "How greens look once cut.", [["chiff","Chiffonade palak","10–20 mm ribbons"],["corChop","Chopped coriander","leaves + stems"],["methi","Torn methi","5–10 mm"],["curry","Curry leaves","whole, plucked"]], 4) + steps('Chiffonade steps', 'Stack, roll tightly, slice across for thin ribbons.', ['Stack 5–6|leaves flat', 'Roll tight|like a cigar', 'Slice across|2–3 mm ribbons']),
      table: tbl(['Green', 'Cut', 'Size', 'Notes'], [
        ['Palak (spinach)', 'Rough chop or chiffonade', '10–20 mm ribbons', 'Include thin stems'],
        ['Methi (fenugreek)', 'Pluck leaves, chop lightly', '5–10 mm', 'Thick stems are bitter, discard'],
        ['Coriander', 'Fine chop leaves and stems', '2–3 mm', 'Stems carry more flavour; add them early in dal or chutney'],
        ['Mint', 'Tear or chiffonade', '2–3 mm', 'Darkens fast; cut just before using'],
        ['Curry leaves', 'Whole', '-', 'Pluck from the stem, do not chop'],
        ['Dill (suva), spring onion', 'Chop', '5–10 mm', 'Use greens and whites'],
        ['Cabbage / lettuce', 'Shred', '2–3 mm', 'For slaw, salad, sabzi'],
      ]),
      what: ['Leaves are mostly water and crush easily; a dull knife bruises them and enzymes darken the edges.', 'Wet leaves clump, slide and dilute the dish.', 'Coriander stems are rich in aroma compounds.'],
      achieve: [['Wash leaves in a big bowl of water, lifting them out so sand sinks.', 'Dry well with a salad spinner or a clean cloth.', 'Stack, roll and slice with a sharp knife in one pass.', 'Cut herbs just before use. Add delicate ones at the end.', 'Keep stems: chop and cook them in the tadka or paste.'],
        [['Palak paneer', 'blanch whole leaves 1 minute, shock in cold water, then puree'], ['Methi paratha', 'chop 5 mm, mix in salt, rest 10 minutes, squeeze lightly'], ['Coriander chutney', 'use leaves and stems together'], ['Kachumber', 'add herbs last so they stay green']]],
      spot: ['Right: leaves bright, clean ribbons.', 'Bruised: dark edges, wet and mushy.'],
      avoid: ['Cutting wet leaves.', 'Chopping herbs hours before serving.', 'Chopping curry leaves; keep them whole.'],
      tr: 'Chop mint with a sharp and a blunt knife. Check browning after 10 minutes.',
      rem: 'Dry, sharp, once.' }),

    L({ slug: 'cut-8', num: '4B.8', title: 'Vegetable-by-Vegetable Cut Guide',
      sub: 'The usual cut for each, and why.',
      key: 'Each vegetable has a cut that suits its structure. Dense roots are cut smaller; watery or delicate vegetables are cut larger so they do not fall apart.',
      fig: gallery("Vegetable cuts at a glance", "The usual cut for each vegetable.", [["florets","Cauliflower florets","25–35 mm"],["bhindiRounds","Bhindi rounds","10 mm"],["bhindiSlit","Bhindi slit","bharwa"],["bRounds","Baingan rounds","12–20 mm"],["bSlit","Baingan slit","bharwa, cross slits"],["karela","Karela rings","5 mm"],["cabbage","Shredded cabbage","2–3 mm"],["laukiCubes","Lauki cubes","15–20 mm"],["capsicum","Capsicum strips","15–20 mm"],["paneer","Paneer cubes","15–20 mm"]], 4),
      table: tbl(['Vegetable', 'Cut', 'Size', 'Dish', 'Tip'], [
        ['Potato', 'Cubes / wedges / slices', '12–20 mm cubes; 3 mm slices to fry', 'Aloo gobhi, jeera aloo, dum aloo', 'Rinse surface starch for crisp; hold in water'],
        ['Onion', 'See 4B.4', '3–10 mm', 'Almost all', 'Dry slices for frying'],
        ['Carrot', 'Dice / rounds / julienne', '8–10 mm dice; 3–5 mm diagonal', 'Pulao, sambar, salad', 'Thin cuts for quick dishes'],
        ['Beans', 'Cut across', '10–15 mm', 'Poriyal, pulao', 'String old beans first'],
        ['Cauliflower', 'Florets', '25–35 mm', 'Aloo gobhi, manchurian', 'Cut through the stem so florets match; dice the stem'],
        ['Cabbage', 'Shred', '2–3 mm', 'Sabzi, slaw, paratha', 'Remove the core'],
        ['Bhindi', 'Rounds, or slit whole', '10 mm rounds', 'Bhindi masala; bharwa bhindi', 'Wash, dry fully, then cut to avoid sliminess'],
        ['Baingan (brinjal)', 'Rounds, cubes, or slit', '12–20 mm; 2 cross slits for bharwa', 'Bharwa baingan, sambar, bharta', 'Hold cut pieces in water to stop browning'],
        ['Lauki', 'Cubes', '15–20 mm', 'Lauki sabzi', 'Cooks fast; very watery'],
        ['Capsicum', 'Squares / strips', '15–20 mm', 'Kadhai, fried rice', 'Remove seeds and white ribs'],
        ['Karela', 'Rounds / half-moons', '5 mm', 'Fry, bharwa karela', 'Scrape ridges, salt 15–20 min, squeeze to reduce bitterness'],
        ['Mushroom', 'Halves / quarters / slices', '5 mm slices', 'Matar mushroom', 'Wipe, do not soak'],
        ['Paneer', 'Cubes / slabs', '15–20 mm', 'Paneer tikka, matar paneer', 'Cut cold so it stays firm'],
      ]),
      what: ['Dense vegetables (potato, carrot, beans) need smaller or thinner cuts to cook through.', 'Watery vegetables (lauki, tomato) release water and fall apart with long cooking, so cut larger.', 'Sticky or bitter vegetables (bhindi, karela, brinjal) need prep before or after cutting.'],
      achieve: [['Wash, then dry fully if it is bhindi, leafy, or going into a fry.', 'Trim ends and tough parts.', 'Cut to the size in the table.', 'Pre-treat if needed: salt for karela, water for brinjal and potato.', 'Group cut vegetables by cooking time.'],
        [['Aloo gobhi', 'potato 15 mm cubes, cauliflower 30 mm florets so both finish together'], ['Bhindi masala', 'dry bhindi, cut 10 mm rounds, cook uncovered'], ['Bharwa baingan', 'small brinjals, 2 cross slits from the base, keep the stem'], ['Sambar vegetables', '25–30 mm chunks that keep shape in liquid']]],
      spot: ['Right: pieces hold shape and cook together.', 'Wrong: mushy and raw pieces in the same pan.'],
      avoid: ['Cutting bhindi wet. It turns slimy.', 'Cutting mushrooms too small. They shrink by half.', 'Skipping the bitterness fix for karela.'],
      tr: 'Cook aloo gobhi with cauliflower florets of 20 mm and 40 mm. Compare doneness.',
      rem: 'Dense small, watery big, sticky dry.' }),

    L({ slug: 'cut-9', num: '4B.9', title: 'Prep Flow and Recap',
      sub: 'Prepare everything before the pan is hot.',
      key: 'Mise en place means everything cut and ready before the stove is on. Indian cooking moves fast; there is no time to chop between tadka steps.',
      fig: steps('Prep order', 'Cut in this order, then group by when each goes into the pan.', ['Wash and dry|all produce', 'Dry, firm veg|potato, carrot', 'Soft veg|tomato, herbs', 'Onion last|group by time']),
      table: tbl(['Lesson', 'Key point'], [
        ['4B.1', 'Same size, right size for the dish'],
        ['4B.2', 'Sharp knife, stable board, pinch grip, claw hand'],
        ['4B.3', 'Small dice 3–5 mm, medium 10–12, large 18–20, julienne 2–3'],
        ['4B.4', 'Onion: fine melts, thin crisps, thick holds'],
        ['4B.5', 'Smaller ginger, garlic, chilli means stronger flavour'],
        ['4B.6', 'Peel only tough, bitter, waxy or dirty skin'],
        ['4B.7', 'Leaves: dry, sharp knife; coriander stems count'],
        ['4B.8', 'Dense small, watery big, sticky dry'],
        ['4B.9', 'Wash, cut, group, then cook'],
      ]),
      what: ['A hot pan will not wait while you cut.', 'Cutting vegetables with similar cooking times together lets you add them in one go.', 'Cut vegetables lose moisture, colour and vitamins to air, so cut close to cooking time.'],
      achieve: [['Read the recipe and note the order things go in.', 'Wash and dry all vegetables first.', 'Cut firm, dry things first (potato, carrot, beans), then soft ones (tomato), and onion and herbs last, close to cooking.', 'Group in bowls by when they go in the pan: whole spices, onion, tomato, hard veg, soft veg, herbs.', 'Keep extra cut potato and brinjal in cold water; keep other cut veg in a sealed box in the fridge.'],
        [['Pulao', 'rice soaked, onion sliced, carrot and beans cut 8–10 mm, spices ready'], ['Pav bhaji', 'boil potatoes, chop onion fine, tomato chopped, capsicum small dice'], ['Kachumber', 'cucumber, tomato and onion in 8–10 mm dice, mix with salt and lemon just before serving'], ['Meal prep', 'onion paste and ginger-garlic paste keep 3–4 days in the fridge']]],
      spot: ['Calm cooking: everything within reach, nothing burnt while waiting.', 'Chaos: chopping onion while the tadka burns.'],
      avoid: ['Throwing everything into one big bowl.', 'Cutting onion and salad hours ahead at room temperature.', 'Salting cut tomato or cucumber and storing overnight: it turns watery.'],
      tr: 'Cook the same sabzi twice: once cutting as you go, once fully prepped first. Compare stress and result.',
      rem: 'Cut first, cook after. Group by cooking time.' }),
  ],
};
