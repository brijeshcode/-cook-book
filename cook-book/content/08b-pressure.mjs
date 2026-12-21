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

// pressure cooker cross-section with steam, pressure and heat
const cooker = ({ aria, cap, valve, steam, food, gasket, flame, temp }) => `<figure class="fig"><svg viewBox="0 0 600 260" role="img" aria-label="${aria}">
<rect x="190" y="90" width="220" height="130" rx="8" fill="var(--paper)" stroke="var(--ink)" stroke-width="3"/>
<rect x="190" y="150" width="220" height="70" fill="var(--cool)" fill-opacity=".4"/>
<circle cx="230" cy="190" r="9" fill="var(--warm)" fill-opacity=".8"/><circle cx="262" cy="200" r="8" fill="var(--warm)" fill-opacity=".8"/><circle cx="300" cy="188" r="9" fill="var(--warm)" fill-opacity=".8"/><circle cx="340" cy="202" r="8" fill="var(--warm)" fill-opacity=".8"/><circle cx="378" cy="190" r="9" fill="var(--warm)" fill-opacity=".8"/>
<path d="M210 140 q8 -12 0 -24 M250 140 q8 -12 0 -24 M290 140 q8 -12 0 -24 M330 140 q8 -12 0 -24 M370 140 q8 -12 0 -24" fill="none" stroke="var(--ink-soft)" stroke-width="2"/>
<rect x="180" y="78" width="240" height="14" rx="4" fill="var(--ink-soft)" fill-opacity=".5" stroke="var(--ink)" stroke-width="2"/>
<rect x="288" y="60" width="24" height="18" fill="var(--ink-soft)" stroke="var(--ink)" stroke-width="2"/>
<rect x="283" y="46" width="34" height="14" rx="3" fill="var(--char)" fill-opacity=".7" stroke="var(--ink)" stroke-width="2"/>
<path d="M300 40 q-14 -10 0 -20 M300 40 q14 -10 0 -20 M280 38 q-18 -8 -6 -22 M320 38 q18 -8 6 -22" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 3"/>
<line x1="422" y1="86" x2="466" y2="86" stroke="var(--ink)"/><line x1="188" y1="86" x2="132" y2="70" stroke="var(--ink)"/>
<line x1="300" y1="30" x2="470" y2="30" stroke="var(--ink)"/>
<path d="M230 238 q10 -22 0 -34 q18 14 14 34 z M300 240 q10 -22 0 -34 q18 14 14 34 z M370 238 q10 -22 0 -34 q18 14 14 34 z" fill="var(--hot)" fill-opacity=".85" transform="translate(-12 6)"/>
<line x1="170" y1="246" x2="430" y2="246" stroke="var(--ink)" stroke-width="3"/>
<text x="476" y="34" font-size="12" fill="var(--ink)">${valve}</text>
<text x="472" y="90" font-size="12" fill="var(--ink)">${gasket}</text>
<text x="128" y="66" font-size="12" text-anchor="end" fill="var(--ink)">${steam}</text>
<text x="400" y="176" font-size="12" text-anchor="start" fill="var(--ink)"></text>
<text x="176" y="196" font-size="12" text-anchor="end" fill="var(--ink)">${food}</text>
<text x="436" y="140" font-size="13" font-weight="700" fill="var(--ink)">${temp}</text>
<text x="436" y="256" font-size="12" fill="var(--ink)">${flame}</text>
</svg><figcaption>${cap}</figcaption></figure>`;

// time bars: minutes under pressure on low flame
const bars = ({ aria, cap, foot, items }) => {
  const x = (m) => 130 + m / 35 * 420;
  const rows = items.map(([name, m], i) => `<text x="122" y="${34 + i * 28}" font-size="12" text-anchor="end" fill="var(--ink)">${name}</text><rect x="130" y="${22 + i * 28}" width="${x(m) - 130}" height="16" fill="var(--water, var(--cool))" fill-opacity=".55"/><text x="${x(m) + 6}" y="${34 + i * 28}" font-size="12" font-weight="700" fill="var(--ink)">${m} min</text>`).join('');
  return `<figure class="fig"><svg viewBox="0 0 600 ${items.length * 28 + 46}" role="img" aria-label="${aria}">${rows}
<text x="340" y="${items.length * 28 + 34}" font-size="12" text-anchor="middle" fill="var(--ink-soft)">${foot}</text></svg><figcaption>${cap}</figcaption></figure>`;
};

