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
  id: 'ch14', n: '14', name: 'Texture & Mouthfeel', emoji: '🍘', blurb: 'Crisp, tender, creamy, chewy',
  label: 'Chapter 14 · Texture & Mouthfeel', accent: 'neutral',
  cover: 'texture-7',
  pages: [
    L('texture-1', '14.1', 'Mouthfeel', 'Texture is how food feels, not how it tastes.',
      'Mouthfeel is the feel of food in your mouth. Flavour and texture work together, so a well-seasoned dish can still feel wrong.',
      flow(['Smooth|Creamy', 'Dry|Oily', 'Crisp|Chewy', 'Gritty|Watery'], ['warm', 'cool', 'hot', 'veg'], false),
      'Common words for mouthfeel.',
      ['Texture words: smooth, creamy, dry, oily, crisp, chewy, gritty, watery.', 'Texture comes from structure: water, fat, starch, protein and fibre.', 'Good dishes mix textures on purpose, such as soft rice with a crisp papad.', 'Your brain judges taste and feel together.'],
      ['Chew slowly and name the texture before you judge the taste.', 'Ask: is it too thick, too thin, too hard, too soft?'],
      ['Fixing only salt when the real problem is a watery dal. Check texture too.', 'Serving everything soft. Add something crisp or fresh.'],
      'Eat a spoon of plain curd, then roasted peanuts, then plain boiled rice. Write one texture word for each.',
      'Taste and texture are judged together.'),

    L('texture-2', '14.2', 'Crispness', 'Crisp food is dry and rigid.',
      'Crisp food has a dry, rigid structure that snaps. Surface moisture and trapped steam are the enemy.',
      `<svg viewBox="0 0 600 240" role="img" aria-label="Open rack stays crisp, covered plate gets soggy"><rect x="40" y="110" width="200" height="22" rx="4" fill="var(--warm)" stroke="var(--ink)"/><line x1="60" y1="140" x2="60" y2="190" stroke="var(--ink)" stroke-width="3"/><line x1="220" y1="140" x2="220" y2="190" stroke="var(--ink)" stroke-width="3"/><text x="140" y="95" text-anchor="middle" font-size="14" fill="var(--ink)">Open rack: steam escapes</text><text x="140" y="215" text-anchor="middle" font-size="14" fill="var(--ink)">Stays crisp</text><path d="M330 140 Q430 40 530 140 Z" fill="var(--card)" stroke="var(--ink)"/><rect x="350" y="140" width="160" height="22" rx="4" fill="var(--hot)" opacity=".7" stroke="var(--ink)"/><path d="M380 130 q10 -15 0 -30 M430 130 q10 -15 0 -30 M480 130 q10 -15 0 -30" fill="none" stroke="var(--cool)" stroke-width="2"/><text x="430" y="30" text-anchor="middle" font-size="14" fill="var(--ink)">Covered: steam traps</text><text x="430" y="215" text-anchor="middle" font-size="14" fill="var(--ink)">Goes soft</text></svg>`,
      'Steam trapped under a lid softens a crisp coating.',
      ['Crisp means dry and rigid; it fractures when bitten.', 'Water on the surface turns to steam and softens the coating.', 'Hot pakoras and samosas release steam. Trapped steam makes them soggy.', 'A dry, well-browned crust stays crisp longer.'],
      ['Sound: a clear snap or crunch.', 'Sight: dry, evenly browned surface.', 'Touch: stiff, not bendy.'],
      ['Stacking hot fried food on a plate. Drain on a rack or paper.', 'Covering hot fried food tightly. Leave it uncovered or loosely covered.', 'Frying too cool, so the food soaks up oil. Keep the oil hot.'],
      'Fry two pakoras. Put one on a rack and the other in a closed box. Check both after 10 minutes.',
      'Let steam escape and crisp food stays crisp.'),

    L('texture-3', '14.3', 'Tenderness', 'Tender means the structure has softened.',
      'Cooking softens the structures in vegetables, pulses, grains and dough. How soft is right depends on the dish.',
      flow(['Raw|firm', 'Tender|just right', 'Mushy|too far'], ['veg', 'warm', 'char']),
      'Cooking time moves food from firm to tender to mushy.',
      ['Heat and moisture soften fibres in vegetables and starch in rice and dal.', 'Four things control it: time, moisture, piece size and acidity.', 'Acid (tamarind, tomato, lemon) slows softening in vegetables and pulses.', 'Target changes: dal should be soft, but a stir-fried bhindi should keep some bite.'],
      ['A knife or fork slides in with light resistance.', 'Pressed grain or dal breaks easily between fingers.'],
      ['Adding tomato or tamarind to dal before it softens. Soften first, then add acid.', 'Mixing big and small pieces. Cut them evenly.', 'Cooking by time alone. Test by touch.'],
      'Boil two potato pieces, one large and one small. Poke both every 3 minutes and note when each turns tender.',
      'Decide how soft you want it, then test often.'),

    L('texture-4', '14.4', 'Creaminess', 'Creamy food feels smooth and full.',
      'Creaminess comes from tiny fat droplets, fine particles and starch, all blended smooth.',
      `<svg viewBox="0 0 600 240" role="img" aria-label="Coarse lumps versus fine blended particles"><rect x="30" y="50" width="240" height="140" rx="10" fill="var(--card)" stroke="var(--ink)"/><circle cx="80" cy="100" r="18" fill="var(--hot)"/><circle cx="160" cy="130" r="22" fill="var(--hot)"/><circle cx="220" cy="90" r="14" fill="var(--hot)"/><circle cx="110" cy="160" r="12" fill="var(--hot)"/><text x="150" y="30" text-anchor="middle" font-size="14" fill="var(--ink)">Coarse: not creamy</text><rect x="330" y="50" width="240" height="140" rx="10" fill="var(--card)" stroke="var(--ink)"/><g fill="var(--warm)"><circle cx="370" cy="90" r="3"/><circle cx="410" cy="120" r="3"/><circle cx="450" cy="80" r="3"/><circle cx="490" cy="130" r="3"/><circle cx="530" cy="100" r="3"/><circle cx="390" cy="160" r="3"/><circle cx="470" cy="165" r="3"/><circle cx="520" cy="155" r="3"/><circle cx="430" cy="100" r="3"/><circle cx="360" cy="130" r="3"/></g><text x="450" y="30" text-anchor="middle" font-size="14" fill="var(--ink)">Fine and even: creamy</text></svg>`,
      'Smaller, evenly spread particles feel smoother.',
      ['Fat droplets coat the tongue and feel rich.', 'Starch swells in water and thickens the liquid.', 'Blending cashews, onion or tomato into gravy gives fine particles.', 'Starch plus fat gives a fuller feel, as in shahi paneer or kheer.', 'Thicker is not always better. Too thick feels heavy and pasty.'],
      ['Gravy coats the spoon in a smooth layer.', 'No lumps or specks when you stir.'],
      ['Under-blending. Blend longer, adding a little water.', 'Too much starch or flour. It turns gluey; thin with hot water.', 'Boiling cream or curd hard. It can split; keep heat gentle.'],
      'Blend soaked cashews with water for 30 seconds, then 2 minutes. Rub a drop between your fingers each time.',
      'Fine particles, a little fat and starch make creamy.'),

    L('texture-5', '14.5', 'Chewiness & Elasticity', 'Gluten, protein and starch make food stretchy or chewy.',
      'Chew comes from stretchy gluten, set proteins and starch structures. Kneading and resting shape it.',
      flow(['Flour|+ water', 'Knead|builds gluten', 'Rest|relaxes it', 'Soft|roti'], ['warm', 'hot', 'cool', 'veg']),
      'Dough becomes elastic with water and kneading, then soft after rest.',
      ['Wheat flour plus water forms gluten, a stretchy network.', 'Kneading builds it; resting relaxes it so dough rolls easily.', 'Paneer proteins set firm with heat. Long cooking makes them rubbery.', 'Under-soaked grains or too little water stay hard and chewy; overcooking can turn them gummy.'],
      ['Dough springs back slowly when poked.', 'Rested dough stretches without tearing.'],
      ['Rolling dough right after kneading. Rest it 20 minutes.', 'Cooking paneer too long. Add it near the end.', 'Using too little water for rice or dough. Measure it.'],
      'Make two small dough balls. Roll one right after kneading and one after 20 minutes of rest. Compare.',
      'Knead for strength, rest for softness.'),

    L('texture-6', '14.6', 'Graininess', 'Gritty food has particles that did not dissolve or break down.',
      'Graininess comes from undissolved particles, coarse grinding or ingredients that have separated.',
      flow(['Soak', 'Cook', 'Grind', 'Strain'], ['cool', 'hot', 'warm', 'veg']),
      'Four steps that remove grit.',
      ['Hard seeds, nuts and dry spices stay coarse if not soaked or ground fine.', 'Undercooked starch or flour feels raw and powdery.', 'Boiling curd or milk can split it into curds and watery liquid.', 'Sometimes texture is meant, such as rava upma or coarse chutney.'],
      ['Specks on the tongue or teeth.', 'Liquid separating from solid bits.'],
      ['Skipping the soak for cashews or poppy seeds. Soak 20 minutes in warm water.', 'Adding besan or flour dry. Mix to a smooth paste first.', 'Boiling curd hard. Whisk it and add on low heat.'],
      'Grind dry cashews, then soaked cashews, with the same water. Compare smoothness.',
      'First check if the texture is meant to be there.'),

    L('texture-7', '14.7', 'Managing Contrast', 'A good plate mixes soft, crisp, creamy and fresh.',
      'Use contrast on purpose. Add crunch at the last moment and keep crisp food away from wet gravy.',
      `<svg viewBox="0 0 600 240" role="img" aria-label="Chaat bowl with soft base, creamy curd, fresh onion and crisp sev on top"><ellipse cx="300" cy="150" rx="150" ry="60" fill="var(--card)" stroke="var(--ink)"/><ellipse cx="300" cy="135" rx="120" ry="35" fill="var(--warm)" opacity=".8"/><ellipse cx="300" cy="125" rx="90" ry="22" fill="var(--veg)" opacity=".8"/><path d="M240 105 q20 -25 40 0 M290 100 q20 -25 40 0 M340 105 q15 -20 30 0" fill="none" stroke="var(--hot)" stroke-width="3"/><text x="430" y="70" font-size="14" fill="var(--ink)">Crisp sev: last</text><text x="60" y="60" font-size="14" fill="var(--ink)">Soft base</text><text x="60" y="90" font-size="14" fill="var(--ink)">Creamy curd</text><text x="60" y="120" font-size="14" fill="var(--ink)">Fresh onion</text></svg>`,
      'Layers of different textures, crunch added last.',
      ['Soft, crisp, creamy and fresh each add interest.', 'Crunchy toppings absorb moisture fast, so add them just before serving.', 'Sev on chaat, fried onion on biryani and papad with dal rice all follow this rule.', 'Raw salad or raita refreshes a rich, soft meal.'],
      ['Every bite has some variety.', 'The crunchy part still crunches when you eat.'],
      ['Mixing sev into chaat early. Add it at the table.', 'Pouring gravy over crisp items. Serve gravy separately.', 'A meal that is all soft. Add one crisp and one fresh side.'],
      'Make two bowls of bhel. Add crisp puri to one right away and to the other after 15 minutes. Compare.',
      'Crunch last, gravy apart.'),

    L('texture-8', '14.8', 'Troubleshooting Texture', 'Find the cause, then fix the texture.',
      'Match the problem to its cause. Most texture problems come from time, liquid or heat.',
      `<svg viewBox="0 0 600 240" role="img" aria-label="Problem to fix table"><g font-size="14" fill="var(--ink)"><rect x="20" y="15" width="130" height="40" rx="6" fill="var(--warm)" opacity=".8"/><text x="85" y="40" text-anchor="middle">Mushy</text><text x="170" y="40">Less time and liquid, bigger pieces</text><rect x="20" y="65" width="130" height="40" rx="6" fill="var(--warm)" opacity=".8"/><text x="85" y="90" text-anchor="middle">Rubbery</text><text x="170" y="90">Cook less, rest dough</text><rect x="20" y="115" width="130" height="40" rx="6" fill="var(--warm)" opacity=".8"/><text x="85" y="140" text-anchor="middle">Watery</text><text x="170" y="140">Reduce liquid, drain</text><rect x="20" y="165" width="130" height="40" rx="6" fill="var(--warm)" opacity=".8"/><text x="85" y="190" text-anchor="middle">Greasy</text><text x="170" y="190">Less fat, right heat, drain</text></g></svg>`,
      'Common texture problems and the usual fixes.',
      ['Mushy: too much time or liquid, or pieces too small. Cook less, use less water, cut larger.', 'Rubbery: overcooked protein or overworked dough. Cook less, rest the dough.', 'Watery: too much liquid. Simmer uncovered or drain.', 'Greasy: too much fat, too low heat, or no draining. Use less oil, heat well, drain.', 'Gritty: soak, cook, grind and strain.'],
      ['Taste and press the food. Is it too soft, too tough, too loose or too oily?'],
      ['Changing many things at once. Change one and note the result.', 'Adding water to fix everything. Often less is better.'],
      'Pick one dish that came out wrong. Name the texture problem, change one thing, cook it again.',
      'Name the problem, find the cause, change one thing.'),

    L('texture-9', '14.9', 'Recap & Practice', 'Decide the texture first.',
      'Decide the target texture first. Then choose ingredients, cut, water, heat and timing to reach it.',
      flow(['Target|texture', 'Ingredient|and cut', 'Water|and fat', 'Heat|and time'], ['veg', 'warm', 'cool', 'hot']),
      'Plan backward from the texture you want.',
      ['Name the goal: crisp, soft, creamy or chewy.', 'Cut size changes how fast the inside softens.', 'Water and fat set creaminess and crispness.', 'Heat and time finish the job.'],
      ['Compare your result with your goal after each cook.'],
      ['Cooking without a target. Decide first.'],
      'Roast two trays of vegetables, one cut small and one cut large, at the same heat. Aim for soft inside and browned outside, and compare.',
      'Texture is planned, not luck.'),
  ],
};
