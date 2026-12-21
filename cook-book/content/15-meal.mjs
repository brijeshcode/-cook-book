const HOW = {"meal-1":[["Pick one dal or legume for protein.","Add one grain: rice (1 cup raw per 3–4 people) or 2 rotis per person.","Add one or two vegetables, one cooked and one raw or salad.","Add curd or raita, a pickle and something crisp (papad).","Check the plate: colours, textures, and no two dishes with the same flavour."],[["Simple thali","dal, rice, jeera aloo, cucumber raita, papad"],["Roti thali","2 rotis, palak paneer, dal tadka, onion-lemon salad"],["Light meal","khichdi, curd, pickle, roasted papad"],["Festival thali","puri, aloo sabzi, kheer, raita"]]],"meal-2":[["Write the dishes with their times.","Start the longest task first: soak or boil dal, rice or beans.","Prep vegetables and masala while it cooks.","Cook the sabzi next, then the dish that must be hot last (rotis, tadka).","Finish with rotis, tadka and fresh toppings just before serving."],[["Dal, rice, sabzi, roti (60 min)","0 min dal in the cooker (15 min); 10 min rice; 15 min chop veg; 25 min sabzi; 40 min knead and roll; 50 min tadka"],["Rajma chawal","soak overnight; cook rajma 40 min; rice 20 min; masala 15 min"],["Idli sambar","batter ready; sambar 25 min; idli steam 12 min last"]]],"meal-3":[["Read the whole recipe once.","Wash, peel and cut all vegetables.","Measure spices into one small bowl or katori each.","Keep oil, salt and water within reach.","Set the pan, plates and serving spoons ready."],[["Dal tadka","jeera, hing, garlic, chilli and ghee in katoris before heating"],["Paneer curry","onion, tomato, ginger-garlic and spices in separate bowls"],["Pulao","rice soaked 20 min, vegetables cut, whole spices ready"],["Kneaded dough","covered 20 min before rolling"]]],"meal-4":[["Choose dishes that store well: dal, rajma, chole, gravy bases, cooked rice.","Cook 2–3 portions at once.","Cool quickly within 2 hours: spread in shallow containers.","Store in clean airtight boxes in the fridge at 5°C or below.","Label the date; eat within 3 days, freeze for longer."],[["Onion-tomato gravy base","cook in a big batch; freeze in 1/2 cup portions for up to 1 month"],["Dal","cook a litre; fridge 3 days; do the tadka fresh"],["Rice","cool in a shallow tray; fridge 1 day; reheat well"],["Chapati dough","fridge up to 2 days; bring to room temperature"]]],"meal-5":[["Cool hot food within 2 hours, not on the counter overnight.","Use clean, dry airtight containers.","Keep the fridge at or below 5°C.","Keep raw and cooked food on separate shelves, cooked on top.","Check smell, colour and texture before eating."],[["Cooked dal or sabzi","fridge 2–3 days"],["Cooked rice","fridge 1 day only; cool fast"],["Cut fruit or salad","fridge 1 day, covered"],["Frozen portions","freeze flat, thaw in the fridge overnight, use in 24 hours"]]],"meal-6":[["Take food out of the fridge 10–15 minutes early.","Reheat on the stove, covered, stirring often.","Add 2–3 tbsp of water to thick dal or gravy.","Heat until bubbling and steaming all the way through (about 75°C inside).","Reheat only once; do not reheat what is already reheated."],[["Dal","bring to a boil, simmer 5 min, then fresh tadka"],["Rice","sprinkle 2 tbsp water, cover, steam 3–4 min on low or microwave 2 min"],["Roti","dry tawa 20 seconds each side, or wrap in a damp cloth"],["Sabzi","medium heat with 1–2 tbsp water, lid on 4–5 min"]]],"meal-7":[["Keep separate boards and knives for raw and cooked.","Wash hands for 20 seconds with soap before and after handling raw food.","Cut salad and fruit first, other raw things later.","Wash the board, knife and hands between jobs.","Use a clean spoon for tasting."],[["Salad then sabzi","cut salad first on a clean board"],["Paneer and vegetables","cut paneer first, wash board with hot soapy water before vegetables"],["Cooked food","use a clean plate, not the one that held raw ingredients"],["Tasting","fresh spoon each time"]]],"meal-8":[["Write the timeline backwards from serving time.","Start the long tasks first (dal, soaking, grains).","Do prep while those cook.","Cook the sabzi and then the dishes that need to be served hot.","Finish with fresh tadka, coriander and rotis; plate in 5 minutes."],[["Lunch for 4, ready at 1:00 pm","11:30 dal on; 11:45 rice on; 12:00 chop; 12:15 sabzi; 12:35 dough; 12:50 rotis and tadka"],["Weekend dinner","pressure-cook dal 15 min; sabzi 20 min; rice 18 min; rotis last"],["Guests","make gravy ahead, reheat 5 min, tadka at serving time"]]],"meal-9":[["Taste every dish alone, then together on a plate.","Name the problem: too salty, too sour, too hot, too heavy or too similar.","Fix with the other dishes: curd for heat, lemon for heaviness, plain rice for salt.","If all dishes are heavy, add a raw salad and lemon.","If all are bland, add a pickle and a fresh chutney."],[["Salty sabzi","serve with plain rice and curd"],["Spicy curry","cool with raita and plain roti"],["Everything oily","add cucumber-onion salad with lemon"],["Everything soft","add papad or fried onion on top"]]],"meal-10":[["Write the dish, date and time.","Note the heat, time and amounts you used.","Write the result: texture, taste, colour and smell.","Add one thing to change next time.","Cook it again and compare."],[["Dal","22 min in the cooker; too thick; add 1/2 cup water next time"],["Rice","1:2 water; sticky; try 1:1.75 next time"],["Sabzi","medium heat, 12 min; browned well; same again"]]],"meal-11":[["Pick a menu of four dishes: dal, rice or roti, sabzi, raita or salad.","Write a timeline backwards from the serving time.","Prep all ingredients before you light the stove.","Cook in order, tasting and adjusting each dish.","Serve, then explain the science of each dish in one sentence."],[["Menu","dal tadka, jeera rice, aloo gobi, cucumber raita"],["Timeline","dal 15 min, rice 18 min, sabzi 20 min, tadka last 2 min"],["Explain","why the pan is dry for gobi, why dal needs time, why tadka goes on last"]]],"meal-12":[["Read each checklist item.","Tick it only if you can do it and explain why.","For items you cannot tick, cook that skill again this week.","Note the dish you used to practise.","Come back and re-check after a month."],[["Browning","I can brown onions in 3 stages and explain why"],["Salt","I can fix an oversalted dish"],["Planning","I can plan a four-dish meal with timings"]]]};
const how = (slug) => HOW[slug] ? `<h2>How to achieve it</h2>
<ol class="how">${HOW[slug][0].map(x => `<li>${x}</li>`).join('')}</ol>
<ul class="how-ex">${HOW[slug][1].map(([a, b]) => `<li><strong>${a}</strong> — ${b}</li>`).join('')}</ul>` : '';
const li = a => a.map(x => `<li>${x}</li>`).join('');
const flow = (items, fills, arrows = true, y = 80, h = 80) => {
  const n = items.length, g = arrows ? 22 : 12, w = (570 - (n - 1) * g) / n;
  return `<svg viewBox="0 0 600 240" role="img" aria-label="${items.join(', ').replace(/\|/g, ' ')}">` + items.map((s, i) => {
    const x = 15 + i * (w + g), p = s.split('|'), c = fills[i % fills.length];
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="var(--${c})" opacity=".8" stroke="var(--ink)"/>` +
      p.map((t, j) => `<text x="${x + w / 2}" y="${y + h / 2 + (j - (p.length - 1) / 2) * 18 + 5}" text-anchor="middle" font-size="14" fill="var(--ink)">${t}</text>`).join('') +
      (arrows && i < n - 1 ? `<polygon points="${x + w + 4},${y + h / 2 - 6} ${x + w + 18},${y + h / 2} ${x + w + 4},${y + h / 2 + 6}" fill="var(--ink)"/>` : '');
  }).join('') + `</svg>`;
};
const L = (slug, num, title, sub, key, svg, cap, what, spot, avoid, tr, rem) => ({
  slug, num, title, sub,
  body: `<p class="key">${key}</p>
<figure class="fig">${svg}<figcaption>${cap}</figcaption></figure>
<h2>What's happening</h2>
<ul>${li(what)}</ul>
${how(slug)}
<h2>How to spot it</h2>
<ul>${li(spot)}</ul>
<h2>Avoid</h2>
<ul>${li(avoid)}</ul>
<div class="try"><strong>Try it</strong><p>${tr}</p></div>
<p class="remember">${rem}</p>`,
});

export default {
  id: 'ch15', n: '15', name: 'Meal Planning & Food Safety', emoji: '🍽️', blurb: 'Putting it all together',
  label: 'Chapter 15 · Meal Planning & Food Safety', accent: 'veg',
  cover: 'meal-1',
  pages: [
    L('meal-1', '15.1', 'The Balanced Meal', 'Judge the whole plate, not one dish.',
      'A balanced meal gives each food a role. Think of a thali: the whole plate works together.',
      flow(['Staple|roti, rice', 'Protein|dal, paneer', 'Vegetables|sabzi, salad', 'Fat|ghee, oil'], ['warm', 'hot', 'veg', 'spice'], false),
      'Four roles on a thali.',
      ['Grain or staple gives energy: roti, rice, millets.', 'Pulses and protein-rich foods build and repair: dal, chole, paneer.', 'Vegetables give fibre, colour and freshness.', 'A little fat carries flavour and helps absorb some vitamins.', 'Mix colours and textures: soft dal, crisp papad, fresh raita.'],
      ['The plate has several colours.', 'No dish repeats the same flavour or texture.'],
      ['Planning each dish alone. Look at the whole meal.', 'All dishes rich or all dry. Balance with something light.'],
      'Write a dinner menu with all four roles. Mark one soft, one crisp and one fresh item.',
      'Plan the whole thali, not just one dish.'),

    L('meal-2', '15.2', 'Cooking Order', 'Start the slowest job first.',
      'Start long tasks first. Cook items that hold well early, and finish delicate items near serving.',
      flow(['Soak|and rice', 'Dal|and gravy', 'Dry|sabzi', 'Roti|and tadka'], ['cool', 'hot', 'veg', 'warm']),
      'Order from slowest to quickest.',
      ['Long jobs go first: soaking, boiling grains, pressure-cooking dal.', 'Prep before you heat the pan, so nothing burns while you chop.', 'Dal and gravies hold heat well. Cook them early.', 'Rotis, fried items and fresh tadka are best last.'],
      ['Everything finishes close together.', 'Hot food is hot, and crisp food is still crisp.'],
      ['Making rotis first. They cool and dry. Make them last.', 'Starting to chop with oil already hot. Prep first.'],
      'Plan dal, rice, sabzi and roti. Write the order, then cook and note whether everything was ready together.',
      'Slow things first, delicate things last.'),

    L('meal-3', '15.3', 'Mise en Place', 'Have everything ready before you heat the pan.',
      'Mise en place means everything is washed, cut, measured and ready before cooking. Keep raw and ready-to-eat foods apart.',
      flow(['Wash', 'Cut', 'Measure', 'Organise'], ['cool', 'veg', 'warm', 'hot']),
      'Prep steps before heat.',
      ['High-heat steps like tadka move in seconds. You cannot chop mid-tadka.', 'Wash and drain vegetables so they do not add water to hot oil.', 'Keep spices measured in small bowls in cooking order.', 'Keep raw vegetables apart from ready-to-eat foods like salad or curd.', 'Place spoons, lids and a plate within reach.'],
      ['Counter is neat, bowls are in order.', 'You never search while the pan is hot.'],
      ['Chopping while the tadka sits on heat. Prep first.', 'Wet vegetables in hot oil. Drain and pat dry.'],
      'Cook a simple sabzi twice: once with everything prepped, once chopping as you go. Notice the stress and the timing.',
      'Prep first, then cook calmly.'),

    L('meal-4', '15.4', 'Batch Preparation', 'Cook extra, store it safely.',
      'Batch cooking saves time only if you cool, store and reheat safely. Cool fast, refrigerate promptly, label dates, freeze extra.',
      `<svg viewBox="0 0 600 240" role="img" aria-label="Deep pot cools slowly, shallow tray cools fast"><rect x="60" y="60" width="130" height="130" rx="6" fill="var(--hot)" opacity=".7" stroke="var(--ink)"/><text x="125" y="40" text-anchor="middle" font-size="14" fill="var(--ink)">Deep pot: slow</text><rect x="300" y="130" width="260" height="55" rx="6" fill="var(--cool)" opacity=".7" stroke="var(--ink)"/><text x="430" y="110" text-anchor="middle" font-size="14" fill="var(--ink)">Shallow container: fast</text><text x="125" y="215" text-anchor="middle" font-size="14" fill="var(--spice)">Stays warm too long</text><text x="430" y="215" text-anchor="middle" font-size="14" fill="var(--veg)">Cools quickly</text></svg>`,
      'Shallow containers cool food faster.',
      ['Bacteria grow quickly in warm, moist cooked food.', 'Shallow containers cool faster than a deep pot.', 'Refrigerate soon after cooling; do not leave food out for hours.', 'Label with the date. Freeze extra in portions.'],
      ['Food is cool to the touch before the lid goes on.', 'Every container carries a date label.'],
      ['Leaving a big pot of dal out overnight. Divide and refrigerate promptly.', 'Unlabelled boxes. Add the date.', 'Storing food hot in the fridge door. Cool a little first, then chill.'],
      'Cook a pot of dal. Split it into one shallow tray and one small deep pot. Check which cools faster after 20 minutes.',
      'Cool fast, chill soon, label the date.'),

    L('meal-5', '15.5', 'Safe Storage', 'Time, temperature and cleanliness decide safety.',
      'Food safety depends on time, temperature, hygiene and the food itself. When in doubt, throw it out; never taste to test.',
      flow(['Cold|fridge', 'Danger|warm room', 'Hot|reheated well'], ['cool', 'spice', 'hot']),
      'Keep perishable food cold or hot, not warm.',
      ['Refrigerate perishables: cooked rice, dal, paneer, cut fruit, curd.', 'Do not leave cooked food out for long, especially in warm weather.', 'Moist, cooked food spoils faster than dry food.', 'Follow local food-safety guidance for storage times.', 'Cooked rice is a known risk if left warm; chill it soon.'],
      ['Sour smell, slimy texture, mould or bubbles in food that should not have them.'],
      ['Tasting to see if it is still fine. Discard instead.', 'Keeping leftovers too long. Eat or freeze early.', 'Dirty hands or spoons in storage containers. Use clean ones.'],
      'Check your fridge: label every leftover with the date. Decide what to eat soon and what to freeze.',
      'When in doubt, discard it.'),

    L('meal-6', '15.6', 'Reheating', 'Heat all the way through, not just the top.',
      'Reheat thoroughly and evenly. Stir to remove cold spots, and reheat only what you need.',
      `<svg viewBox="0 0 600 240" role="img" aria-label="Unstirred bowl has cold centre, stirred is even"><circle cx="150" cy="120" r="70" fill="var(--hot)" opacity=".7" stroke="var(--ink)"/><circle cx="150" cy="120" r="28" fill="var(--cool)" stroke="var(--ink)"/><text x="150" y="215" text-anchor="middle" font-size="14" fill="var(--ink)">Cold centre</text><circle cx="450" cy="120" r="70" fill="var(--hot)" opacity=".7" stroke="var(--ink)"/><text x="450" y="215" text-anchor="middle" font-size="14" fill="var(--ink)">Stirred: even</text></svg>`,
      'Stirring removes cold spots.',
      ['Thick dal and gravy heat slowly in the centre.', 'Stirring spreads heat evenly.', 'Heat until steaming hot throughout.', 'Reheat only what you will eat. Each cool-reheat cycle adds risk.'],
      ['Steam rises from the whole dish.', 'Bubbling at the edges and the middle.'],
      ['Reheating the whole pot every day. Take out a portion.', 'Warming only until lukewarm. Heat it fully.', 'Skipping the stir in microwave reheating. Stir halfway.'],
      'Reheat a bowl of dal in a microwave or pan. Stir halfway and touch-test the centre carefully with a spoon.',
      'Heat evenly, reheat only once.'),

    L('meal-7', '15.7', 'Cross-Contamination', 'Keep germs from moving between foods.',
      'Cross-contamination moves germs from one food, hand or tool to another. Keep clean and ready-to-eat foods apart from raw and unwashed items.',
      flow(['Wash|hands', 'Clean|tools', 'Separate|raw, ready', 'Wash|produce'], ['cool', 'warm', 'hot', 'veg']),
      'Four habits that prevent it.',
      ['Wash hands before cooking and after handling raw produce or wiping surfaces.', 'Clean knives, boards and spoons between tasks.', 'Keep raw foods apart from cooked and ready-to-eat foods like salad and raita.', 'Wash vegetables and fruit well, especially if eaten raw.'],
      ['Clean board and knife for each stage.', 'Salad and cooked food never share a plate before serving.'],
      ['Using one board for raw vegetables and for cut fruit or salad. Wash it between uses.', 'Tasting with the cooking spoon and stirring again. Use a clean spoon.', 'Putting cooked food on a plate that held raw ingredients. Use a clean plate.'],
      'Wash your hands, then cut a salad on a clean board before any raw vegetable. Note which steps you cleaned.',
      'Clean hands, clean tools, separate foods.'),

    {
      slug: 'meal-8', num: '15.8', title: 'Managing a Cooking Session', sub: 'Follow one order from plan to leftovers.',
      body: `<p class="key">A good session follows a clear order. Plan first, cook efficiently, finish delicate things last, then store leftovers.</p>
<figure class="fig">${flow(['Plan|and check', 'Long|tasks', 'Prep|and cook', 'Finish|and serve'], ['cool', 'warm', 'hot', 'veg'])}<figcaption>Four phases of a cooking session.</figcaption></figure>
<h2>The order</h2>
<ol>
<li>Read the plan.</li>
<li>Check ingredients and equipment.</li>
<li>Start long components such as soaking and grains.</li>
<li>Prep aromatics and vegetables.</li>
<li>Cook in an efficient order.</li>
<li>Taste and adjust.</li>
<li>Finish delicate textures and aromas (fresh coriander, tadka, crisp toppings).</li>
<li>Serve, then store leftovers promptly.</li>
</ol>
${how('meal-8')}
<h2>Avoid</h2>
<ul><li>Starting without checking supplies. Check first.</li><li>Leaving leftovers on the counter. Store them soon after the meal.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook dal, rice and a sabzi using this order. Write the clock time at each step and see where you lost time.</p></div>
<p class="remember">Plan, prep, cook in order, finish last, store promptly.</p>`,
    },

    L('meal-9', '15.9', 'Troubleshooting a Whole Meal', 'Fix the meal, not just one dish.',
      'When the whole meal feels off, adjust the balance. Often one fresh or crisp item fixes it.',
      flow(['Too early|keep hot', 'Too rich|add fresh', 'All soft|add crisp', 'Clash|simplify'], ['warm', 'hot', 'veg', 'cool'], false),
      'Quick fixes for a whole meal.',
      ['Ready too early: keep it safely hot, or cool it and reheat later.', 'Too rich: add a fresh or acidic part such as salad, lemon or raita.', 'All soft: add a crisp item such as papad or roasted peanuts.', 'Flavours compete: simplify and let one dish lead.'],
      ['One plate feels heavy or flat.', 'No dish stands out because all are equally strong.'],
      ['Adding more spice to fix richness. Add freshness instead.', 'Leaving food warm for hours. Chill and reheat instead.'],
      'Take a heavy meal, such as paneer gravy with naan. Add lemon onion salad and see how the plate changes.',
      'Balance the plate with fresh, acidic or crisp touches.'),

    {
      slug: 'meal-10', num: '15.10', title: 'Observation Journal', sub: 'Write down what happened to learn faster.',
      body: `<p class="key">A short journal turns one cook into a lesson. Note what you did, what changed and what to change next time.</p>
<figure class="fig">${flow(['Do', 'Observe', 'Write', 'Adjust'], ['warm', 'cool', 'veg', 'hot'])}<figcaption>The learning loop.</figcaption></figure>
<h2>What to record</h2>
<table>
<thead><tr><th>Item</th><th>Example</th></tr></thead>
<tbody>
<tr><td>Ingredient and quantity</td><td>1 cup toor dal, 3 cups water</td></tr>
<tr><td>Cut and prep</td><td>Onion sliced thin, dal soaked 30 min</td></tr>
<tr><td>Heat and time</td><td>Medium heat, 25 min</td></tr>
<tr><td>Water and fat</td><td>1 tbsp ghee in tadka</td></tr>
<tr><td>What changed and when</td><td>Onions browned at minute 8</td></tr>
<tr><td>Final aroma, flavour, texture</td><td>Nutty, slightly salty, creamy</td></tr>
<tr><td>Change next time</td><td>Less water, more salt</td></tr>
</tbody>
</table>
${how('meal-10')}
<h2>Avoid</h2>
<ul><li>Writing only "it was good". Note specific details.</li><li>Changing many things at once. Change one and note the result.</li></ul>
<div class="try"><strong>Try it</strong><p>Cook one dish this week and fill this table. Cook it again with one change and compare notes.</p></div>
<p class="remember">Write it down and you will improve faster.</p>`,
    },

    {
      slug: 'meal-11', num: '15.11', title: 'Final Course Project', sub: 'Cook a full meal and explain the science.',
      body: `<p class="key">Plan and cook one vegetarian meal, then explain the science behind each step.</p>
<figure class="fig">${flow(['Grain|or roti', 'Pulse|dish', 'Vegetable|browned', 'Fresh|accompaniment'], ['warm', 'hot', 'veg', 'cool'], false)}<figcaption>Four parts of the project meal.</figcaption></figure>
<h2>The meal</h2>
<ul>
<li>One grain or flatbread (rice, roti, millet).</li>
<li>One pulse dish (dal, chole, rajma).</li>
<li>One vegetable dish that uses browning or controlled moisture.</li>
<li>One fresh or acidic accompaniment (raita, kachumber, lemon pickle).</li>
</ul>
<h2>Explain each step</h2>
<ul>
<li>Heat transfer: how heat moves through the pan and food.</li>
<li>Moisture: where water was added, held or evaporated.</li>
<li>Starch and protein changes: why grain, dough and pulses softened.</li>
<li>Browning: where Maillard or caramelisation happened.</li>
<li>Seasoning: when and why you added salt, spice and acid.</li>
<li>Texture: what you did to get it.</li>
</ul>
${how('meal-11')}
<h2>Avoid</h2>
<ul><li>Skipping safety. Cook kidney beans fully, cool and store leftovers promptly.</li></ul>
<div class="try"><strong>Try it</strong><p>Plan the cooking order, cook the meal, fill the observation table and write a short explanation of each step.</p></div>
<p class="remember">If you can explain it, you understand it.</p>`,
    },

    {
      slug: 'meal-12', num: '15.12', title: 'Course Completion Checklist', sub: 'Tick what you can explain and do.',
      body: `<p class="key">You have finished when you can explain each point below in your own words and show it in your cooking.</p>
<h2>Checklist</h2>
<ul>
<li>☐ Explain how heat moves through food.</li>
<li>☐ Control moisture and evaporation.</li>
<li>☐ Explain how fats carry flavour and affect texture.</li>
<li>☐ Predict how vegetables will cook.</li>
<li>☐ Use spices without burning them.</li>
<li>☐ Tell Maillard browning from caramelisation.</li>
<li>☐ Cook starches and grains well.</li>
<li>☐ Cook pulses safely and tender.</li>
<li>☐ Manage dairy and plant alternatives.</li>
<li>☐ Understand fermentation and leavening basics.</li>
<li>☐ Adjust dough and batter.</li>
<li>☐ Build and troubleshoot gravies.</li>
<li>☐ Balance flavour and texture.</li>
<li>☐ Plan, store and reheat food safely.</li>
</ul>
${how('meal-12')}
<div class="try"><strong>Try it</strong><p>Pick any unticked item. Cook one dish that practises it and write what you learned.</p></div>
<p class="remember">Keep cooking, keep observing, keep adjusting.</p>`,
    },
  ],
};
