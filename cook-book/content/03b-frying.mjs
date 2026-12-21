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

// oil temperature scale: foods at their frying temperatures
const scale = ({ aria, cap, foot, items }) => {
  const x = (t) => 40 + (t - 100) / 100 * 520;
  const ticks = [100, 120, 140, 160, 180, 200].map((t) => `<text x="${x(t)}" y="102" font-size="12" font-weight="700" text-anchor="middle" fill="var(--ink)">${t}°</text>`).join('');
  const mk = items.map(([t, lines, up]) => `<line x1="${x(t)}" y1="${up ? 74 : 118}" x2="${x(t)}" y2="${up ? 82 : 112}" stroke="var(--ink)" stroke-width="2"/>` +
    lines.map((l, i) => `<text x="${x(t)}" y="${up ? 62 - (lines.length - 1 - i) * 14 : 134 + i * 14}" font-size="12" text-anchor="middle" fill="var(--ink)">${l}</text>`).join('')).join('');
  return `<figure class="fig"><svg viewBox="0 0 600 230" role="img" aria-label="${aria}">
<rect x="${x(100)}" y="82" width="${x(150) - x(100)}" height="30" fill="var(--cool)" fill-opacity=".35"/>
<rect x="${x(150)}" y="82" width="${x(175) - x(150)}" height="30" fill="var(--warm)" fill-opacity=".4"/>
<rect x="${x(175)}" y="82" width="${x(195) - x(175)}" height="30" fill="var(--hot)" fill-opacity=".4"/>
<rect x="${x(195)}" y="82" width="${x(200) - x(195)}" height="30" fill="var(--char)" fill-opacity=".55"/>
${ticks}${mk}
<text x="300" y="215" font-size="12" text-anchor="middle" fill="var(--ink-soft)">${foot}</text>
</svg><figcaption>${cap}</figcaption></figure>`;
};

// pan with oil, a bubbling batter drop and a bread cube
const pan = ({ aria, cap, a, b, c }) => `<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="${aria}">
<path d="M60 90 H540 L520 170 Q518 180 508 180 H92 Q82 180 80 170 Z" fill="var(--ink-soft)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2"/>
<rect x="72" y="96" width="456" height="70" fill="var(--warm)" fill-opacity=".45"/>
<circle cx="140" cy="128" r="9" fill="none" stroke="var(--ink)" stroke-width="1.5"/><circle cx="158" cy="144" r="6" fill="none" stroke="var(--ink)" stroke-width="1.5"/>
<ellipse cx="300" cy="118" rx="16" ry="11" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/>
<circle cx="276" cy="106" r="4" fill="none" stroke="var(--ink)"/><circle cx="326" cy="104" r="5" fill="none" stroke="var(--ink)"/><circle cx="292" cy="98" r="3" fill="none" stroke="var(--ink)"/>
<rect x="450" y="104" width="26" height="26" fill="var(--warm)" stroke="var(--ink)" stroke-width="2"/>
<text x="140" y="75" font-size="12" text-anchor="middle" fill="var(--ink)">${a}</text>
<text x="300" y="75" font-size="12" text-anchor="middle" fill="var(--ink)">${b}</text>
<text x="463" y="75" font-size="12" text-anchor="middle" fill="var(--ink)">${c}</text>
<path d="M120 200 q12 -16 24 0 t24 0 M280 200 q12 -16 24 0 t24 0 M440 200 q12 -16 24 0 t24 0" fill="none" stroke="var(--hot)" stroke-width="3"/>
</svg><figcaption>${cap}</figcaption></figure>`;