export default {
  id: 'ch8b', n: '8B', name: 'Pressure Cooker', emoji: '♨️', blurb: 'Whistles, water ratios, release and safe use',
  label: 'Chapter 8B · Pressure Cooker', accent: 'water',
  cover: 'pressure-1',
  pages: [
    L({ slug: 'pressure-1', num: '8B.1', title: 'How a Pressure Cooker Works',
      sub: 'Sealed steam pushes the boiling point from 100°C to about 120°C.',
      key: 'Water in an open pot never gets hotter than 100°C. Sealed in a cooker, steam builds pressure (about 15 psi above air), and water boils at about 120°C. Hotter water cooks pulses and tough foods 2–4 times faster.',
      fig: cooker({ aria: 'Cross-section of a pressure cooker showing sealed lid, gasket, weight valve releasing steam, water and food, and flame below',
        valve: 'Weight valve: lets steam out at set pressure', gasket: 'Rubber gasket seals the lid', steam: 'Steam builds pressure', food: 'Water + food', flame: 'Flame', temp: '~120°C',
        cap: 'The sealed lid traps steam. The weight (whistle) lifts only when pressure hits its limit, so the pot stays at about 120°C.' }),
      table: tbl(['Pot', 'Boiling point', 'Toor dal time (approx.)'], [
        ['Open pot', '100°C', '40–60 min (soaked)'],
        ['Pressure cooker (15 psi)', '~120°C', '8–10 min under pressure'],
      ]),
      what: ['Boiling point rises with pressure. The cooker traps steam, so pressure inside rises to about 1 atmosphere above outside air.', 'Higher temperature breaks down cell walls and starch much faster. Every 10°C rise roughly doubles the speed of cooking.', 'The weight valve (whistle) releases a little steam each time pressure goes above the limit, which holds the pressure steady.', 'Little steam escapes, so less water is needed and flavour stays in.'],
      achieve: [['Add food and enough water (see the ratio table). Fill no more than 2/3 full, or 1/2 for dal and beans.', 'Check that the gasket sits flat in the lid and the vent is clear.', 'Close the lid, place the weight, and heat on high until steam starts hissing through the vent.', 'Count whistles (or the minutes after the first whistle), then lower to low flame.', 'Switch off and let pressure drop before opening.'],
        [['Dal', 'about 3 whistles or 8–10 min on low after the first one'], ['Rajma / chole', 'long, high-pressure cooking: 25–30 min on low after the first whistle'], ['Rice', 'short; 1 whistle and rest'], ['Vegetables', 'only 1–2 min, often just 1 whistle'], ['Mutton, tough roots', 'long cooking and natural release']]],
      spot: ['Pressure is up when steam hisses steadily and the weight starts to rock or whistle.', 'Pressure is gone when the weight sits down and no more hissing is heard.'],
      avoid: ['Opening the lid before pressure has fully dropped.', 'Filling beyond 2/3 of the cooker.', 'Forcing a stuck lid with a spoon or knife.'],
      tr: 'Boil a cup of toor dal in an open pot and another in a cooker with the same water. Note how long each takes to turn mushy.',
      rem: 'Sealed steam = hotter water = faster cooking.' }),

    L({ slug: 'pressure-2', num: '8B.2', title: 'Whistles vs. Minutes',
      sub: 'Whistles are not a unit of time. Minutes under pressure are.',
      key: 'One whistle can mean 40 seconds in one cooker and 3 minutes in another. Time from the first whistle, with the flame on low, is the reliable measure.',
      fig: bars({ aria: 'Bar chart of minutes under pressure on low flame for common foods', foot: 'Minutes on low flame after the first whistle (approx.)',
        items: [['Vegetables', 2], ['Basmati rice', 4], ['Moong dal', 5], ['Potatoes', 8], ['Toor dal', 10], ['Rajma (soaked)', 25], ['Chole (soaked)', 30]],
        cap: 'Longest foods are dried beans; soft vegetables need almost nothing.' }),
      what: ['A whistle means pressure reached the limit and the weight lifted. How long that takes depends on the cooker size, flame, water and food amount.', 'Large flame, small cooker, small quantity: whistles come quickly, but the food has not had time at full temperature.', 'Time under pressure is what cooks the food. After the first whistle the cooker is at working pressure.', 'A rough guide: 1 whistle about 2–3 min in a 3-litre cooker, longer in larger ones, if the flame stays the same.'],
      achieve: [['Heat on high until the first whistle (or steady steam).', 'Note the time, then reduce to low flame.', 'Cook for the minutes in the next table.', 'Switch off and release as the food needs.', 'Write down your own cooker\'s whistle timing: count minutes for 3 whistles at your usual flame.'],
        [['Moong dal', 'first whistle, then 3–4 min on low'], ['Toor dal', 'first whistle, then 8–10 min on low'], ['Chole', 'first whistle, then 25–30 min on low'], ['Rice', 'first whistle, then 3 min on low (basmati)'], ['Potatoes', 'first whistle, then 6–8 min on low']]],
      spot: ['The cooker whistles at a slow, regular rate once on low flame.', 'If whistles are very fast (every 10 s) the flame is too high.'],
      avoid: ['Using whistle counts from a recipe written for a different cooker size.', 'Keeping the flame on high after the first whistle: dal spits and burns at the bottom.'],
      tr: 'Time how many minutes your cooker takes for 3 whistles. Use that number to convert any recipe to minutes.',
      rem: 'Count minutes after the first whistle, not whistles.' }),

    L({ slug: 'pressure-3', num: '8B.3', title: 'Water Ratios and Timings',
      sub: 'Less water than open-pot cooking, because almost none escapes.',
      key: 'Use the right amount of water for the food: too little scorches, too much makes a watery, flavourless dish. Times below are minutes on low flame after the first whistle.',
      table: tbl(['Food', 'Soak', 'Food : water', 'Time on low', 'Ready when'], [
        ['Moong dal (split)', 'none or 15 min', '1 : 3', '3–4 min', 'Mashes with spoon'],
        ['Masoor dal', 'none', '1 : 3', '3–4 min', 'Falls apart, creamy'],
        ['Toor dal', '30 min (optional)', '1 : 3', '8–10 min (5–6 if soaked)', 'Melts when mashed'],
        ['Chana dal', '2–3 h', '1 : 3', '10–12 min', 'Soft but holds shape'],
        ['Urad dal (split, dhuli)', '30 min', '1 : 3', '8–10 min', 'Creamy'],
        ['Rajma', '8–10 h', '1 : 3', '25–30 min', 'Crushes between fingers'],
        ['Chole (kabuli chana)', '8–10 h', '1 : 3', '25–30 min', 'Soft all through, no chalky centre'],
        ['Kala chana', '8–10 h', '1 : 3', '30–35 min', 'Soft but slightly chewy'],
        ['Basmati rice', '20 min', '1 : 1.5', '3 min', 'Grains separate, fluffy'],
        ['Regular rice', '15 min', '1 : 2', '6–8 min', 'Soft, not mushy'],
        ['Potatoes, whole medium', 'none', 'half-way up, 1 cup water', '6–8 min', 'Fork slides in'],
        ['Carrot, beans, cauliflower, peas', 'none', '2–3 tbsp water', '1–2 min (just 1 whistle)', 'Tender but bright'],
        ['Pumpkin, lauki, tinda', 'none', '2–3 tbsp water', '2–3 min', 'Soft, easily mashed'],
      ]),
      what: ['Dried pulses absorb about 2–3 times their weight in water and also need extra to move steam.', 'In a cooker nothing evaporates, so vegetables release their own water and need very little added.', 'Soaking shortens cooking time and reduces gas-producing compounds. The soak water should be discarded.'],
      achieve: [['Wash the grain or pulse. Soak if the table says so.', 'Measure water with the same cup you use for the food.', 'Salt dal at the start; add salt to rajma and chole after cooking if the skins stay tough.', 'Add a drop of oil or ghee for dal to calm the foam.', 'Cook the listed time on low after the first whistle.'],
        [['Dal', 'wash 2–3 times; 1 cup dal + 3 cups water + turmeric + a few drops oil'], ['Rajma', 'soak overnight, drain, fresh water to cover by 2 cm'], ['Rice', '1 cup rice, 1.5 cups water for basmati, in a pot-in-pot for fluffiness'], ['Potatoes for aloo sabzi', 'pressure-cook whole, peel after cooling'], ['Mixed vegetables', 'add a spoon of water only; they release their own']]],
      spot: ['Right amount: food is soft, a little liquid left.', 'Too little water: burnt smell, food stuck to the bottom.', 'Too much: thin, watery dal.'],
      avoid: ['Cooking rajma or chole without soaking, unless you accept 45+ minutes.', 'Adding acid (tomato, tamarind, lemon) with the dry beans: it can keep them hard.', 'Using a cup of water per cup of vegetables.'],
      tr: 'Cook 1 cup chole soaked, and 1 cup unsoaked, with the same time. See how many beans are still chalky.',
      rem: 'Pulses 1:3, rice 1:1.5 or 1:2, vegetables a splash.' }),

    L({ slug: 'pressure-4', num: '8B.4', title: 'Natural vs. Quick Release',
      sub: 'How you let the pressure out changes the texture.',
      key: 'Natural release (let it drop by itself, 10–15 min) keeps food gentle and whole. Quick release (lift the weight or run under cold water) stops cooking at once and avoids mush.',
      table: tbl(['Food', 'Release', 'Why'], [
        ['Rajma, chole, whole pulses', 'Natural', 'Skins stay intact and the interior keeps softening'],
        ['Dal', 'Natural (10 min)', 'Prevents foam and spurting from the vent'],
        ['Rice', 'Natural 5–10 min', 'Grains finish steaming, no sticky surface'],
        ['Vegetables', 'Quick', 'Stops cooking while still bright and firm'],
        ['Potatoes for chaat', 'Quick', 'Keeps them from falling apart'],
        ['Foamy or starchy food, big quantities', 'Natural only', 'Quick release can spray hot food'],
      ]),
      what: ['Inside a sealed cooker the food keeps cooking while the pressure falls.', 'In natural release, that extra heat finishes the cooking and tenderises beans slowly.', 'In quick release, steam rushes out and the liquid can boil violently, which breaks soft foods.', 'Starchy, foamy liquids can spurt out through the vent if released fast.'],
      achieve: [['Turn off the flame.', 'Natural: leave for 10–15 min until the weight sits down, then open.', 'Quick: lift the weight with a long spoon (never with your fingers), away from your face. For a stovetop cooker, place it in a sink and run cold water over the lid, not on the vent.', 'Open the lid facing away from you, tilting it so steam leaves away from your face.', 'Stir and taste before deciding to cook further.'],
        [['Rajma / chole', 'natural release 15 min'], ['Dal', 'natural 10 min then open'], ['Rice', 'natural 5–10 min'], ['Green vegetables', 'quick, lift weight right away'], ['Potatoes for aloo tikki', 'natural release makes them too soft; use quick']]],
      spot: ['Pressure is gone when the lid can be rotated freely and no steam hisses.', 'Overcooked sign: vegetables mushy even though the time was right: you needed quick release.'],
      avoid: ['Putting the cooker under cold water without knowing your lid: some cookers should not be cooled this way.', 'Releasing pressure with your face over the vent.', 'Forcing the lid open before the lock drops.'],
      tr: 'Cook two small batches of the same vegetable: one with quick and one with natural release. Compare texture.',
      rem: 'Beans and dal wait, vegetables hurry.' }),

    L({ slug: 'pressure-5', num: '8B.5', title: 'Foaming and a Blocked Vent',
      sub: 'The most common cooker accident is dal spraying out of the whistle.',
      key: 'Dals and beans release saponins and starch that make foam. Foam can clog the vent, spray out, and block the safety valve. The fix is simple: skim, add a drop of oil, fill less.',
      what: ['Proteins and saponins in pulses stabilise bubbles. As they heat, foam rises to fill the cooker.', 'Foam rising into the vent can block the weight and make dal spray out.', 'A blocked vent traps pressure. The cooker has a safety valve, but depending on it is a risk.', 'Oil or ghee breaks the surface tension of foam and keeps it down.'],
      achieve: [['Wash and rinse pulses 2–3 times until the water is clear.', 'Fill the cooker no more than half full with dal or beans plus water.', 'Skim foam off with a spoon as soon as the water boils, before closing the lid, if you can.', 'Add 1 tsp oil or ghee with the dal.', 'After cooking, clean the vent and weight with a pin and running water.'],
        [['Toor dal', 'rinse well, skim foam, add oil, fill to under half'], ['Chana, rajma', 'discard soak water, rinse, then cook'], ['Urad dal', 'foams a lot; use a larger cooker or lower fill'], ['Rice', 'rinse until water is nearly clear to reduce starch foam']]],
      spot: ['Foam or spluttering from the weight: lower the flame now and wait.', 'A blocked vent: no steam from the weight, but the lid is bulging or hot to touch.'],
      avoid: ['Opening the cooker to let pressure out when it is blocked.', 'Piercing the safety valve.', 'Using high flame and leaving dal alone.'],
      tr: 'Cook dal with and without a few drops of oil. See which rises higher before the first whistle.',
      rem: 'Rinse, skim, oil, half-full, clear the vent after every use.' }),

    L({ slug: 'pressure-6', num: '8B.6', title: 'Layering, Pot-in-Pot and Cooking on Low',
      sub: 'Cook rice, dal and vegetables in one go without mixing them.',
      key: 'Stack small containers in the cooker. Foods with different timings can share one batch if the slow food is in the bottom and the quick one on top.',
      table: tbl(['Layer', 'What goes there', 'Why'], [
        ['Bottom, in the cooker body', 'Dal (with water)', 'Takes longest; direct heat'],
        ['Middle, on a trivet or ring', 'Vegetables or potatoes, in a steel container', 'Steam cooks them gently'],
        ['Top container', 'Rice (soaked, 1:1.5 water), covered with foil or lid', 'Short time; fluffy'],
      ]),
      what: ['Steam surrounds the containers, so they cook by heat and steam while the bottom food boils.', 'Sealed containers keep foods from mixing flavours and from foaming over each other.', 'Once pressure is reached, a low flame is enough to hold it, and it avoids burning the bottom.', 'Keep 1–2 cups of water at the bottom so the cooker does not run dry.'],
      achieve: [['Put 1 cup of water at the bottom of the cooker (or dal with its 3 cups).', 'Place a trivet or inverted steel bowl. Set the containers on it.', 'Put the slow food at the bottom and the quick-cook food on top.', 'Close, heat on high until the first whistle, then low for the time of the longest item that is not in the bottom.', 'Let pressure drop naturally, then lift containers out with tongs.'],
        [['Dal-rice combo', 'dal at the bottom 8–10 min on low, rice in a container above (1:1.5 water)'], ['Khichdi', 'rice, dal, vegetables and water 1:4, one container, 3 whistles'], ['Idli in cooker (no weight)', 'steamed 10–12 min with the weight off, water below'], ['Aloo and rice', 'potatoes under, rice above; 8 min low']]],
      spot: ['All layers are soft and not mixed or wet from steam.', 'The bottom is not burnt: there is a thin liquid layer.'],
      avoid: ['Adding too little water to the base.', 'Stacking containers so tightly that steam cannot rise.', 'Using plastic containers.'],
      tr: 'Cook dal and rice together using a steel container for the rice. Fluff the rice and taste the dal separately.',
      rem: 'Slow food at the bottom, quick food on top, low flame after the first whistle.' }),

    L({ slug: 'pressure-7', num: '8B.7', title: 'Safety, Gasket Care and Fixing Mistakes',
      sub: 'A well-kept cooker is safe. A neglected one is dangerous.',
      key: 'Check the gasket, vent and safety valve before every cook, and replace the gasket every 1–2 years. If the food comes out wrong, you can usually fix it.',
      table: tbl(['Problem', 'Cause', 'Fix'], [
        ['Dal undercooked, grains hard', 'Too little time, or hard water, or unsoaked', 'Close, add 1/2 cup hot water, cook 5 more min on low'],
        ['Beans still chalky in the centre', 'Under-soaked, old beans, acid added early', 'Re-cook 10 min; add a pinch of baking soda next time'],
        ['Rice sticky or mushy', 'Too much water or time', 'Spread on a tray and dry; next time 1:1.5 and quick release'],
        ['Vegetables mushy', 'Too long, or natural release', 'Mash into a sabzi; next time 1 whistle, quick release'],
        ['Dal watery', 'Too much water', 'Simmer open 5–10 min to reduce'],
        ['Burnt at the bottom', 'Too little water, flame too high', 'Do not scrape; pour the good part into another pot'],
        ['Steam leaks from the lid edge', 'Worn or stretched gasket', 'Replace the gasket'],
      ]),
      what: ['The rubber gasket seals the lid. Over time it hardens, stretches and fails.', 'The vent tube and safety valve must be clear so pressure can escape.', 'A cooker is safe only when all three (gasket, vent, safety valve) work.', 'Overcooked food can often be rescued, undercooked can be cooked longer.'],
      achieve: [['Before cooking: check the gasket for cracks, the vent for blockages, and the lid fit.', 'During cooking: never leave the cooker on high flame unattended.', 'After cooking: wash the lid, gasket and vent with warm soapy water; dry fully.', 'Store the lid inverted on the pot so the gasket is not crushed.', 'Replace the gasket every 1–2 years or if it leaks; replace the safety valve per the maker\'s advice.'],
        [['Weak whistle / leaking', 'check the gasket and weight, replace if loose'], ['Smells of old dal', 'soak the gasket in lemon water or vinegar'], ['Stuck lid', 'let it cool fully, then open; never force it'], ['Burnt bottom', 'soak in hot water with baking soda']]],
      spot: ['Healthy cooker: steady whistle, no steam from the sides, lid opens easily once pressure drops.', 'Warning: steam from the edge, hissing from the safety valve, or a lid that will not turn.'],
      avoid: ['Using the cooker with a damaged or wrong-size gasket.', 'Using a cooker for deep frying or pressure-frying.', 'Putting your hand over the vent or weight.', 'Overfilling.'],
      tr: 'Check your cooker today: gasket, vent and safety valve. Write the date next to when you last replaced the gasket.',
      rem: 'Clean vent, soft gasket, never force the lid.' }),
  ],
};
