const li = a => a.map(x => `<li>${x}</li>`).join("");
const tbl = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const how = (steps, ex) => `<h2>How to achieve it</h2>
<ol class="how">${li(steps)}</ol>
<ul class="how-ex">${ex.map(([k, v]) => `<li><strong>${k}</strong> — ${v}</li>`).join("")}</ul>`;
const L = ({ slug, num, title, sub, key, fig = "", table = "", what, achieve, spot, avoid, tr, rem }) => ({
  slug, num, title, sub,
  body: `<p class="key">${key}</p>
${fig}${table}
<h2>What's happening</h2>
<ul>${li(what)}</ul>
${how(...achieve)}
<h2>How to spot it</h2>
<ul>${li(spot)}</ul>
<h2>Avoid</h2>
<ul>${li(avoid)}</ul>
<div class="try"><strong>Try it</strong><p>${tr}</p></div>
<p class="remember">${rem}</p>`,
});
// horizontal bar figure: rows [label, value, text, colour], max = scale
const bars = (aria, rows, max, cap) => `<figure class="fig"><svg viewBox="0 0 600 ${rows.length * 34 + 20}" role="img" aria-label="${aria}">${rows.map(([l, v, t, c], i) => `<text x="10" y="${i * 34 + 30}" font-size="13" fill="var(--ink)">${l}</text><rect x="200" y="${i * 34 + 14}" width="${Math.max(6, v / max * 300)}" height="22" rx="4" fill="var(--${c})" fill-opacity=".75" stroke="var(--ink)"/><text x="${200 + Math.max(6, v / max * 300) + 8}" y="${i * 34 + 30}" font-size="13" font-weight="700" fill="var(--ink)">${t}</text>`).join("")}</svg><figcaption>${cap}</figcaption></figure>`;
// colour swatch strip: items [label, sub, fill, opacity]
const swatch = (aria, items, cap) => { const w = 570 / items.length; return `<figure class="fig"><svg viewBox="0 0 600 150" role="img" aria-label="${aria}">${items.map(([l, s, c, o], i) => `<circle cx="${15 + i * w + w / 2}" cy="55" r="${Math.min(36, w / 2 - 6)}" fill="var(--${c})" fill-opacity="${o}" stroke="var(--ink)" stroke-width="1.5"/><text x="${15 + i * w + w / 2}" y="${112}" font-size="13" font-weight="700" text-anchor="middle" fill="var(--ink)">${l}</text><text x="${15 + i * w + w / 2}" y="132" font-size="12" text-anchor="middle" fill="var(--ink-soft)">${s}</text>`).join("")}</svg><figcaption>${cap}</figcaption></figure>`; };

