const k = c => c === 'none' ? 'none' : `var(--${c})`;
const T = (x, y, s, a = 'middle', sz = 14, f = 'ink') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" fill="${k(f)}">${s}</text>`;
const R = (x, y, w, h, fill, stroke = 'ink-faint', o = 1, rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${k(fill)}" stroke="${k(stroke)}" stroke-width="2" opacity="${o}"/>`;
const C = (x, y, r, fill, stroke = 'ink-faint', o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k(fill)}" stroke="${k(stroke)}" stroke-width="2" opacity="${o}"/>`;
const E = (x, y, rx, ry, fill, stroke = 'ink-faint') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${k(fill)}" stroke="${k(stroke)}" stroke-width="2"/>`;
const P = (d, stroke = 'ink-soft', w = 2, fill = 'none') => `<path d="${d}" fill="${k(fill)}" stroke="${k(stroke)}" stroke-width="${w}" stroke-linecap="round"/>`;
const Ar = (x1, y1, x2, y2, col = 'ink-soft') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${(x2 + Math.cos(a + o) * d).toFixed(1)},${(y2 + Math.sin(a + o) * d).toFixed(1)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k(col)}" stroke-width="3"/><polygon points="${x2},${y2} ${p(11, 2.7)} ${p(11, -2.7)}" fill="${k(col)}"/>`;
};
const fig = (aria, inner, cap, h = 230) => `<figure class="fig"><svg viewBox="0 0 600 ${h}" role="img" aria-label="${aria}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const L = (slug, num, title, sub, key, figure, what, spot, avoid, tryit, rem) => ({ slug, num, title, sub,
  body: `<p class="key">${key}</p>${figure}<h2>What's happening</h2><ul>${what.map(x => `<li>${x}</li>`).join('')}</ul><h2>How to spot it</h2><ul>${spot.map(x => `<li>${x}</li>`).join('')}</ul><h2>Avoid</h2><ul>${avoid.map(x => `<li>${x}</li>`).join('')}</ul><div class="try"><strong>Try it</strong><p>${tryit}</p></div><p class="remember">${rem}</p>` });

const pot = (x, wl, l1, l2) => R(x, 60, 150, 120, 'none', 'ink', 1, 4) + R(x + 2, wl, 146, 178 - wl, 'cool', 'cool', 0.4, 0) + R(x + 2, 128, 146, 50, 'warm', 'warm', 0.85, 0) + T(x + 75, 205, l1, 'middle', 14) + T(x + 75, 225, l2, 'middle', 13, 'ink-soft');
const wave = (x, y, w = 70, col = 'ink-soft') => P(`M${x} ${y} q${w / 6} -14 ${w / 3} 0 t${w / 3} 0 t${w / 3} 0`, col, 3);
const straight = (x, y, w = 70) => P(`M${x} ${y} h${w}`, 'ink-soft', 3);

