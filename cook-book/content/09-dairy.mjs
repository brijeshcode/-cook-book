const fig = (label, cap, inner) => `<figure class="fig"><svg viewBox="0 0 600 220" role="img" aria-label="${label}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const T = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" font-size="14" text-anchor="${a}" fill="var(--ink)">${s}</text>`;
const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--${c})" opacity="0.35" stroke="var(--ink-soft)"/>`;
const arrow = (x1, y, x2) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="var(--ink)" stroke-width="2"/><polygon points="${x2},${y} ${x2 - 9},${y - 5} ${x2 - 9},${y + 5}" fill="var(--ink)"/>`;

export default {
  id: 'ch9', n: '9', name: 'Dairy & Plant Alternatives', emoji: '🥛', blurb: 'Milk, paneer, curd & cream',
  label: 'Chapter 9 · Dairy & Plant Alternatives', accent: 'water',
  cover: 'dairy-3',
  pages: [
    { slug: 'dairy-1', num: '9.1', title: 'What Milk Is', sub: 'Mostly water, with fat, protein, lactose and minerals.',
      body: `<p class="key">Milk is water holding fat, proteins, milk sugar (lactose) and minerals. Heat changes the proteins and can scorch the base.</p>
${fig('Parts of milk', 'Milk is mostly water with tiny fat drops and dissolved solids.',
  `<rect x="150" y="30" width="300" height="140" rx="12" fill="var(--cool)" opacity="0.25" stroke="var(--ink)" stroke-width="2"/><circle cx="220" cy="80" r="9" fill="var(--warm)"/><circle cx="300" cy="110" r="9" fill="var(--warm)"/><circle cx="380" cy="75" r="9" fill="var(--warm)"/>${T(300, 60, 'Water + protein + lactose')}${T(300, 150, 'Fat drops')}${T(300, 200, 'Skin and base scorch when heated')}`)}
<h2>What's happening</h2>
<ul><li>Heating changes milk proteins. They form a skin on top.</li><li>Proteins and sugars stick and burn on the pan base.</li><li>Reducing milk (for kheer) needs stirring and moderate heat.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Pick milk by fat: full-fat (6%) for dahi, paneer, kheer; toned (3%) for tea and everyday use.</li><li>Boil raw packet or loose milk once, then simmer 2–3 minutes. Pasteurised packet milk only needs warming.</li><li>Stir while heating and keep the flame medium so the bottom does not catch.</li><li>Cool to the temperature the recipe needs: 40–45°C for dahi, 80–90°C for paneer.</li><li>Store boiled milk in the fridge (below 5°C) and use within 2 days.</li></ol>
<ul class="how-ex"><li><strong>Tea</strong> — toned milk, add near the end so it does not split with acid tea leaves</li><li><strong>Dahi</strong> — full-fat milk gives thick, creamy curd; toned gives thinner curd</li><li><strong>Paneer</strong> — 1 litre full-fat milk gives about 150–200 g paneer</li><li><strong>Kheer</strong> — full-fat milk, simmer on low for 40–50 minutes</li><li><strong>Masala chai</strong> — boil water, tea and spices first, then add milk and simmer 2 minutes</li></ul>
<h2>How to spot it</h2>
<ul><li>Skin on the surface means protein is setting.</li><li>A brown smell or specks signals scorching.</li></ul>
<h2>Avoid</h2>
<ul><li>High heat on thin pans. Fix: use a heavy pan and medium-low heat.</li><li>Walking away. Fix: stir often, scraping the base.</li></ul>
<div class="try"><strong>Try it</strong><p>Warm a cup of milk gently and watch the skin form. Stir to break it, then compare with another cup left unstirred.</p></div>
<p class="remember">Stir milk and keep the heat moderate.</p>` },

    { slug: 'dairy-2', num: '9.2', title: 'Protein and Coagulation', sub: 'Milk proteins clump together under acid, enzymes or heat.',
      body: `<p class="key">Curds form when milk proteins clump. Acid, enzymes or heat can cause it. Paneer uses acid to separate curds from whey.</p>
