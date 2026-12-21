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
const threads = (aria, st, cap) => `<figure class="fig"><svg viewBox="0 0 600 ${st.length * 44 + 16}" role="img" aria-label="${aria}">${st.map(([l, t, len], i) => { const y = i * 44 + 30; return `<text x="10" y="${y + 4}" font-size="13" font-weight="700" fill="var(--ink)">${l}</text><text x="10" y="${y + 19}" font-size="12" fill="var(--ink-soft)">${t}</text><circle cx="230" cy="${y}" r="7" fill="var(--warm)" stroke="var(--ink)"/>${len > 0 ? `<line x1="237" y1="${y}" x2="${230 + len}" y2="${y}" stroke="var(--warm)" stroke-width="3"/><circle cx="${237 + len}" cy="${y}" r="7" fill="var(--warm)" stroke="var(--ink)"/>` : `<circle cx="248" cy="${y}" r="7" fill="var(--warm)" stroke="var(--ink)"/>`}`; }).join('')}</svg><figcaption>${cap}</figcaption></figure>`;

export default {
  id: 'ch16', n: '16', name: 'Sweets & Sugar Syrup', emoji: '🍮', blurb: 'Syrup stages, roasting, reducing milk and frying sweets',
  label: 'Chapter 16 · Sweets & Sugar Syrup', accent: 'heat',
  cover: 'sweet-1',
  pages: [
    L({ slug: 'sweet-1', num: '16.1', title: 'Sugar Syrup Stages',
      sub: 'The longer sugar and water boil, the thicker the syrup sets.',
      key: 'As water boils off, the syrup gets hotter and sweeter. Each stage has its own temperature and its own finger test, and each sweet needs a particular stage.',
      fig: threads('Sugar syrup thread stages from thin to soft ball', [['Thin syrup', '102–104°C, no thread', 0], ['Half-thread', '104–105°C, breaks at once', 24], ['1-thread', '105–106°C, one clean thread', 70], ['2-thread', '108–110°C, thread holds as fingers part', 130], ['Soft ball', '112–116°C, forms a ball in cold water', 0]], 'The strand stretches longer as more water leaves. Soft ball does not stretch, it rolls.'),
      table: tbl(['Stage', 'Temp', 'Finger test', 'Sweets that need it'], [['Thin (no thread)', '102–104°C', 'Sticky, no thread', 'Soaking syrup for rasgulla (light, 1:4 sugar to water)'], ['Half-thread', '104–105°C', 'Short thread that snaps at once', 'Gulab jamun syrup, malpua'], ['1-thread', '105–106°C', 'One clean thread between thumb and finger', 'Jalebi, gulab jamun, imarti'], ['2-thread', '108–110°C', 'Thread stays when fingers are opened wide', 'Shakkarpara, mathri coating, boondi ladoo'], ['Soft ball', '112–116°C', 'Drop in cold water, rolls into a soft ball', 'Besan ladoo binder, fudge-like barfi'], ['Hard ball / crack', '120–150°C', 'Brittle in cold water, snaps', 'Chikki (with jaggery), brittle candy']]),
      what: ['Sugar syrup is sugar in water. Boiling removes water and the sugar concentration rises.', 'Concentration sets the boiling point: about 102°C at 1:1 syrup and rising as it thickens.', 'A thin syrup soaks into sweets. A thick one coats and sets.', 'Water is the main thing you control. Time on heat equals thickness.'],
      achieve: [['Dissolve sugar in water (1:1 for most sweets, by volume) on medium heat, stirring only until it dissolves.', 'Once boiling, stop stirring; let it bubble without a lid.', 'Check after 5 minutes for half-thread: touch a little syrup between thumb and index finger (cool it on a spoon first) and open slowly.', 'Keep boiling and test every minute for 1-thread (about 8–10 min total) or 2-thread (about 12–15 min).', 'Turn off the heat when you reach the stage. Syrup keeps cooking in the hot pot, so move to a cool pan if you are busy.'],
        [['Gulab jamun', 'half to 1-thread, kept warm (about 60°C) for soaking'], ['Jalebi', '1-thread, hot, with a drop of lemon'], ['Shakkarpara', '2-thread, then fold in fried pieces and stir till dry'], ['Boondi ladoo', '1-thread syrup, soak boondi 2 min, shape while warm'], ['Chikki', 'melt jaggery to hard crack (about 150°C) or when a drop snaps in cold water']]],
      spot: ['Thread forms and holds at the right stage.', 'Too thin: syrup just drips, jalebi turns soggy.', 'Too thick: pulls fine strands that break, then turns hard or sugary.'],
      avoid: ['Stirring syrup after it boils. It can crystallise.', 'Testing with a hot finger. Use a spoon and cool it first.', 'Walking away; the stage changes within a minute.'],
      tr: 'Boil 1 cup sugar and 1 cup water. Test at 5, 8, 11 and 14 minutes and write down what each thread looks like.',
      rem: 'Water out, stage up. Know the stage before you start the sweet.' }),

    L({ slug: 'sweet-2', num: '16.2', title: 'Roasting Besan, Suji and Atta in Ghee',
      sub: 'Raw flour tastes of paste. Roasting turns it nutty.',
      key: 'Roast flour in ghee on low heat, stirring constantly. The colour and the smell tell you when it is done, not the clock.',
      fig: swatch('Colour progression of besan roasting in ghee', [['Raw', '0 min, pale', 'warm', 0.25], ['Lumpy paste', '3–4 min', 'warm', 0.4], ['Sandy, loose', '8–10 min', 'warm', 0.6], ['Golden, nutty', '12–18 min', 'hot', 0.55], ['Too far', '20+ min', 'char', 0.65]], 'Besan goes from pale yellow to golden. If it turns brown it will taste bitter.'),
      table: tbl(['Flour', 'Ghee per 1 cup', 'Heat', 'Time', 'Ready when'], [['Besan', '1/3–1/2 cup', 'Low', '12–18 min', 'Loose and sandy, golden, nutty smell, ghee separates'], ['Suji (semolina)', '1/4 cup', 'Low', '5–8 min', 'Pale gold, each grain separate, sweet smell'], ['Atta (whole wheat)', '1/2 cup', 'Low-medium', '12–15 min', 'Light brown, nutty, thick and glossy'], ['Moong dal, soaked and ground', '1/2 cup', 'Low', '30–40 min', 'Deep gold, fat separates, no raw smell']]),
      what: ['Raw flour has starch and protein that taste pasty. Heat in fat dries the flour and toasts it (Maillard browning).', 'At first the flour absorbs ghee and clumps. As water leaves, it loosens and turns sandy.', 'Besan is bitter-raw until the proteins brown lightly. Past that, it burns fast because it is so fine.', 'Atta roasts slowest and goes darkest; suji needs only gentle toasting.'],
      achieve: [['Heat ghee on low heat. Add the flour all at once.', 'Stir constantly with a flat spoon, scraping the bottom, for the whole roast.', 'Watch the stages: lumpy paste, then loosening, then sandy, then golden with a nutty smell.', 'Stop when the colour is a shade lighter than you want; heat from the pan finishes it.', 'Add syrup or milk at once, away from the flame if the pan is very hot (it will splutter).'],
        [['Besan ladoo', 'low heat, 12–18 min, until nutty; cool 10 min before adding sugar'], ['Suji halwa', 'roast 5–8 min until pale gold, then add hot water or milk standing back'], ['Atta halwa (kada prasad)', 'equal ghee, atta, sugar; roast 12–15 min on low until light brown'], ['Moong dal halwa', 'slow roast 30–40 min; stir every minute']]],
      spot: ['Right: loose, glossy, nutty aroma, ghee shimmering at the edges.', 'Under-roasted: pasty or raw smell.', 'Over-roasted: dark, bitter smell, dry and sticky together.'],
      avoid: ['High heat.', 'Walking away from besan.', 'Adding cold liquid to hot roasted flour; it clumps and splashes.', 'Adding sugar while the besan is still very hot for ladoo; it melts and the ladoo goes oily.'],
      tr: 'Roast 1/2 cup besan in ghee and take a pinch out at 3, 8, 12 and 16 minutes on a plate. Compare colour and smell.',
      rem: 'Low heat, keep stirring, go by smell and sand-like texture.' }),

    L({ slug: 'sweet-3', num: '16.3', title: 'Reducing Milk: Rabri, Khoya and Kheer',
      sub: 'Milk is 87% water. Sweets like these are patient evaporation.',
      key: 'Milk thickens as water boils off. Constant movement keeps milk solids from sticking and burning on the pan, and skin from forming a hard sheet.',
      table: tbl(['Sweet', 'Reduction', 'Time (from 1 litre)', 'Finish'], [['Rabri', 'To about 1/4 volume, skin folded in', '60–90 min', 'Sugar and cardamom, thick, creamy layers'], ['Kheer (with rice)', 'To about 1/2, rice cooks in it', '45–60 min', 'Sugar added last, creamy not set'], ['Khoya (mawa)', 'To about 1/5, then scraped', '75–120 min', 'Dry, crumbly, pale cream dough'], ['Basundi', 'To about 1/2', '40–50 min', 'Sugar, nutmeg, saffron'], ['Rasmalai milk', 'To about 1/2', '30–40 min', 'Sugar, saffron, cardamom']]),
      what: ['Boiling milk loses water but keeps fat, protein (casein) and lactose.', 'The solids stick to the bottom. They scorch in minutes; scorched milk tastes burnt-caramel and spreads through the whole pot.', 'A skin forms on top as protein dries. Stir it back in and it becomes the cream-like flecks in rabri.', 'Adding sugar early slows reduction and raises the chance of scorching; add it late in kheer and rabri.'],
      achieve: [['Use a heavy-bottomed pan. Rinse it with water first so milk does not stick.', 'Bring milk to a boil on medium, then drop to low heat.', 'Stir every 2–3 minutes. Scrape the sides and bottom, folding any skin back in.', 'Keep the milk at a gentle simmer: small bubbles at the edges, not a rolling boil.', 'Add sugar in the last 10 minutes, then cardamom or saffron. Cool; it thickens more as it cools.'],
        [['Rabri', 'low heat, fold the skin 10–12 times'], ['Khoya', 'keep stirring from the middle stage; scrape the pan until a dough forms'], ['Kheer', 'cook washed rice in milk 30–40 min; sugar at the end'], ['Basundi', 'stir often; add sugar when half reduced']]],
      spot: ['Done: spoon leaves a trail, colour pale cream to light golden.', 'Scorched: brown flecks, burnt smell. Do not scrape the bottom into the pot.', 'Curdled: grainy, usually from acid or too-hot rice pan.'],
      avoid: ['Leaving milk unattended on high flame.', 'Adding sugar at the start of khoya.', 'Scraping scorched bottom into the kheer.', 'Using thin-bottomed pans.'],
      tr: 'Boil 500 ml milk to 250 ml on low heat, stirring and then without stirring in another pan. Compare skin, colour and burnt smell.',
      rem: 'Heavy pan, low heat, keep stirring, sugar late.' }),

    L({ slug: 'sweet-4', num: '16.4', title: 'Chhena for Rasgulla and Sandesh',
      sub: 'Soft and smooth, or crumbly and dry, depending on how you curdle and drain.',
      key: 'Milk curdled with lemon juice or vinegar splits into curds (chhena) and whey. How much you press, rest and knead decides softness.',
      table: tbl(['Goal', 'Milk', 'Acid', 'Temp', 'Drain', 'Knead'], [['Rasgulla (soft, spongy)', 'Full-fat, 1 litre', '2–3 tbsp lemon juice', '80–85°C', 'Rinse, hang 20–30 min, still a little moist', '8–10 min until smooth'], ['Sandesh (smooth)', 'Full-fat, 1 litre', '2 tbsp lemon juice', '80–85°C', 'Hang 30–40 min, drier', '3–5 min, then cook lightly'], ['Paneer (firm, crumbly cut)', 'Full-fat, 1 litre', '3 tbsp lemon juice', '90°C+', 'Press 20–40 min under weight', 'No kneading'], ['Crumbly chhena (cake, rasmalai base)', 'Full-fat', 'Strong acid, high heat', '90–95°C', 'Hang 1 h, firm', 'No kneading']]),
      what: ['Acid and heat make casein proteins clump into curds.', 'Gentle acid at 80–85°C makes tender, fine curds. Too hot or too much acid makes tough rubbery curds.', 'Rinsing with cold water removes sourness and stops cooking.', 'Water left in chhena makes rasgulla soft; too much makes it fall apart; too little makes it hard and crumbly.', 'Kneading breaks curds into smooth paste with a tiny oily sheen that holds the rasgulla together.'],
      achieve: [['Boil 1 litre full-fat milk, then take it off the heat and cool for 1–2 minutes to about 85°C.', 'Add lemon juice (2–3 tbsp diluted with water) slowly, stirring gently until curds separate and whey is clear green-yellow.', 'Pour into muslin, rinse under cold water for 1 minute, squeeze lightly.', 'Hang or press 20–30 minutes. It should hold shape but still feel slightly moist.', 'Knead on a plate with the heel of your palm for 8–10 minutes until smooth and slightly sticky. Shape into 20–24 smooth balls with no cracks.'],
        [['Rasgulla', 'boil balls 15–20 min in 1-thread-thin syrup (1:4 sugar to water), then soak in cooled syrup'], ['Sandesh', 'knead 3 min, cook with sugar on low till it leaves the pan'], ['Rasmalai', 'flatten balls, simmer in light syrup, soak in thick milk'], ['Paneer', 'press, cut into cubes and fry or add to curry']]],
      spot: ['Good chhena: pale, soft, smooth when pressed, no grains.', 'Too dry: cracks when rolled; rasgulla turn hard.', 'Too wet: sticky, rasgulla break in syrup.', 'Too sour: whey tastes of lemon; rinse again.'],
      avoid: ['Over-pressing chhena.', 'Using low-fat milk.', 'Dropping balls with cracks into syrup.', 'Boiling rasgulla in syrup that is too thick.'],
      tr: 'Make two batches of chhena: one hung 20 minutes, one pressed 1 hour. Knead and roll both; see which cracks.',
      rem: 'Warm milk, gentle acid, rinse, hang until just moist, knead till smooth.' }),

    L({ slug: 'sweet-5', num: '16.5', title: 'Jaggery vs Sugar',
      sub: 'Jaggery is not just brown sugar. It behaves differently.',
      key: 'Jaggery (gur) contains water, minerals and invert sugars. It melts at a lower temperature, burns faster and clumps with milk or acid, so it needs different handling.',
      table: tbl(['', 'White sugar', 'Jaggery'], [['Composition', '99% sucrose', '60–85% sucrose plus invert sugars, minerals, moisture'], ['Melts and caramelises', 'About 160–180°C', 'Starts browning around 110–120°C'], ['Burns', 'Dark caramel at 180°C+', 'Bitter burnt edge by 150°C'], ['In milk', 'Dissolves easily', 'Can curdle hot milk; add milk off the heat'], ['Moisture', 'Dry', 'Absorbs water; clumpy'], ['Good for', 'Syrups, jalebi, barfi, halwa', 'Chikki, til ladoo, gur paratha, payasam, puran poli']]),
      what: ['Jaggery has acids, minerals and invert sugars that make it darker and quicker to brown.', 'Its moisture means it dissolves fast in water but is sticky and stays soft.', 'The acid and minerals can curdle milk. That is why a kheer with jaggery splits when jaggery is added to boiling milk.', 'Sugar crystallises easily; jaggery syrup is stickier and rarely crystallises sharply.'],
      achieve: [['Chop or grate jaggery so it melts evenly.', 'Melt jaggery in a little water on low heat; strain to remove dust.', 'For jaggery syrups, boil gently and watch: it thickens in 5–8 minutes for 1-thread.', 'For payasam or kheer: cool milk to just warm before stirring in melted jaggery, or add jaggery off the heat.', 'To replace sugar, use about 1 cup grated jaggery for 3/4 cup sugar, and reduce other liquid slightly.'],
        [['Chikki', 'melt jaggery with a spoon of ghee until a drop cracks in cold water, add nuts, press at once'], ['Til ladoo', 'jaggery syrup to soft ball (about 112°C) then mix and shape warm'], ['Puran poli', 'cooked chana dal with jaggery on low heat, stirring till thick'], ['Kerala payasam', 'melt jaggery separately, add to cooked rice and then coconut milk']]],
      spot: ['Good: deep brown, caramel-toffee smell.', 'Burnt: bitter, smoky.', 'Curdled: milk flecks floating in the dish.'],
      avoid: ['Adding jaggery to boiling milk.', 'Cooking jaggery syrup on high heat.', 'Using damp jaggery for chikki.'],
      tr: 'Melt 1/2 cup jaggery and 1/2 cup sugar separately with 1/4 cup water. Note the colour and the time they take to reach 1-thread.',
      rem: 'Lower heat, add milk off the heat, watch for bitterness.' }),

    L({ slug: 'sweet-6', num: '16.6', title: 'Crystallisation Fixes',
      sub: 'Why syrup turns gritty and how to prevent it.',
      key: 'Sugar wants to go back to crystals. A speck of sugar on the pan wall, a stir at the wrong time, or too little water starts it. Acid or a bit of milk keeps syrup smooth.',
      table: tbl(['Problem', 'Cause', 'Fix'], [['Gritty or sugary syrup', 'Crystals stuck to pan wall; stirring after boil', 'Brush the wall with a wet spoon or cover for 1 minute so steam washes it'], ['Syrup sets hard in pot', 'Overcooked, too hot', 'Add 2–3 tbsp water and reheat gently to dissolve'], ['White coating on sweets', 'Syrup too thick or cooled too fast', 'Use 1-thread and dip while syrup is warm'], ['Barfi or ladoo turns grainy', 'Sugar stirred in before it dissolved; syrup too thick', 'Dissolve in water first, then add to base'], ['Fudgy, not set', 'Syrup undercooked', 'Return to heat for 2–3 minutes and test again']]),
      what: ['Sugar in a supersaturated syrup needs only one seed crystal to start growing more.', 'A crystal on the pan wall, dust or a dirty spoon is enough.', 'Acid (lemon juice, a pinch of citric acid) or a little milk breaks some sugar into glucose and fructose, which gets in the way of crystals forming.', 'Keeping the syrup undisturbed as it cools and dissolving all sugar before boiling prevents seeds.'],
      achieve: [['Use a clean, heavy pan and clean spoons.', 'Dissolve sugar fully in water before it comes to a boil; stir only until clear.', 'After it boils, do not stir. Swirl the pan if needed.', 'Add a few drops of lemon juice (about 1/4 tsp per cup of sugar) or a spoon of milk; skim off the scum that rises.', 'If crystals appear, add a spoonful of water, cover the pan for 1 minute, then uncover and continue.'],
        [['Jalebi syrup', 'add a squeeze of lemon; keep warm; never stir cold'], ['Barfi syrup', 'dissolve sugar in milk, cook down, stir only as the recipe says'], ['Boondi ladoo', 'add 1/4 tsp citric acid to syrup to avoid sugary coating'], ['Chikki', 'a pinch of baking soda (1/8 tsp) makes it crisp and lighter']]],
      spot: ['Smooth: glossy, clear syrup.', 'Starting to crystallise: cloudy, white specks at the edge.', 'Fully crystallised: opaque and hard.'],
      avoid: ['Stirring boiling syrup.', 'Scraping the pan wall into the syrup.', 'Sticking a used spoon back in.'],
      tr: 'Make two syrups. Stir one hard while boiling and leave the other alone. Cool both and look at the difference.',
      rem: 'Clean pan, dissolve first, no stirring, a drop of acid.' }),

    L({ slug: 'sweet-7', num: '16.7', title: 'Frying Sweets: Gulab Jamun and Jalebi',
      sub: 'Low and slow for jamun, hot and quick for jalebi.',
      key: 'Gulab jamun fries at 140–150°C so the inside cooks before the outside browns. Jalebi needs hotter oil, about 170–180°C, for fast crispness.',
      table: tbl(['Sweet', 'Oil temp', 'Time', 'Ready when', 'Then'], [['Gulab jamun', '140–150°C', '8–12 min, turn often', 'Deep golden brown, even, puffs up', 'Into warm 1-thread syrup (60–70°C) for 30–60 min'], ['Jalebi', '170–180°C', '1–2 min per side', 'Crisp, golden, no bubbles', 'Dip 20–30 s in hot 1-thread syrup'], ['Boondi', '170–180°C', '1–2 min', 'Pale gold, floats, not crisp', 'Into 1-thread syrup 2 min'], ['Malpua', '150–160°C', '2–3 min per side', 'Golden edges, lacy', 'Dip 10 s in warm syrup'], ['Shakkarpara', '140–150°C', '6–8 min', 'Light gold, crisp', 'Coat in 2-thread syrup']]),
      what: ['Jamun dough contains milk solids and a little flour; it has to cook all the way through while staying soft.', 'High heat browns the outside before the centre cooks, leaving a raw core and a hard shell.', 'Warm syrup enters the pores of the fried jamun as it cools; hot syrup shrinks the surface and makes the jamun hard.', 'Jalebi batter is fermented thin, so it needs hot oil to set fast and become crisp.'],
      achieve: [['Mix dough lightly. Knead only until smooth, 1–2 minutes. Over-kneading makes hard jamun.', 'Roll into smooth, crack-free balls (they double in size).', 'Heat oil or ghee to 140–150°C. Test with a tiny ball; it should rise slowly in 5–8 seconds with small bubbles.', 'Fry on low heat, turning gently, for 8–12 minutes until even deep brown.', 'Drain 1 minute, then drop into warm syrup (not boiling) and soak 30–60 minutes.'],
        [['Gulab jamun', 'low heat, 10 min, warm syrup'], ['Jalebi', 'pipe spirals into 170–180°C oil, dip in hot syrup 20 s'], ['Boondi', 'press batter through a ladle with holes into hot oil, drain'], ['Malpua', 'thin batter on medium heat, finish in syrup']]],
      spot: ['Right: jamun is the same colour all over, grows 2×, and is soft when pressed.', 'Too hot: dark outside, pale hard inside.', 'Too cold: oily, flat, breaks apart.'],
      avoid: ['Crowding the pan.', 'Cracks in the dough balls (they burst in oil).', 'Pouring hot syrup on hot jamun.', 'Frying jamun on high flame.'],
      tr: 'Fry one test jamun at 140–150°C and one at 180°C. Cut both in half after cooling and compare the centres.',
      rem: 'Jamun low and slow, jalebi hot and quick, syrup warm for jamun.' }),
  ],
};