export default {
  id: 'ch12b', n: '12B', name: 'Masala Pastes & Storage', emoji: '🫙', blurb: 'Make once, cook all week: pastes, bases and powders',
  label: 'Chapter 12B · Masala Pastes & Storage', accent: 'spice',
  cover: 'paste-1',
  pages: [
    L({ slug: 'paste-1', num: '12B.1', title: 'Ginger-Garlic Paste',
      sub: 'One jar that saves ten minutes every day, if it is made and stored right.',
      key: 'Use equal parts peeled ginger and garlic (or 1 part ginger to 2 parts garlic for stronger flavour), grind with a little oil and salt, and keep it cold. Salt and oil slow down spoilage and browning.',
      fig: bars('Shelf life of ginger-garlic paste by storage method', [['Counter', 0.2, 'under 4 h', 'hot'], ['Fridge, no salt/oil', 5, '4–5 days', 'warm'], ['Fridge, salt + oil', 14, '1–2 weeks', 'veg'], ['Freezer cubes', 90, '2–3 months', 'cool']], 90, 'Approximate keeping time of ginger-garlic paste.'),
      table: tbl(['Per 100 g peeled ginger + garlic', 'Amount', 'Job'], [['Salt', '1 tsp (about 5 g)', 'Draws out water, slows bacteria'], ['Oil (neutral)', '1 tbsp (15 ml)', 'Seals the top, eases grinding'], ['Water', '1–2 tbsp only if needed', 'More water = shorter life'], ['Lemon juice or vinegar (optional)', '1 tsp', 'Acid keeps colour and slows growth']]),
      what: ['Cut garlic and ginger release enzymes and moisture. Left warm, they spoil in hours.', 'Salt pulls water out of the paste so bacteria and mould cannot grow as easily.', 'A thin layer of oil on top keeps air off. Air causes browning and a flat smell.', 'Cold slows everything. Freezing stops it almost fully.'],
      achieve: [['Dry the peeled ginger and garlic fully. Wet cloves make a short-lived paste.', 'Grind with salt and oil, adding water only if the blades stall.', 'Pack into a clean, dry glass jar. Press flat and pour a thin layer of oil on top.', 'Keep in the fridge. Always use a dry spoon, never a wet one.', 'For long storage, freeze flat in ice-cube trays; move cubes into a bag once solid.'],
        [['Daily sabzi, dal', '1 cube (about 1 tbsp) per 2–3 servings, straight into hot oil'], ['Gravy base', 'add the frozen cube to oil without thawing; it releases moisture, so fry 1–2 min'], ['Marinades', 'thaw 1 cube in the bowl for 10 min']]],
      spot: ['Fresh: pale cream, sharp clean smell, oil layer intact.', 'Going off: sour or fermented smell, bubbles, grey-green fuzz, slimy feel.', 'A blue-green tinge in garlic can be harmless (a reaction with acid), but if it also smells off, throw it out.'],
      avoid: ['Putting a wet spoon in the jar.', 'Leaving the jar on the counter after cooking.', 'Mixing old paste with new paste.', 'Using paste that smells sour just because it looks fine.'],
      tr: 'Make two small jars: one with salt and oil, one with neither. Open both after 7 days and compare smell and colour.',
      rem: 'Dry ingredients, salt, oil on top, cold, dry spoon.' }),

    L({ slug: 'paste-2', num: '12B.2', title: 'Green Chutney That Stays Green',
      sub: 'Brown chutney is oxidised chutney. Heat and air are the enemies.',
      key: 'Coriander and mint turn dark when warm blades, long grinding and air break open their cells. Grind cold and fast, add acid, and stop early.',
      fig: swatch('Colour of chutney under different handling', [['Fresh', 'bright green', 'veg', 0.85], ['Ice + lemon', 'day 2', 'veg', 0.65], ['Plain', 'day 2', 'warm', 0.6], ['Left warm', 'in hours', 'char', 0.6]], 'Cold and acid hold the green; warmth and air turn it olive, then brown.'),
      what: ['Chlorophyll (green) is destroyed by heat, air and plant enzymes.', 'Friction in the grinder warms the chutney by several degrees. That alone dulls it.', 'Lemon juice or citric acid slows browning enzymes. But strong acid for long turns chlorophyll olive, so add near the end.', 'Blanching coriander or mint for 10 seconds in boiling water switches off the enzymes and locks the green.'],
      achieve: [['Wash and dry the leaves; include tender stems, they hold flavour.', 'Optional: dip leaves in boiling water for 10 s, then straight into ice water for 30 s; squeeze dry.', 'Put 2–3 ice cubes in the grinder instead of water.', 'Add green chilli, salt, a pinch of sugar, then pulse for 20–30 s. Add lemon juice last.', 'Store in a glass jar, pressed down, with a film of oil on top. Fridge 3–4 days, or freeze in cubes for 1 month.'],
        [['Coriander-mint chutney (chaat)', 'ice + lemon, no blanching, best the same day'], ['Dhokla / sandwich chutney', 'blanch 10 s for a stable green'], ['Coconut-coriander chutney', 'grind coconut first, add leaves for the last 10 s only'], ['Hara bhara kebab mix', 'blanch spinach 30 s, squeeze, chill before mixing']]],
      spot: ['Good: bright green, grassy, sharp smell.', 'Oxidised: olive or brown, flat smell.', 'Spoiled: sour, bubbly, slimy.'],
      avoid: ['Grinding for minutes in a warm mixer jar.', 'Using hot water to loosen it.', 'Adding lemon at the start of a long grind.', 'Adding curd or tomato before storing; mix it in just before serving.'],
      tr: 'Make half a batch with ice and half with room-temperature water. Leave both on the counter for 1 hour and compare colour.',
      rem: 'Cold, fast, a little acid, blanch if it must stay green.' }),

    L({ slug: 'paste-3', num: '12B.3', title: 'Onion-Tomato Base: Batch Cook and Freeze',
      sub: 'Cook the long step once, then finish dinner in 15 minutes.',
      key: 'Most North Indian gravies start with onion, ginger-garlic and tomato cooked until oil separates. Do that in bulk, cool quickly and freeze in portions.',
      fig: bars('Base masala steps and time per kg', [['Onion to golden', 18, '15–20 min', 'warm'], ['Add ginger-garlic', 3, '2–3 min', 'veg'], ['Tomato until oil separates', 12, '10–15 min', 'hot'], ['Cool fully', 40, 'within 1 h', 'cool']], 40, 'Typical timings for 1 kg onion with 1 kg tomato on medium heat.'),
      table: tbl(['Ingredient (makes about 8 portions)', 'Amount'], [['Onions, finely chopped', '1 kg'], ['Tomatoes, chopped or pureed', '1 kg'], ['Ginger-garlic paste', '100 g (about 6 tbsp)'], ['Oil or ghee', '100 ml'], ['Salt', '2 tsp'], ['Turmeric and chilli powder', '1 tsp each, optional'], ['Whole spices (cumin, bay leaf)', 'optional']]),
      what: ['Slow browning of onion creates sweetness and a deep savoury base (Maillard reaction).', 'Tomato is mostly water. Cooking drives it off until oil shows at the edges. Less water means the base keeps better.', 'Cooling fast keeps it out of the 5–60°C danger zone where bacteria multiply.', 'Freezing portions stops spoilage and lets you thaw just what you need.'],
      achieve: [['Heat oil on medium. Fry onions with a pinch of salt for 15–20 minutes until golden brown.', 'Add ginger-garlic paste; cook 2–3 minutes until the raw smell goes.', 'Add tomato (and powders). Cook 10–15 minutes, mashing, until the oil clearly separates.', 'Blend smooth if you want a restaurant-style base.', 'Spread in a wide tray to cool within 1 hour. Pack 100 g portions in freezer bags, press flat, label and freeze up to 3 months. Fridge: 4–5 days.'],
        [['Paneer butter masala', '2 portions + cream, kasuri methi, garam masala'], ['Chole / rajma', '1 portion + boiled legumes + chole masala'], ['Mixed veg curry', '1 portion + vegetables + water, 10 min simmer'], ['Dal fry', 'stir 1 portion into plain boiled dal']]],
      spot: ['Done: dark and glossy, oil visibly floats, raw tomato smell gone.', 'Not done: pale, wet, sour. It spoils faster and tastes raw.', 'Freezer burn: dry white patches. Safe but dull; use quickly.'],
      avoid: ['Putting hot masala straight into the fridge in a deep pot.', 'Freezing in one large block.', 'Re-freezing after thawing.', 'Leaving it out overnight.'],
      tr: 'Cook a 500 g onion and 500 g tomato base, freeze 4 portions, and make a quick paneer or mixed-veg curry on a busy evening. Time yourself.',
      rem: 'Cook out the water, cool quickly, freeze flat in portions.' }),

    L({ slug: 'paste-4', num: '12B.4', title: 'Coconut Pastes for South Indian Dishes',
      sub: 'Fresh coconut is delicate. Handle it fast and cold.',
      key: 'A coconut masala (ground coconut with chilli, cumin or roasted gram) thickens and enriches kurma, avial, sambar and kootu. It spoils quickly because of its fat and moisture. Make it fresh or freeze it.',
      table: tbl(['Paste', 'Typical ingredients (for 4 servings)', 'Use'], [['Plain coconut paste', '1 cup grated coconut, 1–2 green chillies, 1/2 tsp cumin, little water', 'Avial, poriyal, kootu'], ['Kurma masala', '1/2 cup coconut, 1 tbsp roasted gram, 1 tsp poppy seeds or cashew, 2 chillies, 1/2 tsp fennel', 'Veg kurma'], ['Roasted coconut masala', 'Coconut browned 8–10 min with red chilli, coriander seed, urad dal', 'Karnataka-style sambar, kootu'], ['Coconut-green chilli', '1 cup coconut, 2 green chillies, ginger, cumin', 'Mor kuzhambu base']]),
      what: ['Fresh coconut is mostly fat and water. At room temperature it turns sour in about 6–8 hours.', 'Grinding warms it. Use cold water to keep it fresh.', 'Roasting removes moisture, deepens flavour and lets roasted masala keep up to a week in the fridge.', 'Frozen grated coconut keeps 2–3 months and works well in pastes.'],
      achieve: [['Use fresh grated coconut. Brown spots or a sour smell means it is old.', 'For a wet paste, grind with cold water and a pinch of salt; add only enough water to move the blades.', 'For roasted masala, dry roast spices and coconut on low heat 8–10 minutes until golden; cool, then grind.', 'Use fresh paste within 6–8 hours at room temperature, or 2 days in the fridge.', 'To keep longer, freeze in cubes (1 cube = 2 tbsp) for up to 2 months.'],
        [['Avial', 'add coconut-cumin paste after vegetables are cooked; do not boil more than 2 minutes'], ['Sambar', 'add roasted coconut masala with the dal'], ['Kurma', 'add coconut-cashew paste and simmer 5–8 min; do not boil hard'], ['Thoran', 'use grated coconut dry, 2 min before serving']]],
      spot: ['Fresh: milky white or lightly golden, sweet-nutty smell.', 'Sour or soapy smell, grey colour: do not use.', 'Split or curdled after cooking: boiled too hard or too old.'],
      avoid: ['Boiling coconut gravies hard for a long time.', 'Leaving ground coconut out all day.', 'Using hot water to grind.', 'Thawing frozen paste and re-freezing.'],
      tr: 'Make coconut-cumin paste with cold water and with warm water. Leave both for 4 hours and smell them.',
      rem: 'Grind cold, use quickly or freeze in cubes; roast to keep longer.' }),

    L({ slug: 'paste-5', num: '12B.5', title: 'Whole-Spice Masala Powders',
      sub: 'Garam masala, chaat masala, sambar powder: roast, cool, grind, store.',
      key: 'Whole spices hold flavour for 1–2 years. Ground, they lose most aroma in 3–6 months. Roast lightly, cool completely, grind in small batches and store airtight.',
      fig: bars('Shelf life of whole versus ground spices', [['Whole spices', 24, '18–24 months', 'veg'], ['Roasted + ground masala', 6, '4–6 months', 'warm'], ['Ground, humid weather', 2, '1–2 months', 'hot']], 24, 'Approximate months before aroma fades noticeably.'),
      table: tbl(['Masala', 'Main ingredients', 'Roast', 'Keeps (airtight, cool, dark)'], [['Garam masala', 'Cumin, coriander, black pepper, cloves, cinnamon, cardamom, bay, mace', '2–3 min on low, until fragrant', '4–6 months'], ['Chaat masala', 'Roasted cumin, black salt, amchur, dried mint, ajwain, pepper, dry ginger', 'Roast cumin only, 1–2 min', '3–4 months'], ['Sambar powder', 'Coriander seed, red chilli, toor dal, chana dal, fenugreek, mustard, curry leaves, turmeric', 'Dals 3 min, spices 2 min, low heat', '2–3 months'], ['Rasam powder', 'Coriander seed, pepper, cumin, toor dal, red chilli', '2–3 min', '2–3 months']]),
      what: ['Aroma is volatile oil. Heat, light, air and moisture drive it off.', 'Dry roasting on low heat removes moisture, which stops mould, and brings out nutty notes.', 'Grinding warms the spice and breaks cells open. More surface means faster fading.', 'Salt and amchur in chaat masala absorb moisture, so it clumps in humid weather.'],
      achieve: [['Dry-roast each spice separately on low heat; remove when fragrant and one shade darker.', 'Spread on a plate and cool for 30 minutes. Warm powder goes lumpy and mouldy.', 'Grind in short pulses with rests between to avoid heating.', 'Sieve and re-grind the coarse bits.', 'Store in a small, dry glass or steel jar, nearly full to keep air out. Label with the date.'],
        [['Garam masala', 'add in the last 1–2 minutes of cooking or at the end'], ['Sambar powder', 'add to simmering dal, 2 tbsp per 1 cup dal, boil 5 min'], ['Chaat masala', 'sprinkle raw on fruit, sprouts, raita'], ['Humid weather', 'use small jars with tight lids; keep the jar in use only, the rest in the freezer']]],
      spot: ['Good: strong smell when you open the jar, rich colour.', 'Stale: faint smell, faded colour, flat taste.', 'Spoiled: damp, clumped, mould specks, musty smell. Throw it out.'],
      avoid: ['Grinding while spices are still warm.', 'Storing next to the stove.', 'Dipping a wet spoon.', 'Making a year of masala at once.'],
      tr: 'Make a small batch of garam masala. Smell it fresh, then at 1 month and 3 months. Note when it fades.',
      rem: 'Roast low, cool completely, grind small, store dry and dark.' }),

    L({ slug: 'paste-6', num: '12B.6', title: 'Wet vs Dry Grinding',
      sub: 'Same spices, different method, different result.',
      key: 'Dry grind for powders that last. Wet grind for pastes that taste brighter but need the fridge. Choose by how soon you will use it.',
      table: tbl(['', 'Dry grind', 'Wet grind'], [['Examples', 'Garam masala, sambar powder, jeera powder', 'Ginger-garlic, coconut masala, green masala, onion paste'], ['Moisture', 'None. Must be dry or mould forms', '40–70% water, so needs cold or salt'], ['Flavour', 'Deeper, roasted, steady', 'Fresh, sharp, short-lived'], ['Keeps', 'Months', 'Days in the fridge; months frozen'], ['Tool', 'Dry mixer jar or stone grinder', 'Wet grinder, mixer jar, sil-batta']]),
      what: ['Dry grinding uses friction; spices must be crisp and cool.', 'Wet grinding uses water to carry heat away and cut cells more finely.', 'Water in a paste is also food for microbes, hence fridge and salt.'],
      achieve: [['Ask: will I use this in 2 days or 2 months?', 'Two months: roast, dry grind, store dry.', 'Two days: wet grind with salt and oil, keep cold.', 'Use separate jars. A jar used for wet paste must be fully dry before grinding dry spices.', 'Wash the blade and gasket; old oil makes the next batch smell stale.'],
        [['Sambar', 'dry powder for the dal, fresh coconut paste for finishing'], ['Kurma', 'wet paste only; never store more than 2 days'], ['Biryani', 'dry masala, plus fried onion paste made the same day'], ['Tadka', 'fresh whole spice, no grinding']]],
      spot: ['A good dry powder flows freely and does not stick in the jar.', 'A good wet paste is smooth, not watery, and smells fresh.'],
      avoid: ['Adding water to a dry powder jar.', 'Storing wet paste in a plastic tub for weeks without freezing.'],
      tr: 'Grind the same cumin dry and wet. Smell and taste each in the same dal.',
      rem: 'Dry for months, wet for days.' }),

    L({ slug: 'paste-7', num: '12B.7', title: 'Avoiding Mould and Off-Flavours',
      sub: 'Most spoilage comes from moisture, warmth and a dirty spoon.',
      key: 'Moisture, warmth and contamination cause nearly all spoilage. Control those three and homemade pastes and powders last their full time.',
      table: tbl(['Problem', 'Cause', 'Fix'], [['White or green fuzz on paste', 'Moisture, no oil seal, dirty spoon', 'Discard the whole jar. Next time: salt, oil on top, dry spoon'], ['Sour smell', 'Warm storage, too little salt', 'Discard. Store cold; make smaller batches'], ['Dark top layer', 'Air exposure (oxidation)', 'Scrape the top and use if the smell is fine; cover with oil'], ['Clumped powder', 'Humidity, warm grinding', 'Re-roast gently if no musty smell; use a tight lid'], ['Rancid smell in coconut or oily paste', 'Fat is going off', 'Discard. Use fresher coconut, keep frozen'], ['Bitter taste after fridge storage', 'Old or over-ground garlic', 'Use less, buy fresh']]),
      what: ['Mould needs moisture and air. Salt, oil and cold reduce both.', 'Bacteria multiply fastest between 5°C and 60°C.', 'Every wet spoon, wet hand or open lid adds new microbes.'],
      achieve: [['Use clean, fully dry jars. Rinse with boiling water and air dry.', 'Label with the date and make only what you will use in the time listed.', 'Keep wet things cold or frozen; keep dry things dry and dark.', 'Use a dedicated dry spoon every time.', 'Smell before use. When in doubt, throw it out.'],
        [['Fridge shelf', 'wet pastes at 4°C or below; the door is warmer than the shelf'], ['Freezer', 'portions in cubes or flat bags, up to 2–3 months'], ['Pantry', 'dry masala powders in small jars away from the stove'], ['Oil seal', '1 cm of oil on top of ginger-garlic, chutney and pickle-style pastes']]],
      spot: ['Check smell, colour and texture every time.', 'Water pooling on top of a paste jar means it is going off.'],
      avoid: ['Scraping off mould and using the rest. Mould spreads invisibly.', 'Storing hot paste.', 'Large tubs opened daily.'],
      tr: 'Label every jar in your kitchen with the date it was made. Throw anything past its time.',
      rem: 'Dry, cold, clean spoon, labelled, small batches.' }),

    L({ slug: 'paste-8', num: '12B.8', title: 'Recap & Practice',
      sub: 'Storage times at a glance.',
      key: 'Wet things go cold or frozen. Dry things stay dry and dark. Oil and salt buy time.',
      table: tbl(['Item', 'Counter', 'Fridge', 'Freezer'], [['Ginger-garlic paste', 'under 4 h', '1–2 weeks (salt + oil)', '2–3 months'], ['Green chutney', 'under 2 h', '3–4 days', '1 month'], ['Onion-tomato base', 'under 2 h', '4–5 days', '3 months'], ['Coconut paste', '6–8 h', '2 days', '2 months'], ['Garam / chaat masala', '3–6 months', 'not needed', 'not needed'], ['Sambar powder', '2–3 months', 'not needed', 'optional']]),
      what: ['Time and temperature decide shelf life.', 'Salt, oil and acid extend it.', 'Dry grinding keeps longest, wet grinding tastes freshest.'],
      achieve: [['Plan one prep hour per week: paste, base, chutney.', 'Cool fast, portion, label.', 'Freeze what you will not use in 3 days.', 'Roast and grind masala powders once a month in small batches.'],
        [['Sunday prep', 'ginger-garlic, onion-tomato base, one chutney'], ['Monthly', 'garam masala, sambar powder'], ['Daily', 'tadka fresh; everything else from the jars']]],
      spot: ['Everything labelled and smelling fresh.', 'Freezer has portions, not blocks.'],
      avoid: ['Making big batches of wet paste with no freezer plan.', 'Keeping stale spices out of guilt.'],
      tr: 'Spend 60 minutes this weekend making ginger-garlic cubes, a 500 g onion-tomato base and one chutney. Cook three dinners from them.',
      rem: 'Cold for wet, dry for powder, label everything.' }),
  ],
};