${fig('Milk splits into curd and whey', 'Acid makes proteins clump; the liquid whey drains away.',
  `${box(50, 60, 120, 80, 'cool')}${T(110, 105, 'Milk')}${arrow(190, 100, 330)}${T(260, 85, 'acid')}${box(350, 40, 110, 70, 'warm')}${T(405, 80, 'Curds')}${box(350, 120, 200, 50, 'cool')}${T(450, 150, 'Whey')}`)}
<h2>What's happening</h2>
<ul><li>Acid (lemon, vinegar) makes proteins clump into curds.</li><li>The liquid left behind is whey.</li><li>Temperature and the amount of acid change texture: too much gives tough, rubbery curds.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Heat milk to a rolling boil, then lower the flame.</li><li>Add acid a spoon at a time: lemon juice, vinegar or sour curd.</li><li>Stir gently once and wait. Stop adding acid when the whey turns pale yellow-green and clear.</li><li>Strain through muslin and rinse lightly with cold water to stop the acid.</li><li>Use the whey: knead into atta, or cook dal or soup in it.</li></ol>
<ul class="how-ex"><li><strong>Paneer</strong> — 1 litre milk, 2–3 tbsp lemon juice or 1.5 tbsp vinegar, diluted with equal water</li><li><strong>Chhena (for sweets)</strong> — curdle at about 80°C, drain, do not press hard</li><li><strong>Sour-curd method</strong> — use 3–4 tbsp sour curd per litre, slower and softer</li><li><strong>Rennet cheese</strong> — needs rennet at about 35°C; lemon will not make it</li></ul>
<h2>How to spot it</h2>
<ul><li>Small clumps float in clear, greenish whey when separation is done.</li></ul>
<h2>Avoid</h2>
<ul><li>Dumping in all the acid. Fix: add gradually until it separates.</li><li>Boiling hard after curdling. Fix: switch off heat once whey is clear.</li></ul>
<div class="try"><strong>Try it</strong><p>Warm two cups of milk. Add lemon juice to one a spoon at a time and stop when it splits. Add double to the other. Compare curds.</p></div>
<p class="remember">Acid curdles milk; add it with care.</p>` },

    { slug: 'dairy-3', num: '9.3', title: 'Making Paneer', sub: 'Warm milk, a little acid, then drain and press.',
      body: `<p class="key">Add food acid slowly to hot milk until curds separate. Press time decides how firm the paneer is.</p>
${fig('Paneer steps', 'Heat, curdle, drain, press.',
  `${box(30, 60, 110, 70, 'cool')}${T(85, 100, 'Heat milk')}${arrow(145, 95, 185)}${box(190, 60, 110, 70, 'warm')}${T(245, 100, 'Add acid')}${arrow(305, 95, 345)}${box(350, 60, 110, 70, 'veg')}${T(405, 100, 'Drain')}${arrow(465, 95, 495)}${box(500, 60, 80, 70, 'hot')}${T(540, 100, 'Press')}`)}
<h2>What's happening</h2>
<ul><li>Hot milk plus a little acid separates curds from whey.</li><li>Excess acid makes the paneer sour and tough.</li><li>Pressing squeezes out whey. More pressing means a firmer block.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Boil 1 litre full-fat milk. Switch off the flame and wait 1 minute.</li><li>Mix 2–3 tbsp lemon juice (or 1.5 tbsp vinegar) with 3 tbsp water.</li><li>Add it slowly, 1 tbsp at a time, stirring gently, until curds separate and whey turns clear.</li><li>Rest 3–5 minutes, then pour into a muslin-lined sieve.</li><li>Rinse with cold water for 30 seconds to remove sourness.</li><li>Tie the cloth, squeeze out water, and press under a weight: 15 minutes for soft, 45–60 minutes for firm.</li><li>Cool in cold water, then refrigerate. Use within 3–4 days.</li></ol>
<ul class="how-ex"><li><strong>Soft paneer (for bhurji, paratha)</strong> — press only 10–15 minutes, crumble at once</li><li><strong>Firm paneer (for tikka, cubes)</strong> — press 45–60 minutes under a 1–2 kg weight</li><li><strong>Soft paneer in gravy</strong> — soak cubes in warm salted water for 10 minutes, add in the last 3–4 minutes</li><li><strong>Yield</strong> — 1 litre full-fat milk gives about 150–200 g paneer</li><li><strong>Softer, more paneer</strong> — buffalo milk gives more and softer paneer</li></ul>
<h2>How to spot it</h2>
<ul><li>Soft, crumbly curds: lightly pressed. Firm, sliceable block: pressed longer.</li></ul>
<h2>Avoid</h2>
<ul><li>Too much lemon. Fix: add slowly and stop when whey turns clear.</li><li>Skipping a rinse. Fix: rinse curds lightly to remove sourness.</li></ul>
<div class="try"><strong>Try it</strong><p>Make two batches. Press one for 15 minutes and the other for an hour. Compare firmness and cut each into cubes.</p></div>
<p class="remember">More pressing, firmer paneer.</p>` },

    { slug: 'dairy-4', num: '9.4', title: 'Curd and Yoghurt', sub: 'Bacteria turn lactose into acid, which thickens the milk.',
      body: `<p class="key">Friendly bacteria turn lactose into lactic acid. The acid sets the proteins, thickening milk into curd. Heating curd directly can split it.</p>