export default {
  id: 'ch7', n: '7', name: 'Grains & Starches', emoji: '🌾', blurb: 'Rice, wheat, millets & thickening',
  label: 'Chapter 7 · Grains & Starches', accent: 'oil',
  cover: 'grain-1',
  pages: [
    L('grain-1', '7.1', `What Starch Is`, `Starch is the stored energy in grains and potatoes.`,
      `Starch is a plant carbohydrate made of long chains of glucose. It is packed into tiny granules that absorb water and swell when heated.`,
      fig(`A glucose chain, and a dry starch granule that swells with water and heat`,
        [60, 100, 140, 180, 220, 260].map(x => C(x, 50, 14, 'warm', 'warm')).join('') + P('M74 50 h12 M114 50 h12 M154 50 h12 M194 50 h12 M234 50 h12', 'ink-soft', 3) + T(295, 55, 'starch = long glucose chain', 'start', 14) +
        C(110, 150, 26, 'warm', 'warm') + T(110, 205, 'dry granule', 'middle', 14) + Ar(160, 150, 300, 150, 'hot') + T(230, 135, 'water + heat', 'middle', 13, 'ink-soft') +
        C(400, 150, 50, 'warm', 'warm', 0.6) + [[380, 140], [420, 160], [400, 175], [375, 165], [425, 135]].map(([x, y]) => C(x, y, 4, 'cool', 'cool')).join('') + T(400, 220, 'swollen granule', 'middle', 14), `A granule takes in water and gets bigger.`, 240),
      [`Rice, wheat, corn, millets and potatoes are all rich in starch.`, `Granules absorb water and swell when heated.`, `Different starches swell, thicken and set differently, so they give different textures.`, `Rice cooks fluffy, aloo turns soft and floury, and atta gives a chewy roti.`],
      [`Dry flour feels powdery and loose.`, `Cooked starch feels soft, smooth or sticky.`, `A starchy cooking liquid looks cloudy and slightly thick.`],
      [`Treating all starches alike: a cornflour slurry and a rice batter behave differently. Learn each one.`, `Cooking with too little water: starch needs water to swell. Add enough.`, `Skipping the soft-feel check: always check by touch or taste for doneness.`],
      `Stir one spoon of rice flour and one spoon of wheat flour into separate cups of warm water. Compare how thick and cloudy each looks and feels.`,
      `Starch plus water plus heat changes texture.`),
    L('grain-2', '7.2', `Gelatinization`, `Heated starch swells and thickens liquid.`,
      `Gelatinization is what happens when starch granules, heated with enough water, swell and release molecules that thicken the liquid.`,
      fig(`Three granules: dry, swollen, and burst releasing starch molecules into liquid`,
        C(90, 85, 25, 'warm', 'warm') + T(90, 150, 'Dry', 'middle', 15) + Ar(130, 85, 190, 85, 'hot') + C(260, 85, 40, 'warm', 'warm', 0.7) + T(260, 150, 'Swelling', 'middle', 15) + Ar(315, 85, 375, 85, 'hot') +
        C(450, 85, 45, 'warm', 'warm', 0.4) + [[400, 60], [405, 110], [500, 55], [505, 105], [455, 140], [450, 28]].map(([x, y]) => C(x, y, 5, 'oil', 'oil')).join('') + T(450, 170, 'Burst, thick liquid', 'middle', 15) + T(300, 210, 'needs enough water and enough heat', 'middle', 13, 'ink-soft'), `Released molecules trap water and thicken the liquid.`, 235),
      [`Granules swell as they take in hot water.`, `Some molecules leak out and trap water, so the liquid thickens.`, `Kheer, kadhi, upma, porridge and sambar all rely on it.`, `Real thickening starts around 60–70°C and finishes near simmering.`],
      [`A thin liquid turns thicker and smoother.`, `The mixture holds together instead of separating.`, `It gets glossy or translucent as it cooks through.`],
      [`Too little water: nothing to swell into. Add more liquid.`, `Not enough heat: bring it to a gentle simmer.`, `Stopping too soon: let it simmer a few minutes so the raw starchy taste fades.`],
      `Heat a spoon of besan in a cup of water. Stir it first when warm, then at a simmer. Notice when it thickens.`,
      `Starch thickens only with enough water and heat.`),
    L('grain-3', '7.3', `Rice Structure and Cooking`, `Variety, washing and resting shape rice.`,
      `Rice varieties differ in grain length, starch composition, age and aroma. Washing, soaking and resting change the final texture.`,
      fig(`Unwashed rice grains stuck together by surface starch; washed grains separate`,
        T(150, 28, 'Unwashed', 'middle', 15) + T(450, 28, 'Washed', 'middle', 15) +
        [[110, 85], [150, 80], [190, 90], [125, 120], [170, 125]].map(([x, y]) => E(x, y, 26, 11, 'card')).join('') + [[130, 100], [165, 100], [145, 108], [180, 105], [150, 95]].map(([x, y]) => C(x, y, 3, 'warm', 'warm')).join('') + T(150, 175, 'surface starch glues grains', 'middle', 13, 'ink-soft') +
        [[380, 70], [450, 65], [520, 75], [400, 125], [470, 130], [535, 125]].map(([x, y]) => E(x, y, 26, 11, 'card')).join('') + T(450, 175, 'grains stay separate', 'middle', 13, 'ink-soft') + T(300, 215, 'soak, cook, then rest covered', 'middle', 13, 'ink-soft'), `Rinsing washes away loose surface starch.`),
      [`Washing removes surface starch, so grains stay separate.`, `Soaking helps water enter the grain, which cooks more evenly.`, `Resting after cooking spreads moisture through the pot.`, `Basmati cooks long and fluffy, while short grain like sona masoori or idli rice cooks softer and stickier.`],
      [`Separate, fluffy grains mean less surface starch.`, `Sticky clumps mean more surface starch.`, `A fragrant steam on opening means it rested well.`],
      [`Skipping the rest: let it sit covered about 5–10 minutes.`, `Stirring while cooking: it breaks grains and releases starch, making it sticky.`, `Opening the lid again and again: steam escapes and the top stays hard.`],
      `Cook washed and unwashed rice the same way. Compare how sticky they are.`,
      `Wash, soak and rest to control rice texture.`),
    L('grain-4', '7.4', `Water-to-Grain Ratios`, `No single ratio fits every grain.`,
      `The right amount of water depends on the variety, age, soaking, pan shape, lid fit and method. A ratio is a starting point, not a rule.`,
      fig(`Three pots: too little water leaves hard rice, just enough gives fluffy rice, too much gives mushy rice`,
        pot(25, 135, 'Too little', 'hard centre') + pot(225, 105, 'Just right', 'fluffy, separate') + pot(425, 70, 'Too much', 'mushy'), `Same rice, three water levels.`, 240),
      [`Older rice absorbs more water than new rice.`, `Soaked grain needs less cooking water.`, `A tight lid loses less steam, so you need less water.`, `Wide pans lose more steam than deep ones. Pressure cooker rice needs less water than open-pot rice.`],
      [`Too much water: mushy, soggy grains.`, `Too little: hard centres or a dry top.`, `Just right: tender, separate grains with no extra water left.`],
      [`Using one ratio for every rice: note which rice and pan you used.`, `Guessing by eye: use the same cup every time.`, `Not adjusting: change the water by a small amount next time.`],
      `Cook the same rice with two water amounts. Write down which gives the texture you like.`,
      `Measure, then adjust by observation.`),
    L('grain-5', '7.5', `Wheat and Gluten`, `Gluten gives wheat dough its stretch.`,
      `Wheat proteins form gluten when they are hydrated and mixed. Gluten gives dough elasticity and strength.`,
      fig(`Loose protein dots in flour and water become a stretchy gluten network after kneading`,
        R(30, 40, 230, 130, 'card', 'ink-soft') + [[70, 70], [130, 90], [200, 70], [90, 130], [160, 140], [220, 120]].map(([x, y]) => C(x, y, 7, 'warm', 'warm')).join('') + T(145, 200, 'flour + water', 'middle', 14) +
        Ar(275, 105, 325, 105, 'hot') + T(300, 90, 'knead', 'middle', 14, 'ink-soft') + R(340, 40, 230, 130, 'card', 'ink-soft') +
        P('M360 70 q40 -25 80 0 t100 10', 'warm', 3) + P('M360 100 q50 25 90 0 t90 -10', 'warm', 3) + P('M360 135 q40 -25 80 0 t100 10', 'warm', 3) + P('M390 60 q10 50 30 90', 'hot', 3) + P('M470 60 q-10 50 20 90', 'hot', 3) + T(455, 200, 'gluten network', 'middle', 14), `Kneading links proteins into a stretchy net.`, 235),
      [`Gluten forms when wheat flour proteins meet water and are mixed.`, `More mixing builds more gluten. Dough becomes elastic and strong.`, `Whole wheat atta has bran and germ, which absorb water and cut gluten strands, so it needs more water and gives softer, denser dough.`, `Gluten helps roti stretch, puff and hold steam. Chapati, puri and naan all lean on it.`],
      [`Dough feels springy and pulls back when pressed.`, `It stretches before tearing.`, `Dough that tears quickly or crumbles is under-hydrated.`],
      [`Too little water: dry, hard dough. Add water a spoonful at a time.`, `Under-kneading for rotis: the dough tears. Knead until smooth.`, `Over-kneading for crumbly items like mathri: knead less so they stay short.`],
      `Make two small atta doughs. Knead one for 1 minute and one for 5. Rest both, then compare how they stretch.`,
      `Water plus mixing builds gluten.`),
    L('grain-6', '7.6', `Chapati and Roti Dough`, `Water, rest and kneading make soft roti.`,
      `Water hydrates the flour, rest spreads the moisture evenly, and kneading forms the dough. Chapter 11 covers doughs in depth.`,
      fig(`Fresh kneaded dough springs back when rolled; rested dough rolls out wide and easy`,
        T(150, 28, 'Fresh dough', 'middle', 15) + T(450, 28, 'Rested dough', 'middle', 15) +
        C(150, 105, 45, 'card', 'warm') + Ar(150, 40, 150, 55, 'spice') + Ar(215, 105, 200, 105, 'spice') + Ar(85, 105, 100, 105, 'spice') + T(150, 185, 'springs back, shrinks', 'middle', 13, 'ink-soft') +
        E(450, 105, 90, 28, 'card', 'warm') + T(450, 185, 'relaxes, rolls wide', 'middle', 13, 'ink-soft') + T(300, 215, 'rest covered, about 20–30 minutes', 'middle', 13, 'ink-soft'), `Rest relaxes gluten so dough rolls easily.`),
      [`Add water a little at a time until the dough comes together.`, `Kneading spreads water and builds gluten.`, `Rest lets flour finish absorbing water and lets gluten relax, so rolling is easier.`, `Atta, water and a pinch of oil or salt are enough for phulka, paratha and puri.`],
      [`Dough is soft, smooth and slightly tacky.`, `It stretches when pressed and rolls without shrinking.`, `Roti puffs and stays soft after cooking.`],
      [`No rest: dough springs back. Cover and wait.`, `Too much water: sticky dough. Dust a little flour and knead again.`, `Too little water: hard rotis. Add a few drops and knead.`],
      `Roll one portion of freshly kneaded dough and another that rested about 20 minutes. Compare how easily each rolls and how soft each roti is.`,
      `Rest the dough for soft roti.`),
    L('grain-7', '7.7', `Millets`, `Millets cook differently from rice.`,
      `Millets like ragi, bajra, jowar and foxtail vary in size, starch, fibre and water absorption. They need their own soaking and cooking, not rice's.`,
      fig(`Relative sizes of rice, jowar, bajra and ragi grains`,
        E(90, 90, 36, 14, 'card') + C(240, 90, 20, 'warm', 'warm') + C(390, 90, 13, 'hot', 'hot') + C(520, 90, 6, 'char', 'char') +
        T(90, 150, 'Rice', 'middle', 15) + T(240, 150, 'Jowar', 'middle', 15) + T(390, 150, 'Bajra', 'middle', 15) + T(520, 150, 'Ragi', 'middle', 15) +
        T(300, 195, 'different size, starch and fibre = different soaking and water', 'middle', 13, 'ink-soft'), `Each grain needs its own method.`, 220),
      [`Smaller and fibre-rich millets often take longer to soften.`, `Many absorb more water than rice. Ragi flour forms a thick, firm mass when cooked.`, `Soaking helps grains like foxtail millet and jowar cook more evenly.`, `Ragi mudde, bajra roti, jowar khichdi and millet upma all need slightly different handling.`],
      [`Undercooked millet stays hard or gritty.`, `Properly cooked millet turns tender with a nutty smell.`, `Millet flour dough feels less stretchy than wheat.`],
      [`Copying rice ratios: test and adjust for each millet.`, `Skipping soaking: some millets need it.`, `Rushing the cook: give fibre-rich grains extra time.`],
      `Cook foxtail millet and rice with the same water ratio. Compare texture and note what the millet needs.`,
      `Learn each millet. Do not copy rice.`),
    L('grain-8', '7.8', `Thickening with Starch`, `Disperse first, then heat while stirring.`,
      `Cornstarch, rice flour and wheat flour thicken differently. Mix them into cool liquid first, then heat.`,
      fig(`Dry starch dropped into hot liquid forms lumps; a cool slurry added while stirring stays smooth`,
        T(150, 28, 'Dry starch into hot liquid', 'middle', 15) + T(450, 28, 'Cool slurry, then stir', 'middle', 15) +
        R(80, 50, 140, 115, 'hot', 'hot', 0.25) + E(120, 95, 17, 12, 'card', 'ink') + E(165, 120, 20, 14, 'card', 'ink') + E(130, 140, 14, 10, 'card', 'ink') + T(150, 190, 'lumps', 'middle', 14, 'spice') +
        R(340, 80, 80, 80, 'cool', 'cool', 0.35) + T(380, 70, 'starch + cool water', 'middle', 12, 'ink-soft') + Ar(430, 120, 475, 120, 'hot') + R(485, 50, 100, 115, 'hot', 'hot', 0.3) + T(535, 190, 'smooth', 'middle', 14, 'veg'), `Spread the granules before they swell.`, 215),
      [`Granules clump if dry starch hits hot liquid. The outside swells and seals the inside.`, `A slurry in cool liquid separates granules so each can swell on its own.`, `Cornstarch gives a clear, glossy body. Rice flour gives a soft body. Wheat flour needs cooking to lose the raw taste.`, `Prolonged heat or hard stirring can thin some starches.`],
      [`Sauce or gravy turns smooth and glossy.`, `A thin gravy gains body once simmering.`, `No lumps or raw flour smell.`],
      [`Adding dry starch to hot liquid: mix with cool water first.`, `Not stirring: lumps form. Stir while heating.`, `Boiling hard for long: starch thins. Stop once thickened.`],
      `Thicken gravy with a cornstarch slurry in one pan and a rice flour slurry in another. Compare gloss and body.`,
      `Cool slurry first, stir while heating.`),
    L('grain-9', '7.9', `Cooling and Retrogradation`, `Cooled starch turns firmer.`,
      `As cooked starch cools, its molecules re-associate and the food firms up. This is retrogradation.`,
      fig(`Hot loose starch chains, cooled aligned chains, reheated loose chains with water`,
        T(100, 28, 'Hot: soft', 'middle', 15) + T(300, 28, 'Cooled: firm', 'middle', 15) + T(500, 28, 'Reheated: soft', 'middle', 15) +
        wave(60, 70, 80) + wave(60, 100, 80) + wave(60, 130, 80) + straight(260, 70, 80) + straight(260, 85, 80) + straight(260, 100, 80) + straight(260, 115, 80) + straight(260, 130, 80) +
        wave(460, 70, 80) + wave(460, 100, 80) + wave(460, 130, 80) + C(480, 160, 4, 'cool', 'cool') + C(510, 160, 4, 'cool', 'cool') + C(540, 160, 4, 'cool', 'cool') +
        T(150, 190, 'chains line up as they cool', 'middle', 13, 'ink-soft') + T(450, 190, 'water + heat loosen them', 'middle', 13, 'ink-soft'), `Cooling lines up chains. A little water and heat loosen them.`, 215),
      [`Cooling lets starch molecules line up again.`, `That makes cold rice, idli, roti and bread firmer and drier.`, `Reheating with a little moisture loosens them and softens the food.`, `Day-old rice firms up, which is why it fries well for fried rice.`],
      [`Cold rice feels hard and dry.`, `Old roti gets stiff.`, `Reheated rice turns soft again with a splash of water.`],
      [`Reheating dry: add a sprinkle of water and cover, then heat.`, `Leaving rice out for hours: cooked rice can grow harmful bacteria. Cool it promptly and refrigerate within about an hour or two.`, `Reheating many times: reheat once and make sure it is steaming hot.`],
      `Reheat leftover rice in two bowls, one with a sprinkle of water and covered, one dry. Compare softness.`,
      `Cool rice quickly, store it safely, reheat with moisture.`),
    L('grain-10', '7.10', `Chapter Recap & Practice`, `Review the ideas and try one test.`,
      `Texture depends on starch type, water, heat, time and handling. Learn each grain.`,
      fig(`Two pots of the same grain with less water and more water, giving firm separate and soft sticky results`,
        pot(80, 135, 'Less water', 'firm, separate') + pot(370, 85, 'More water', 'soft, sticky'), `Same grain, different water, different texture.`, 240),
      [`Starch swells with water and heat, and thickens liquids.`, `Wheat gluten forms with water and kneading, and rest relaxes it.`, `Millets are not rice and need their own water and time.`, `Cooled starch firms up. Reheat with moisture.`, `Thickeners work best as a cool slurry added while stirring.`, `Rice, atta, ragi and besan each behave differently, so note what works for each in your own kitchen.`],
      [`Texture matches the dish: fluffy pulao, soft khichdi, firm idli.`, `Grains are cooked through, with no hard centre.`, `Gravies are smooth, not lumpy.`],
      [`One ratio for all grains: learn each.`, `Skipping rest steps: rest rice and dough.`, `Unsafe storage: cool and refrigerate cooked rice promptly.`],
      `Cook the same grain with two water amounts. Compare texture and note your best ratio.`,
      `Know each grain, then adjust.`)
  ],
};
