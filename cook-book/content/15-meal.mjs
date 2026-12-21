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
<div class="try"><strong>Try it</strong><p>Pick any unticked item. Cook one dish that practises it and write what you learned.</p></div>
<p class="remember">Keep cooking, keep observing, keep adjusting.</p>`,
    },
  ],
};