${fig('Milk to curd', 'Bacteria make acid; protein network sets.',
  `${box(50, 60, 150, 80, 'cool')}${T(125, 105, 'Warm milk')}${arrow(215, 100, 385)}${T(300, 85, 'bacteria + time')}${box(400, 60, 150, 80, 'warm')}${T(475, 105, 'Set curd')}`)}
<h2>What's happening</h2>
<ul><li>Bacteria feed on lactose and make lactic acid.</li><li>Acid makes proteins link up and set.</li><li>Direct high heat on curd can make proteins clump and the liquid separate.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Boil the milk, then cool to 40–45°C. A drop on your wrist should feel warm, not hot.</li><li>Mix 1 tsp fresh curd per cup of milk (about 1 tbsp per 500 ml) with a little warm milk. Use fresh, mildly sour curd.</li><li>Stir into the milk, cover, and keep still in a warm place.</li><li>Set for 6–10 hours, or overnight. Do not shake it.</li><li>Refrigerate once set. Keep 1–2 tbsp as the next starter.</li></ol>
<ul class="how-ex"><li><strong>Summer dahi</strong> — sets in 4–6 hours at 30–35°C; use less starter or it turns sour</li><li><strong>Winter dahi</strong> — warm the milk to 45°C and set in a covered pot, inside an oven with the light on, or in a casserole, 8–12 hours</li><li><strong>Thick dahi</strong> — simmer milk to reduce by about one fifth before setting</li><li><strong>Hung curd</strong> — tie in muslin and hang 2–3 hours for thick curd, 5–6 hours for cheese-like</li><li><strong>Raita</strong> — whisk set curd smooth, add salt, roasted jeera, chopped cucumber</li><li><strong>Lassi</strong> — blend 1 cup curd with 1 cup cold water and a pinch of salt or sugar</li></ul>
<h2>How to spot it</h2>
<ul><li>Well-set curd holds a clean cut and smells pleasantly tangy.</li></ul>
<h2>Avoid</h2>
<ul><li>Adding cold curd to a hot pan (kadhi, gravy). Fix: whisk it smooth, then add slowly while stirring.</li><li>Boiling hard. Fix: keep a gentle simmer.</li></ul>
<div class="try"><strong>Try it</strong><p>Heat two spoons of whisked curd in a pan over gentle heat, and another two spoons over strong heat. Compare smoothness.</p></div>
<p class="remember">Whisk curd, stir it in, heat gently.</p>` },

    { slug: 'dairy-5', num: '9.5', title: 'Cream and Fat', sub: 'Cream brings richness and a smooth mouthfeel.',
      body: `<p class="key">Cream adds richness. High heat and strong acid can make it unstable, so add it gently and avoid unnecessary boiling.</p>
${fig('Fat droplets', 'Fat held evenly gives a smooth texture; heat or acid can break it.',
  `${box(40, 50, 240, 110, 'warm')}${T(160, 90, 'Smooth cream')}<circle cx="110" cy="125" r="8" fill="var(--warm)"/><circle cx="160" cy="130" r="8" fill="var(--warm)"/><circle cx="210" cy="125" r="8" fill="var(--warm)"/>${box(320, 50, 240, 110, 'hot')}${T(440, 90, 'Split cream')}<circle cx="370" cy="130" r="18" fill="var(--warm)"/><circle cx="470" cy="125" r="22" fill="var(--warm)"/>`)}