export default {
  id: 'ch3b', n: '3B', name: 'Frying & Oils', emoji: '🍳', blurb: 'Which oil, what temperature, how to keep it crisp and safe',
  label: 'Chapter 3B · Frying & Oils', accent: 'oil',
  cover: 'fry-1',
  pages: [
    L({ slug: 'fry-1', num: '3B.1', title: 'Choosing Your Frying Oil',
      sub: 'Smoke point decides if an oil can fry. Flavour decides if you want it to.',
      key: 'For deep frying pick an oil that stays stable above 200°C: refined groundnut, sunflower, rice bran or refined mustard. Save ghee, virgin coconut and cold-pressed oils for flavour at lower heat.',
      table: tbl(['Oil / fat', 'Approx. smoke point', 'Flavour', 'Best for'], [
        ['Mustard oil (kachi ghani)', '~250°C (heat to smoke first to mellow)', 'Sharp, pungent', 'Aloo, pakora, pickles, Bengali and Punjabi cooking'],
        ['Groundnut (refined)', '~230°C', 'Neutral, slightly nutty', 'Puri, bhatura, samosa, all deep frying'],
        ['Sunflower (refined)', '~230°C', 'Neutral', 'Everyday frying, tadka'],
        ['Rice bran', '~230°C', 'Neutral, light', 'Deep frying; stays clean longer'],
        ['Coconut (refined)', '~230°C', 'Mild', 'Kerala-style frying, chips'],
        ['Coconut (virgin)', '~175°C', 'Strong coconut', 'Light sauteing, tadka for flavour'],
        ['Ghee', '~250°C (clarified)', 'Rich, nutty', 'Jalebi, tadka, parathas, halwa'],
        ['Butter', '~150°C', 'Creamy', 'Finish only; burns when frying'],
      ]),
      what: ['Smoke point is where fat breaks down into smoke and bitter compounds. Frying runs at 150–190°C, so the oil needs a margin above that.', 'Refined oils have free fatty acids and impurities removed, so they smoke later and taste neutral.', 'Unrefined or cold-pressed oils keep flavour but smoke earlier and break down faster in repeated heating.', 'Ghee has the milk solids removed, so unlike butter it fries cleanly.'],
      achieve: [['Decide the job: deep fry, shallow fry, tadka or finishing.', 'For deep frying pick a refined neutral oil with a smoke point of 220°C or more.', 'For flavour dishes pick the oil that belongs there (mustard for pickles, ghee for jalebi).', 'Heat mustard oil until it just smokes, then cool 30 s, to remove the raw sting.', 'Never heat any oil past smoking. Lower the flame instead.'],
        [['Puri, samosa, pakora', 'refined groundnut or sunflower'], ['Jalebi, mathri (festive)', 'ghee or refined oil'], ['Sarson-style aloo, pickles', 'cold-pressed mustard oil, smoked first'], ['Kerala banana chips', 'refined coconut oil'], ['Everyday tadka', 'sunflower, groundnut or ghee']]],
      spot: ['Good frying oil is pale and clear and barely smells.', 'Blue-grey wisps rising from the surface mean it is past its smoke point.'],
      avoid: ['Deep frying in virgin coconut oil or butter: they smoke and burn.', 'Mixing old and new oil.', 'Choosing only by price. Reused cheap oil smokes at much lower temperatures.'],
      tr: 'Heat a spoon of refined oil and a spoon of butter in two small pans on the same low-medium flame. Watch which one smokes or browns first.',
      rem: 'Refined for deep frying, ghee and mustard for flavour, never past smoking.' }),

    L({ slug: 'fry-2', num: '3B.2', title: 'Deep-Fry Temperatures by Food',
      sub: 'Each food has its own oil temperature. One heat does not fit all.',
      key: 'Too cool and food soaks oil and turns greasy. Too hot and the outside burns while the inside stays raw. Match the oil to the food: thick and dense items go low, thin and quick ones go high.',
      fig: scale({ aria: 'Oil temperature scale from 100 to 200 degrees with Indian fried foods at their temperatures',
        items: [[130, ['Kachori', '(slow)'], true], [145, ['Samosa', 'start'], false], [155, ['Jalebi', 'syrup batter'], true], [175, ['Pakora'], false], [183, ['Puri', 'Papad'], true], [190, ['Bhatura'], false]],
        foot: 'Oil temperature (°C). Most home deep frying sits in 160–190°C.',
        cap: 'Dense and filled foods fry low and slow. Thin or puffed foods fry hot and fast.' }),
      table: tbl(['Food', 'Oil temp', 'Time', 'Ready when'], [
        ['Pakora / bhajiya', '170–180°C', '3–5 min', 'Deep golden, floats and stops bubbling hard'],
        ['Puri', '180–190°C', '30–40 s', 'Puffs in 5 s, golden both sides'],
        ['Samosa', '140–150°C start, 170°C to finish', '10–15 min', 'Pastry blisters, firm and golden brown'],
        ['Kachori', '120–140°C', '12–15 min', 'Slow bubbles, crisp pale gold'],
        ['Bhatura', '180–190°C', '1–2 min', 'Balloons, golden brown'],
        ['Jalebi', '150–160°C', '1–2 min', 'Crisp, no bubbling when lifted'],
        ['Papad', '180–190°C', '5–10 s', 'Opens out, pale gold; do not brown'],
        ['Aloo tikki / cutlet (shallow)', '160–170°C', '3–4 min a side', 'Dark gold crust'],
      ]),
      what: ['Water inside the food turns to steam. Steam pushing outward keeps oil from soaking in. This only works if the oil is hot enough.', 'Filled and thick foods need time for the inside to cook, so the oil is cooler at first.', 'Samosa and kachori start low so the flaky pastry sets without browning, then finish hotter to crisp.', 'Thin or leavened foods like puri and bhatura puff because the steam forms fast in hot oil.'],
      achieve: [['Pick the temperature from the table before you start.', 'Heat oil on medium and wait 5–8 minutes. Test with the methods in the next lesson.', 'Add food gently, away from you.', 'Adjust the flame to hold the temperature: lower for dense food, higher for thin food.', 'Lift out when the bubbling slows and the colour is right.'],
        [['Samosa', 'fry 8–10 min on low until pastry hardens, then raise the flame for 2 min to colour'], ['Kachori', 'stay on low the whole time; keep turning'], ['Pakora', 'drop in medium-hot oil; do not crowd'], ['Puri', 'press under the oil with the spoon so it puffs'], ['Jalebi', 'pour batter, fry until crisp, soak in warm syrup']]],
      spot: ['Correct: steady fine bubbling around the food, no loud spitting.', 'Too cool: food sinks, sits and bubbles weakly, comes out oily.', 'Too hot: dark outside in 30 s, raw or doughy inside.'],
      avoid: ['Frying samosas and kachoris at puri heat: the crust burns, the filling stays cold.', 'Frying everything at one temperature.', 'Walking away. Oil temperature rises on its own.'],
      tr: 'Fry one batch of samosas at high heat from the start and one at low-then-high. Cut both open and compare crust and inside.',
      rem: 'Dense and filled = low and slow. Thin and puffed = hot and quick.' }),

    L({ slug: 'fry-3', num: '3B.3', title: 'Testing Oil Without a Thermometer',
      sub: 'Three simple tests every kitchen already has the tools for.',
      key: 'A drop of batter, a cube of bread, or a wooden spoon will tell you the oil temperature within about 10°C.',
      fig: pan({ aria: 'Pan of oil with a batter drop, wooden spoon bubbles and a bread cube', a: 'Wooden spoon: bubbles', b: 'Batter drop: rises', c: 'Bread cube: browns',
        cap: 'Three quick tests on the same pan of oil.' }),
      table: tbl(['Test', 'Oil too cool (~140°C)', 'Medium (~160°C)', 'Hot (~180°C)'], [
        ['Batter drop (besan or flour)', 'Sinks, rises slowly after 5 s', 'Sinks then rises in 2–3 s with sizzle', 'Rises at once, sizzles fiercely'],
        ['Bread cube (2 cm)', 'Browns in ~60 s', 'Golden in ~40 s', 'Golden in ~20–30 s'],
        ['Wooden spoon handle upright in oil', 'Few small bubbles', 'Steady stream of small bubbles', 'Fast, strong bubbles all along'],
        ['Cumin seed / one rice grain', 'Sinks, slow bubbles', 'Sizzles and rises', 'Pops up instantly'],
      ]),
      what: ['The water in the batter, bread or wooden spoon flashes to steam. The faster it boils, the hotter the oil.', 'Wood is porous, so its trapped water makes a steady bubble stream. This is a good hands-free gauge.', 'Each test reads a different range. Combine two if unsure.'],
      achieve: [['Heat oil 5–8 minutes on medium. Never start testing the moment the pan is hot: only the bottom is hot.', 'Drop in a tiny bit of batter or a bread cube.', 'Read the speed and colour using the table.', 'Adjust the flame and retest after 30 seconds.', 'Retest every few batches, since oil temperature drifts.'],
        [['Pakora', 'batter drop should rise within 2–3 s'], ['Puri', 'a pinch of dough should rise in 2 s'], ['Bhatura', 'dough pinch rises quickly and puffs'], ['Papad', 'a small piece opens instantly and does not brown'], ['Deep-fried sweets', 'bread cube golden in 40 s means ~160°C']]],
      spot: ['A good test result is repeatable. Do it twice.', 'Same oil gives the same answer across tests.'],
      avoid: ['Testing with wet fingers or dripping spoons. Water splatters.', 'Dropping a large piece of test dough: it cools the oil.', 'Trusting one test only when oil looks smoky.'],
      tr: 'Heat oil on medium. Drop a bread cube every minute and note the seconds it takes to turn golden. Plot how your stove heats.',
      rem: 'Dough or batter drop rises in 2–3 s = ready. No tests, no guessing.' }),

    L({ slug: 'fry-4', num: '3B.4', title: 'Batches and Oil Recovery',
      sub: 'Every batch drops the oil temperature. The next one needs it back.',
      key: 'Cold food dropped into oil cools it by 20–40°C. Overcrowd the pan and the oil stays too cool and everything turns greasy.',
      table: tbl(['Pan size', 'Pieces per batch', 'Wait between batches'], [
        ['Small kadhai (20 cm)', '4–5 pakoras / 2 puris', '30–40 s'],
        ['Medium kadhai (25 cm)', '8–10 pakoras / 3 puris / 3–4 samosas', '40–60 s'],
        ['Large kadhai (30 cm)', '12–15 pakoras / 4 puris / 5 samosas', '60 s'],
      ]),
      what: ['Food at room temperature or from the fridge takes heat from the oil. Water in it also boils away energy.', 'A deep, wide pan with plenty of oil holds heat better and recovers faster.', 'Surface of food should be covered by oil, but food should never cover more than half the oil surface.'],
      achieve: [['Use a heavy, wide kadhai with at least 5 cm depth of oil.', 'Fry in small batches. Food should float freely, not touch.', 'Raise the flame as you add food, then lower it again once bubbling steadies.', 'Wait 30–60 s between batches until the oil is back at temperature.', 'Bring chilled stuffed items (samosa, kachori) to room temperature first.'],
        [['Pakora', 'one layer only; wait for batter test between batches'], ['Puri', 'fry one at a time or two; roll the next while frying'], ['Samosa', 'start low in big batches, finish at higher flame'], ['Fresh paneer / aloo tikki', 'dry well first; wet surface cools oil faster']]],
      spot: ['Oil recovers: bubbling returns to steady in 20–30 s.', 'Oil struggling: food stops bubbling, looks pale, and absorbs oil.'],
      avoid: ['Filling the pan with a full layer. Cooking becomes steaming.', 'Adding frozen items straight in.', 'Using a thin, shallow pan; it swings in temperature.'],
      tr: 'Fry puris in a batch of two, then a batch of six. Compare how oily and pale the second batch is.',
      rem: 'Small batches, big pan, patient pause.' }),

    L({ slug: 'fry-5', num: '3B.5', title: 'Draining and Keeping Fried Food Crisp',
      sub: 'Crispness is lost in the first minute after frying.',
      key: 'Hot fried food releases steam. Trapped under a plate or kitchen paper, that steam softens the crust. Let air reach every side.',
      what: ['Fried crust is dry and brittle. Steam from the interior makes it damp.', 'A thin film of oil coats the surface. Draining pulls off the excess so it does not soak back in as the food cools.', 'Salt draws moisture to the surface, so salt right away after draining, not before frying.'],
      achieve: [['Lift food with a slotted spoon and let oil drip for 5 seconds.', 'Place it on a wire rack or a sieve over a plate, or a layer of kitchen paper.', 'Move to a rack if paper gets damp; do not pile.', 'Sprinkle chaat masala or salt right away while still hot.', 'Keep in a warm oven (100°C) uncovered or serve at once.'],
        [['Pakora', 'wire rack, uncovered; re-crisp in a hot pan or oven for 5 min'], ['Puri', 'stand on edge in a colander; cover only with a loose cloth'], ['Papad', 'cool fully on a plate, then store airtight'], ['Namkeen / mathri', 'cool completely before closing the tin'], ['Samosa', 'rack, serve within 20 minutes']]],
      spot: ['Crisp food makes a snap or a crackle when broken.', 'Soggy food bends and feels oily on the fingers.'],
      avoid: ['Piling hot food in a covered box.', 'Storing before it has cooled completely.', 'Dumping food on a flat plate. Steam collects underneath.'],
      tr: 'Fry two batches of pakoras: drain one on a rack, one on a plate under a lid. Compare after 10 minutes.',
      rem: 'Air around, lid off, salt on while hot.' }),

    L({ slug: 'fry-6', num: '3B.6', title: 'Reusing Oil Safely',
      sub: 'Used oil is fine once or twice. After that it gets harmful and tastes bad.',
      key: 'Heat, water, air and food bits break oil down. Filter after every use, reuse at most 2–3 times, and throw it out when it darkens or smokes early.',
      table: tbl(['Sign', 'Meaning', 'Action'], [
        ['Dark brown, thick', 'Heavily degraded', 'Discard'],
        ['Smokes at low heat (below ~170°C)', 'Smoke point has dropped', 'Discard'],
        ['Foams and will not settle', 'Breakdown products', 'Discard'],
        ['Sharp, stale, fishy smell', 'Oxidised', 'Discard'],
        ['Light gold, clear', 'Still fine', 'Filter and reuse for light frying'],
      ]),
      what: ['Every heating cycle forms breakdown compounds, and the smoke point falls a little each time.', 'Food bits and water speed this up. Strong flavours (fish, onion, spices) also stay in the oil.', 'Reused oil also darkens food faster because of the sediment.'],
      achieve: [['Let the oil cool fully, about 1–2 hours.', 'Strain through a fine steel sieve or muslin cloth into a clean, dry, airtight jar.', 'Store in a cool, dark place. Label with the date.', 'Reuse for similar foods: puri oil for puri, namkeen oil for namkeen. Keep sweets separate from savoury.', 'Use a maximum of 2–3 times, then discard.'],
        [['Puri / pakora oil', 'filter, reuse up to 2 times for deep frying'], ['Samosa / kachori oil', 'filter well; flour residue burns, reuse once'], ['Oil used for fish or strong masala', 'discard or use only for shallow frying'], ['Old oil for tadka', 'not recommended']]],
      spot: ['Good oil stays pale and clear.', 'Dark oil with a burnt smell, foam, or a sticky film on the pan is spent.'],
      avoid: ['Topping up old oil with fresh oil. It does not refresh it; it just dilutes the problem.', 'Reusing oil that has smoked heavily.', 'Pouring used oil down the drain. Seal it and bin it.'],
      tr: 'Fry the same food in fresh oil and in thrice-used oil. Compare colour, smell and aftertaste.',
      rem: 'Filter every time, reuse two or three times, never top up.' }),

    L({ slug: 'fry-7', num: '3B.7', title: 'Shallow Frying, Tadka and Fry Safety',
      sub: 'The same oil rules, at smaller scale, and what to do when something goes wrong.',
      key: 'Shallow frying and tadka need only a spoon or two of oil, so they are quicker and safer, but water splatter and oil fires cause most kitchen burns.',
      table: tbl(['Job', 'Oil quantity', 'Heat'], [
        ['Tadka for 1 cup dal (serves 2–3)', '1–2 tsp', 'Medium; 160–180°C'],
        ['Tadka for 1 litre dal / sambar (4–6)', '1–2 tbsp', 'Medium'],
        ['Paratha (per side)', '1 tsp', 'Medium'],
        ['Aloo tikki / cutlet shallow fry', '2–3 tbsp for a tawa', 'Medium; 160–170°C'],
        ['Bhaji / sabzi base', '1–2 tbsp for 500 g veg', 'Medium'],
      ]),
      what: ['In shallow frying the oil reaches only partway up the food, so you need a flat contact surface and one flip.', 'Tadka is a small volume of oil and heats very fast, so it needs your full attention.', 'Water hitting hot oil turns to steam in an instant and throws oil outward. 1 ml of water becomes about 1,600 ml of steam.', 'Oil fires start when oil passes its flash point, around 300°C.'],
      achieve: [['Dry food, hands and utensils before they go near oil.', 'Use a heavy pan with sides at least 5 cm higher than the oil level.', 'Slide food in away from you, never drop it from a height.', 'Keep the lid or a large metal plate within reach.', 'If oil catches fire: turn off the heat and slide the lid on to smother it. Never use water.'],
        [['Wet vegetables for pakora', 'pat dry; spinach and onion especially'], ['Kids around', 'turn handles inward; keep them 1 m away from frying'], ['Tadka over dal', 'pour with the pan facing away from you'], ['Fire on the stove', 'lid on, gas off, leave covered 10 minutes; use baking soda on small flames'], ['Hot oil spill on skin', 'cool under running water for 10 minutes']]],
      spot: ['Safe frying is calm: gentle bubbling, no spitting.', 'Danger signs: thick smoke, loud spitting, a bad burnt smell.'],
      avoid: ['Pouring water on an oil fire.', 'Leaving frying oil unattended.', 'Overfilling the kadhai. Oil should be at most half full.', 'Carrying hot oil across the kitchen.'],
      tr: 'Practise finding the lid or large plate with your eyes closed. Know where it is before you need it.',
      rem: 'Dry food, half-full pan, lid within reach, never water on oil.' }),
  ],
};
