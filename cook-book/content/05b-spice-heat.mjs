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

// temperature ladder: oil temperature bands with the spices that belong in each
const ladder = (labels) => {
  const x = (t) => 40 + (t - 90) / (230 - 90) * 520;
  const band = (a, b, c, o = .35) => `<rect x="${x(a)}" y="70" width="${x(b) - x(a)}" height="34" fill="var(--${c})" fill-opacity="${o}"/>`;
  const mark = (t, lines, up) => `<line x1="${x(t)}" y1="${up ? 64 : 110}" x2="${x(t)}" y2="${up ? 70 : 104}" stroke="var(--ink)" stroke-width="2"/>` +
    lines.map((l, i) => `<text x="${x(t)}" y="${up ? 52 - (lines.length - 1 - i) * 15 : 128 + i * 15}" font-size="12" text-anchor="middle" fill="var(--ink)">${l}</text>`).join('');
  const ticks = [100, 120, 140, 160, 180, 200, 220].map((t) => `<text x="${x(t)}" y="96" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">${t}°</text>`).join('');
  return `<figure class="fig"><svg viewBox="0 0 600 230" role="img" aria-label="${labels.aria}">
${band(90, 125, 'cool')}${band(125, 150, 'warm', .3)}${band(150, 185, 'hot', .35)}${band(185, 230, 'char', .55)}${ticks}
${mark(100, labels.a, true)}${mark(140, labels.b, true)}${mark(165, labels.c, true)}${mark(178, labels.d, false)}${mark(205, labels.e, true)}${mark(125, labels.f, false)}
<text x="300" y="215" font-size="12" text-anchor="middle" fill="var(--ink-soft)">${labels.foot}</text>
</svg><figcaption>${labels.cap}</figcaption></figure>`;
};