<h2>What's happening</h2>
<ul><li>Cream is rich in fat droplets spread through water.</li><li>Fat gives a silky feel and carries flavour.</li><li>Strong heat or acid can break the balance, and fat may separate.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Collect malai from boiled, cooled milk daily and refrigerate it.</li><li>For white butter, churn or beat chilled malai (or curd) until butter separates. Add a few ice cubes.</li><li>Squeeze the butter in cold water. Keep it chilled.</li><li>For ghee, melt butter on low heat and simmer 15–20 minutes.</li><li>Watch the cues: foam, then a clear golden liquid with light-brown solids at the bottom and a nutty smell.</li><li>Switch off at 110–120°C and strain through a fine sieve.</li></ol>
<ul class="how-ex"><li><strong>Ghee from malai/butter</strong> — 1 kg butter gives about 750–800 g ghee</li><li><strong>Malai kofta / korma</strong> — blend cream or malai with cashew paste for a smooth gravy</li><li><strong>Whipped cream</strong> — chill cream and bowl, whip 5–7 minutes; needs 30%+ fat</li><li><strong>Rabri</strong> — simmer 1 litre milk on low for 45–60 minutes until it reduces to about one third, pushing malai back in</li><li><strong>Khoya</strong> — cook 1 litre full-fat milk on medium-low, stirring constantly, until it turns into a soft mass, about 45–60 minutes</li><li><strong>Kheer</strong> — simmer milk with rice for 40–50 minutes; add sugar after the rice is soft</li></ul>
<h2>How to spot it</h2>
<ul><li>Oily streaks on the surface mean the cream is breaking.</li></ul>
<h2>Avoid</h2>
<ul><li>Boiling cream hard in a tomato gravy. Fix: add near the end, with the heat low.</li><li>Pouring it in cold. Fix: warm it slightly or temper it.</li></ul>
<div class="try"><strong>Try it</strong><p>Add cream to a tomato gravy off the heat, and to another on a rolling boil. Compare texture.</p></div>
<p class="remember">Add cream late, gently.</p>` },

    { slug: 'dairy-6', num: '9.6', title: 'Preventing Splitting', sub: 'Gentle heat, slow acid and tempering keep dairy smooth.',
      body: `<p class="key">Dairy splits when proteins clump or fat separates. Use moderate heat, add acid gradually and temper cold dairy with hot liquid.</p>
${fig('Tempering', 'Mix a little hot liquid into cold dairy first, then pour it all in.',
  `${box(40, 60, 150, 80, 'cool')}${T(115, 105, 'Cold dairy')}${arrow(205, 100, 285)}${T(245, 85, 'add hot')}${box(300, 60, 130, 80, 'warm')}${T(365, 105, 'Warm mix')}${arrow(445, 100, 495)}${box(500, 60, 80, 80, 'hot')}${T(540, 105, 'Pot')}`)}
<h2>What's happening</h2>
<ul><li>Sudden heat or acid makes proteins clump.</li><li>Too much heat or acid can separate fat.</li><li>Tempering raises the temperature of the dairy slowly.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Keep the flame low whenever dairy is in the pan.</li><li>Take the pan off the heat or lower the flame before adding dairy.</li><li>Whisk the curd smooth first. For kadhi or gravy, whisk in 1 tsp besan or cornflour per cup of curd.</li><li>Temper: mix a few spoons of hot gravy into the curd, then add it back.</li><li>Stir constantly. Do not boil hard after adding curd or cream.</li><li>Add lemon, tomato or tamarind before the dairy, not after.</li></ol>
<ul class="how-ex"><li><strong>Curd gravy (korma, dahi sabzi)</strong> — whisk 1 cup curd, add 1 tsp besan, pour into gravy on low, stir 3–4 minutes</li><li><strong>Kadhi</strong> — whisk besan into sour curd (2 tbsp besan per cup), then bring to a boil while stirring</li><li><strong>Tomato-cream gravy</strong> — cook tomato fully, cool 1–2 minutes, add cream, simmer gently</li><li><strong>Milk-based sauce</strong> — heat milk below 85°C and add acid slowly</li><li><strong>Paneer butter masala</strong> — add paneer and cream last, off high heat</li></ul>
<h2>How to spot it</h2>
<ul><li>Grainy, curdled bits or oily streaks mean splitting.</li></ul>
<h2>Avoid</h2>
<ul><li>High flame after adding curd. Fix: lower the heat before adding.</li><li>Pouring cold milk into acidic gravy. Fix: temper first.</li></ul>
<div class="try"><strong>Try it</strong><p>Stir a spoon of hot gravy into whisked curd, repeat twice, then add it to the pot. Compare with adding curd straight.</p></div>
<p class="remember">Temper, stay gentle, add acid slowly.</p>` },

    { slug: 'dairy-7', num: '9.7', title: 'Plant Alternatives', sub: 'Soy, coconut, oat and nut drinks are not interchangeable.',
      body: `<p class="key">Plant milks differ in protein, fat, starch and stabilisers. Choose by flavour and job, and test them in the dish.</p>
${fig('Plant milks compared', 'Each plant drink behaves differently.',
  `${box(30, 50, 130, 90, 'warm')}${T(95, 85, 'Soy')}${T(95, 108, 'more protein')}${box(170, 50, 130, 90, 'cool')}${T(235, 85, 'Coconut')}${T(235, 108, 'fat-rich')}${box(310, 50, 130, 90, 'veg')}${T(375, 85, 'Oat')}${T(375, 108, 'may be starchy')}${box(450, 50, 120, 90, 'hot')}${T(510, 85, 'Nut')}${T(510, 108, 'varies')}`)}
<h2>What's happening</h2>
<ul><li>Coconut milk is fat-rich and suits curries and kheer.</li><li>Oat drinks can contain starch and may thicken on heating.</li><li>Soy usually has more protein than other plant milks.</li><li>Many contain stabilisers; behaviour changes with brand.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Match the plant milk to the job: soy for cooking and curd, coconut for curry and kheer, oat or almond for tea and shakes.</li><li>Choose unsweetened and unflavoured for savoury dishes.</li><li>Warm gently. Plant milks split in hot, acidic dishes.</li><li>Add thickener if needed: 1 tsp cornflour or 1 tbsp cashew paste per cup.</li><li>Taste and adjust sugar and salt; most plant milks have a different sweetness.</li></ol>
<ul class="how-ex"><li><strong>Coconut milk curry</strong> — add at the end, simmer on low, do not boil hard</li><li><strong>Soy curd</strong> — warm soy milk to 40–45°C, add a spoon of curd starter, set 8–10 hours</li><li><strong>Cashew cream</strong> — soak 1/4 cup cashews 30 minutes, blend smooth with 1/2 cup water</li><li><strong>Almond milk kheer</strong> — use thick almond milk with extra rice and low flame</li><li><strong>Tofu for paneer</strong> — press 15 minutes, cut firm cubes; handle gently</li></ul>
<h2>How to spot it</h2>
<ul><li>Some plant drinks curdle in hot, acidic dishes. Watch the pot.</li></ul>
<h2>Avoid</h2>
<ul><li>Swapping one for another blindly. Fix: test a small batch first.</li><li>Expecting them to set like paneer. Fix: use tofu for that role.</li></ul>
<div class="try"><strong>Try it</strong><p>Warm a spoon each of two plant milks with a few drops of lemon juice. Note which splits or thickens.</p></div>
<p class="remember">Pick plant milk by the job it must do.</p>` },

    { slug: 'dairy-8', num: '9.8', title: 'Dairy Flavour and Browning', sub: 'Browned milk solids give toasted flavours.',
      body: `<p class="key">When milk solids brown, they make toasted flavours that reducing water alone cannot. Heavy pans and controlled heat prevent scorching.</p>
${fig('Reduce then brown', 'Water leaves first, then solids brown.',
  `<rect x="40" y="90" width="520" height="30" rx="6" fill="var(--card)" stroke="var(--ink-soft)"/><rect x="40" y="90" width="260" height="30" rx="6" fill="var(--cool)" opacity="0.4"/><rect x="300" y="90" width="150" height="30" rx="6" fill="var(--warm)" opacity="0.5"/><rect x="450" y="90" width="110" height="30" rx="6" fill="var(--char)" opacity="0.6"/>${T(170, 80, 'Water evaporates')}${T(375, 80, 'Browns')}${T(505, 80, 'Burns')}`)}