export default {
  id: 'ch5b', n: '5B', name: 'Spice Heat & Pairing', emoji: '🌡️', blurb: 'Which spice, what temperature, what partner',
  label: 'Chapter 5B · Spice Heat & Pairing', accent: 'spice',
  cover: 'spiceheat-1',
  pages: [
    L({ slug: 'spiceheat-1', num: '5B.1', title: 'The Spice Temperature Map',
      sub: 'Every spice has a window. Below it, nothing happens. Above it, it burns.',
      key: 'Aroma in spices lives in oils that release between about 140°C and 180°C. Seeds survive the top of that range. Powders and delicate seeds do not. Water caps everything at 100°C.',
      fig: ladder({ aria: 'Oil temperature ladder from 100 to 220 degrees with spice zones',
        a: ['Water boils:', 'powders safe'], b: ['Hing, methi,', 'ajwain'], c: ['Cumin, fennel,', 'whole garam'], d: ['Mustard pops,', 'curry leaves'], e: ['Burn / smoke', 'zone'], f: ['Powders in', 'masala'],
        foot: 'Approximate oil temperature (°C). Home oil for tadka sits around 160–180°C.',
        cap: 'Each spice belongs in a band. Go past it and the flavour turns bitter.' }),
      table: tbl(['Spice', 'Best oil temp', 'Time', 'Ready when', 'Burnt when'], [
        ['Mustard seeds (rai)', '170–180°C', '20–40 s', 'Pop and dance; grey turns darker', 'Smell acrid, seeds black'],
        ['Cumin (jeera)', '160–175°C', '15–30 s', 'Sizzles, one shade darker, nutty smell', 'Black, bitter, smoky'],
        ['Curry leaves', '160–180°C', '5–10 s', 'Crackle, turn glossy and crisp', 'Brown and papery'],
        ['Dried red chilli', '150–165°C', '5–15 s', 'Darker red, puffs slightly', 'Black; coughing smoke'],
        ['Urad / chana dal (tadka)', '160–170°C', '30–45 s', 'Light golden', 'Dark brown, hard'],
        ['Whole garam (clove, cinnamon, cardamom, bay, peppercorn)', '150–170°C', '30–60 s', 'Cloves swell, cardamom puffs, smell sweet-warm', 'Bay leaf black, harsh smell'],
        ['Fennel (saunf)', '150–165°C', '10–20 s', 'Sweet smell, light tan', 'Dark brown, bitter'],
        ['Nigella (kalonji)', '150–170°C', '~10 s', 'Crackles, oniony smell', 'Acrid'],
        ['Carom (ajwain)', '145–160°C', '5–10 s', 'Sharp thyme smell', 'Dark, harsh'],
        ['Fenugreek seeds (methi)', '140–155°C', '10–20 s', 'Reddish-golden only', 'Brown = very bitter'],
        ['Hing (asafoetida)', '140–160°C', '2–5 s', 'Garlicky smell, foams', 'Brown, burnt-rubber smell'],
        ['Ginger-garlic paste', 'starts ~100°C, rises', '1–2 min', 'Raw smell gone, sticks less', 'Garlic brown and bitter'],
        ['Turmeric, chilli, coriander, cumin powders', '100–130°C (with moisture)', '20–60 s', 'Oil separates, raw smell gone', 'Dark, bitter, dull'],
        ['Garam masala, kasuri methi', 'residual heat, under 100°C', 'last 1–2 min', 'Fragrant', 'Flat or bitter if cooked long'],
      ]),
      what: ['Aroma compounds are oils. Fat pulls them out, heat speeds that up.', 'Each spice has a point where its aroma is fully out and a higher point where its sugars and oils scorch.', 'Small, dry things (powders, methi, hing) cross that line in seconds. Big seeds and whole spices take longer.', 'As soon as water enters the pan (onion, tomato, splash of water), the temperature drops to about 100°C. That is the safe zone for powders.'],
      achieve: [['Heat oil until it shimmers, then test with one cumin seed: an instant sizzle means about 160–170°C.', 'Add the toughest spice first, the most fragile last.', 'Lower the flame or pull the pan off before powders go in.', 'Add something wet (onion, tomato, water) to lock the temperature at 100°C.', 'Taste and smell: nutty and sweet is right, sharp and bitter is too far.'],
        [['No thermometer', 'one seed test: no sizzle = too cold, instant sizzle = ready, smoke = too hot'], ['Mustard oil', 'heat to first smoke to remove raw pungency, then let it cool 30 s before spices'], ['Ghee', 'gives a wider safe window; spices bloom gently and taste rounder'], ['Butter alone', 'its milk solids burn near 150°C; mix with oil for tadka']]],
      spot: ['Right: sizzle, a burst of aroma, seeds change shade slightly.', 'Too cold: no sound, seeds sink and soak oil, raw taste.', 'Too hot: smoke, seeds turn black in seconds, bitter smell.'],
      avoid: ['Adding powders into very hot dry oil. They burn in 5 seconds.', 'Using a burnt tadka "because it is only a little". Bitterness spreads into the whole dish. Start again.', 'Smoking oil before every tadka (except mustard oil).'],
      tr: 'Heat oil, drop one cumin seed every 20 seconds. Note when it first sizzles, when it browns nicely, and when it turns black. That is your stove\'s spice clock.',
      rem: 'Seeds in hot oil, powders in a wet masala, garam masala at the end.' }),

    L({ slug: 'spiceheat-2', num: '5B.2', title: 'The Tadka Order',
      sub: 'Toughest first, most fragile last.',
      key: 'A tadka is a relay race. Each spice goes in when the oil is right for it, and the next one is added just as the last one finishes.',
      table: tbl(['Order', 'What goes in', 'Why here'], [
        ['1', 'Mustard seeds, urad/chana dal', 'Need the highest heat; take the longest'],
        ['2', 'Cumin, fennel, whole garam, dried red chilli', 'Medium-high heat; bloom in 15–40 s'],
        ['3', 'Methi seeds, ajwain, kalonji', 'Burn fast; go in once oil has cooled slightly'],
        ['4', 'Curry leaves, green chilli', 'Contain water: they sputter and drop the oil temperature'],
        ['5', 'Hing', 'Burns in seconds; always last in dry oil'],
        ['6', 'Onion / ginger-garlic / tomato', 'Water drops heat to ~100°C'],
        ['7', 'Powders (turmeric, chilli, coriander, cumin)', 'Safe now because water protects them'],
        ['8', 'Garam masala, kasuri methi, fresh coriander', 'At the end, off high heat'],
      ]),
      what: ['Each new addition cools the oil a little, which protects the next spice.', 'Wet ingredients like curry leaves act as a brake on temperature.', 'Powders are the most fragile because they have huge surface area.'],
      achieve: [['Keep all spices measured and ready next to the stove. A tadka moves too fast to open jars.', 'Heat oil to shimmering, then add the first group.', 'Wait for the cue (pop, sizzle, colour) before the next group.', 'Lower the flame before methi, ajwain and hing.', 'Pour the tadka onto dal at once, or add onion straight away.'],
        [['South Indian (sambar, poriyal)', 'mustard → urad dal → red chilli → curry leaves → hing'], ['North Indian dal tadka', 'ghee → cumin → red chilli → garlic → hing → chilli powder off heat'], ['Bengali panch phoron', 'all five seeds together on medium; stop when mustard pops and methi is reddish'], ['Gujarati kadhi', 'ghee → mustard, cumin → methi → cloves, cinnamon → curry leaves → hing'], ['Chole / rajma masala', 'cumin, bay leaf → onion → ginger-garlic → tomato → powders']]],
      spot: ['A good tadka smells layered: nutty, then sharp, then garlicky.', 'Seeds look shiny and separate, not black and clumped.'],
      avoid: ['Putting all spices in at once. The tough ones stay raw while the fragile ones burn.', 'Adding hing first. It burns before anything else is ready.'],
      tr: 'Make two dal tadkas: one with every spice added together, one in the correct order. Taste both on plain dal.',
      rem: 'Toughest first, wet things as brakes, hing last, powders after water.' }),

    L({ slug: 'spiceheat-3', num: '5B.3', title: 'Powders and the Water Shield',
      sub: 'Water keeps powdered spices from burning.',
      key: 'Ground spices burn above roughly 140°C in seconds. Water cannot get hotter than 100°C, so a little moisture keeps powders safe while they cook out.',
      what: ['Powder has a huge surface, so all of it heats at once.', 'Chilli powder carries colour (fat-soluble) and heat (capsaicin, also fat-soluble). It needs fat, but gentle fat.', 'Turmeric tastes raw and earthy until cooked 30–60 s; burnt it turns bitter and muddy.', 'Coriander powder has sugars that scorch quickly, making the masala taste burnt.'],
      achieve: [['Lower the flame before adding powders.', 'Mix powders with 2–3 spoons of water into a paste first, or add them after tomato or onion.', 'Cook stirring until oil separates from the masala (bhunao), 3–8 minutes on medium.', 'If the masala sticks, add a splash of water rather than more oil or more heat.', 'Taste: no raw powdery feel on the tongue.'],
        [['Kashmiri chilli for colour', 'add to warm (not smoking) oil for 5 s off heat, or as a paste — the oil turns bright red'], ['Turmeric', 'add with onion or with the paste; never alone in very hot oil'], ['Coriander powder', 'always with moisture; it burns fastest'], ['Cumin powder', 'mid-way or at the end, roasted cumin powder raw on raita'], ['Sambar / rasam powder', 'add into the simmering liquid; boil 5 min']]],
      spot: ['Cooked: oil floats at the edges, colour is deep, smell is round.', 'Raw: dusty smell, grainy feel, pale colour.', 'Burnt: dark brown, bitter, smoky.'],
      avoid: ['Dropping powders into smoking oil for "more colour". You get bitterness instead.', 'Adding powder at the very end of a curry. It stays raw.'],
      tr: 'Cook one spoon of chilli powder in hot oil alone, another as a paste with water in warm oil. Compare colour and taste.',
      rem: 'Powders need water as a shield and time to cook out.' }),

    L({ slug: 'spiceheat-4', num: '5B.4', title: 'Getting the Best Out of Each Spice',
      sub: 'Some spices want fat, some want water, some want no heat at all.',
      key: 'Match each spice to its carrier: fat, water, dry heat or no heat. The same spice gives very different results in each.',
      table: tbl(['Spice', 'Best carrier', 'Best method', 'Tip'], [
        ['Turmeric', 'Fat', 'Cook 30–60 s in masala', 'Black pepper helps the body absorb curcumin'],
        ['Chilli (colour & heat)', 'Fat', 'Warm oil, low heat', 'Kashmiri for colour, Guntur/Byadgi for heat'],
        ['Saffron', 'Warm milk or water', 'Soak 15–20 min at 50–70°C', 'Never fry; boiling dulls it'],
        ['Cardamom', 'Fat or milk', 'Crush pods lightly', 'Seeds only for sweets; whole pod for rice'],
        ['Fennel', 'Fat', 'Bloom 10–20 s or crush', 'Roasted fennel powder at the end'],
        ['Cumin', 'Fat or dry roast', 'Tadka, or dry roast and grind', 'Roasted powder on raita and chaat'],
        ['Kasuri methi', 'None', 'Crush between palms, add last', 'Warm in a dry pan 20 s for more aroma'],
        ['Hing', 'Fat or water', 'Pinch in tadka, or dissolve in water', 'Compound hing is milder than pure'],
        ['Black pepper', 'Fat', 'Crush fresh, add late', 'Long cooking makes it harsh'],
        ['Amchur, chaat masala, black salt', 'None', 'Sprinkle at the end', 'Heat kills their tang and sulphur smell'],
        ['Tamarind, kokum', 'Water', 'Soak and simmer', 'Add after dal or beans are soft'],
        ['Bay leaf, cinnamon, clove', 'Fat then liquid', 'Bloom, then long simmer', 'Remove before serving'],
      ]),
      what: ['Fat-soluble: chilli colour, capsaicin, curcumin, most seed aromas.', 'Water-soluble: saffron colour, tamarind sourness, much of hing.', 'Heat-sensitive: kasuri methi, amchur, black salt, fresh herbs, garam masala top notes.'],
      achieve: [['Ask: does this spice want fat, water, dry heat or none?', 'Bloom fat-soluble spices in oil or ghee.', 'Soak water-soluble ones and add with liquid.', 'Keep fragile ones for the last minute or the plate.', 'Grind fresh where you can; whole spices keep flavour much longer.'],
        [['Haldi doodh', 'turmeric + pinch of black pepper + a little ghee in hot milk'], ['Biryani', 'saffron soaked in warm milk, drizzled on top layer before dum'], ['Chaat', 'roasted cumin, chaat masala and black salt raw, at the end'], ['Butter chicken-style paneer', 'kasuri methi crushed in at the last minute'], ['Rasam', 'tamarind water simmered, pepper-cumin crushed and added late']]],
      spot: ['A spice used right tastes clear and bright.', 'A spice used wrong tastes dusty, flat or harsh.'],
      avoid: ['Frying saffron or amchur.', 'Boiling garam masala for 30 minutes.', 'Adding tamarind before beans are soft — they stay hard.'],
      tr: 'Steep saffron in warm milk for 20 minutes and drop a few threads straight into a pot. Compare colour and aroma.',
      rem: 'Right carrier, right time: fat, water, dry heat or none.' }),

    L({ slug: 'spiceheat-5', num: '5B.5', title: 'Combinations That Work',
      sub: 'Classic blends balance earthy, warm, sharp, sour and bitter.',
      key: 'Good blends have a base, a lift and an accent: an earthy base (cumin, coriander), warmth or heat (pepper, chilli, cinnamon) and a small sharp or bitter accent (methi, ajwain, hing).',
      table: tbl(['Combination', 'Region / dish', 'Why it works'], [
        ['Cumin + hing + red chilli + ghee', 'North Indian dal tadka', 'Nutty, savoury, gentle heat; ghee carries all'],
        ['Mustard + urad dal + curry leaves + hing + red chilli', 'South Indian tadka', 'Pungent, crunchy, citrusy-leafy aroma'],
        ['Panch phoron (mustard, cumin, fennel, nigella, fenugreek)', 'Bengal, Odisha', 'Sweet, bitter, sharp and earthy in balance'],
        ['Cumin + coriander (1:2)', 'Almost every curry', 'Earthy base plus citrus lift'],
        ['Cinnamon + clove + cardamom + bay', 'Pulao, biryani, korma', 'Warm and sweet aroma, no heat'],
        ['Ajwain + hing', 'Pakora, puri, chole, rajma', 'Sharp and savoury; traditionally used with heavy beans and fried food'],
        ['Fennel + dry ginger (saunth)', 'Kashmiri cooking', 'Sweet-warm without onion or garlic'],
        ['Black pepper + cumin', 'Rasam, pongal', 'Clean heat with earthiness'],
        ['Amchur + black salt + roasted cumin', 'Chaat masala', 'Sour, sulphurous, smoky'],
        ['Methi seeds + mustard + hing', 'Pickles (achar)', 'Bitter-pungent backbone that holds strong flavours'],
        ['Cardamom + saffron', 'Kheer, shrikhand, sweets', 'Floral meets honeyed'],
        ['Ginger + garlic + green chilli', 'Base paste', 'Sharp, fresh heat that supports any masala'],
      ]),
      what: ['Strong spices need a softer base to sit on.', 'Opposites balance: sweet fennel against bitter methi, sour amchur against earthy cumin.', 'Regional blends grew around local oils: mustard oil in the east, coconut oil in the south, ghee in the north.'],
      achieve: [['Start with a base pair: cumin + coriander.', 'Add one heat: chilli or black pepper.', 'Add one warm note if the dish is rich: cinnamon, clove or cardamom.', 'Add one sharp accent in small amounts: methi, ajwain or hing.', 'Finish with something fresh or sour: coriander leaves, lemon, amchur.'],
        [['Everyday sabzi', 'cumin, turmeric, chilli, coriander powder, amchur at end'], ['Rich paneer gravy', 'bay, cardamom, clove in oil; cumin-coriander; garam masala + kasuri methi to finish'], ['Light dal', 'cumin, hing, turmeric; ghee tadka with red chilli'], ['Bengali sabzi', 'panch phoron in mustard oil, turmeric, green chilli'], ['Kerala-style', 'coconut oil, mustard, curry leaves, pepper']]],
      spot: ['A good blend tastes like one flavour, not a list of spices.', 'If one spice shouts, the ratio is off.'],
      avoid: ['Using every spice in the cupboard. Four to six well-chosen spices is usually enough.', 'Copying a blend without its oil; panch phoron in ghee tastes very different from mustard oil.'],
      tr: 'Make the same potato sabzi twice: once with cumin + coriander + chilli, once with panch phoron in mustard oil. Notice how the spices change the dish.',
      rem: 'Earthy base, one heat, one warmth, one sharp accent.' }),

    L({ slug: 'spiceheat-6', num: '5B.6', title: 'What Not to Cook Together',
      sub: 'Most clashes are about timing and dominance, not danger.',
      key: 'No common Indian spice is unsafe with another. The real problems are spices that need different temperatures going in together, and strong spices drowning delicate ones.',
      table: tbl(['Avoid', 'What goes wrong', 'Do this instead'], [
        ['Methi seeds + mustard together in very hot oil', 'Methi burns bitter before mustard pops', 'Mustard first; methi once popping starts, on lower flame'],
        ['Hing at the start with whole spices', 'Hing burns in 5 s, tastes like burnt rubber', 'Add hing last, just before onion or dal'],
        ['Powders + seeds at the same moment', 'Powders burn while seeds are still raw', 'Seeds first, then wet ingredient, then powders'],
        ['Garam masala at the start of a long cook', 'Top notes vanish; clove and pepper turn harsh', 'Whole spices early, ground garam masala at the end'],
        ['Heavy clove + star anise + cinnamon in a light dish', 'Medicinal taste, hides vegetables', 'Use 1–2 cloves, small cinnamon; skip star anise'],
        ['Ajwain + garam masala in large amounts', 'Two strong aromas fight', 'Pick one lead spice'],
        ['Saffron with strong garam masala', 'Saffron is lost', 'Keep saffron dishes lightly spiced'],
        ['Tamarind / amchur / tomato with dal or beans still hard', 'Acid stops softening; they stay hard', 'Cook legumes soft first, then add sour'],
        ['Kasuri methi, amchur, black salt boiled long', 'Aroma and tang disappear', 'Add in the final minute or on the plate'],
        ['Turmeric in milk sweets or white gravies', 'Colour and earthy taste clash', 'Use saffron or cardamom there'],
        ['Curry leaves into smoking oil with powders', 'Splatter plus burnt powder', 'Curry leaves on whole-seed tadka only'],
      ]),
      what: ['Clashes come from three things: different burn points, one spice overpowering another, and acid blocking softening.', 'Delicate spices (saffron, cardamom, fennel) are easily hidden by strong ones (clove, ajwain, methi).', 'More spices does not mean more flavour; it usually means muddier flavour.'],
      achieve: [['Group spices by temperature, not by habit.', 'Choose one lead spice per dish and let others support it.', 'Keep strong spices (clove, methi, ajwain, star anise) to pinches.', 'Add sour ingredients only after legumes are tender.', 'Taste before adding a second dose of anything.'],
        [['Methi in sambar tadka', 'mustard pops → flame low → a few methi seeds → hing'], ['Pulao', 'whole spices, usually no powders; turmeric only a pinch if at all'], ['Rajma', 'pressure-cook plain first, then add tomato masala'], ['Kheer', 'cardamom or saffron, not both heavily, never garam masala']]],
      spot: ['Bitter edge: burnt methi, hing or powder.', 'Medicinal taste: too much clove or star anise.', 'Hard beans in a good gravy: acid added too early.'],
      avoid: ['Fixing a bitter dish with more spices. Fix the cause next time.', 'Assuming "more garam masala = more flavour".'],
      tr: 'Fry a few methi seeds with mustard in very hot oil, and another batch after the mustard pops on low flame. Taste both.',
      rem: 'Separate by temperature, lead with one spice, add sour late.' }),

    L({ slug: 'spiceheat-7', num: '5B.7', title: 'Dry Roasting Spices',
      sub: 'No oil, low flame, toasting releases deeper flavour.',
      key: 'Dry roasting turns raw spice into toasty, deeper flavour. A heavy pan on low-medium heat (about 120–150°C at the surface) and constant movement is the method.',
      table: tbl(['Spice', 'Time on low-medium', 'Ready when'], [
        ['Coriander seeds', '3–4 min', 'Light brown, citrus-toasty smell'],
        ['Cumin seeds', '2–3 min', 'Two shades darker, nutty'],
        ['Fennel', '2 min', 'Light tan, sweet smell'],
        ['Dried red chilli', '1–2 min', 'Crisp, darker red'],
        ['Black pepper', '1–2 min', 'Crackles, sharp smell'],
        ['Methi seeds', '1 min, low flame', 'Reddish-golden only'],
        ['Cinnamon, clove, cardamom', '1–2 min', 'Fragrant; cloves swell'],
        ['Kasuri methi', '20–30 s', 'Crisp, crushable'],
        ['Chana / urad dal (for podi)', '4–6 min', 'Golden'],
      ]),
      what: ['Heat dries spices and starts browning reactions, adding toasty notes.', 'Roasted spices grind finer and smell stronger.', 'Big seeds need longer, small and bitter seeds much less.'],
      achieve: [['Roast each spice separately, or start with the slowest and add the faster ones later.', 'Keep the flame low-medium and keep stirring.', 'Take off at the right shade; the hot pan keeps cooking, so tip them onto a plate.', 'Cool fully before grinding, or the powder turns pasty.', 'Store in an airtight jar; use within 1–2 months.'],
        [['Garam masala', 'roast coriander, cumin, pepper; then cinnamon, clove, cardamom, bay; cool and grind'], ['Bhuna jeera powder', 'roast cumin to dark brown, grind; use raw on raita, chaat, buttermilk'], ['Sambar powder', 'roast dals, coriander, chilli, methi separately; cool and grind'], ['Rasam powder', 'pepper, cumin, coriander, chilli lightly roasted']]],
      spot: ['Right: even colour, strong toasty smell.', 'Wrong: black specks, smoke, bitter taste.'],
      avoid: ['High flame. The outside burns while the inside stays raw.', 'Roasting methi with coriander for the same time.'],
      tr: 'Grind raw cumin and roasted cumin. Sprinkle each on curd and compare.',
      rem: 'Low flame, keep moving, tip out at the right shade.' }),

    L({ slug: 'spiceheat-8', num: '5B.8', title: 'Recap & Practice',
      sub: 'Temperature, order, carrier, partner.',
      key: 'For any spice ask four questions: what temperature, what order, what carrier (fat, water, none) and what partner.',
      table: tbl(['Question', 'Quick answer'], [
        ['Hot oil 160–180°C?', 'Whole seeds: mustard, cumin, fennel, whole garam, curry leaves'],
        ['Lower oil 140–155°C?', 'Methi, ajwain, kalonji, hing'],
        ['With water ~100°C?', 'Turmeric, chilli, coriander and cumin powders'],
        ['End or off heat?', 'Garam masala, kasuri methi, amchur, chaat masala, black salt'],
        ['Soak?', 'Saffron (warm milk), tamarind, kokum'],
      ]),
      what: ['Every spice has a working temperature window.', 'Order protects fragile spices.', 'Water is the shield for powders.', 'Good blends balance base, heat, warmth and accent.'],
      achieve: [['Lay out spices in the order they go in.', 'Test oil with one seed.', 'Add seeds, then wet ingredients, then powders, then finishing spices.', 'Taste and adjust at the end.'],
        [['Jeera aloo', 'cumin in hot oil → potato → turmeric, chilli, coriander with a splash of water → amchur at end'], ['Dal tadka', 'ghee → cumin → red chilli → hing → off heat chilli powder → pour'], ['Sambar', 'powder into simmering dal; mustard-methi-curry leaf-hing tadka on top']]],
      spot: ['Every layer of spice smells clear.', 'No bitter edge at the end.'],
      avoid: ['Rushing the tadka on high flame.', 'Adding everything at once.'],
      tr: 'Cook a simple jeera aloo following the full temperature order. Write down the time each step took on your stove.',
      rem: 'Temperature, order, carrier, partner.' }),
  ],
};