<h2>What's happening</h2>
<ul><li>As water leaves, milk solids thicken (rabri, khoa).</li><li>Further heat browns proteins and sugars into toasty flavours.</li><li>Brown ghee residue is browned milk solids.</li><li>Past brown comes burnt and bitter.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Heat milk gently in a heavy-bottomed pan, stirring every few minutes.</li><li>Keep the flame medium-low. Scrape the bottom and sides often.</li><li>Let milk solids brown slowly; stop when light golden and nutty.</li><li>Add sugar after the milk has reduced, or the solids will not brown.</li><li>Cool slightly and use at once.</li></ol>
<ul class="how-ex"><li><strong>Khoya</strong> — stir 1 litre milk on medium-low for 45–60 minutes until a soft mass, about 200 g</li><li><strong>Rabri</strong> — scrape and push the malai back in every 5 minutes</li><li><strong>Ghee</strong> — simmer 15–20 minutes until the solids turn golden brown and smell nutty</li><li><strong>Gulab jamun</strong> — fry khoya dough balls on low, 5–7 minutes, until deep golden</li><li><strong>Burfi</strong> — cook khoya with sugar on low heat until it leaves the pan, then set</li></ul>
<h2>How to spot it</h2>
<ul><li>Nutty smell and golden-brown colour signal browning. A sharp, acrid smell signals burning.</li></ul>
<h2>Avoid</h2>
<ul><li>Thin pans and high heat. Fix: use a heavy pan and medium-low heat.</li><li>Stopping stirring. Fix: scrape the base regularly.</li></ul>
<div class="try"><strong>Try it</strong><p>Heat ghee gently until the solids at the bottom turn light brown. Smell and taste a drop on a spoon once cooled slightly, then discard anything burnt.</p></div>
<p class="remember">Brown gently; burnt is bitter.</p>` },

    { slug: 'dairy-9', num: '9.9', title: 'Recap and Practice', sub: 'Manage protein, fat, acid and heat.',
      body: `<p class="key">Dairy cooking is about managing proteins, fat, acidity and heat. Test plant alternatives in the actual dish.</p>
${fig('Four levers', 'These four things control dairy behaviour.',
  `${box(40, 50, 120, 90, 'cool')}${T(100, 100, 'Protein')}${box(170, 50, 120, 90, 'warm')}${T(230, 100, 'Fat')}${box(300, 50, 120, 90, 'spice')}${T(360, 100, 'Acid')}${box(430, 50, 130, 90, 'hot')}${T(495, 100, 'Heat')}`)}
<h2>What's happening</h2>
<ul><li>Acid and heat clump proteins.</li><li>Fat separates when treated roughly.</li><li>Gentle heat, tempering and slow acid keep texture smooth.</li><li>Plant milks behave differently from dairy.</li></ul>
<h2>How to achieve it</h2>
<ol class="how"><li>Start with the goal: smooth, thick, firm or fluffy.</li><li>Choose milk fat, the temperature, and the acid or culture.</li><li>Heat gently and stir.</li><li>Add acid or starter slowly and stop at the right point.</li><li>Taste, rest and store cold.</li></ol>
<ul class="how-ex"><li><strong>Dahi</strong> — 40–45°C milk, 1 tbsp starter per 500 ml, 6–10 hours</li><li><strong>Paneer</strong> — boil, 2–3 tbsp lemon per litre, press 15–60 minutes</li><li><strong>Ghee</strong> — simmer butter 15–20 minutes until clear and nutty</li><li><strong>Curd gravy</strong> — low flame, add 1 tsp besan, stir constantly</li><li><strong>Kheer</strong> — low flame, 40–50 minutes, stir often</li></ul>
<h2>How to spot it</h2>
<ul><li>Smooth means stable. Grainy or oily means split.</li></ul>
<h2>Avoid</h2>
<ul><li>High heat on dairy. Fix: lower the flame.</li></ul>
<div class="try"><strong>Try it</strong><p>Make a simple milk sauce: heat one portion gently, another strongly. Observe skin, splitting and base. Do not eat a scorched batch.</p></div>
<p class="remember">Gentle heat, slow acid, test substitutes.</p>` },
  ],
};
