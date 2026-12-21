const k = c => c === 'none' ? 'none' : `var(--${c})`;
const T = (x, y, s, a = 'middle', sz = 14, f = 'ink') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" fill="${k(f)}">${s}</text>`;
const R = (x, y, w, h, fill, stroke = 'ink-faint', o = 1, rx = 6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${k(fill)}" stroke="${k(stroke)}" stroke-width="2" opacity="${o}"/>`;
const C = (x, y, r, fill, stroke = 'ink-faint', o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k(fill)}" stroke="${k(stroke)}" stroke-width="2" opacity="${o}"/>`;
const P = (d, stroke = 'ink-soft', w = 2, fill = 'none') => `<path d="${d}" fill="${k(fill)}" stroke="${k(stroke)}" stroke-width="${w}" stroke-linecap="round"/>`;
const Ar = (x1, y1, x2, y2, col = 'ink-soft') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${(x2 + Math.cos(a + o) * d).toFixed(1)},${(y2 + Math.sin(a + o) * d).toFixed(1)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k(col)}" stroke-width="3"/><polygon points="${x2},${y2} ${p(11, 2.7)} ${p(11, -2.7)}" fill="${k(col)}"/>`;
};
const steam = (x, y) => P(`M${x} ${y} q8 -10 0 -20 q-8 -10 0 -20`, 'cool', 3);
const fig = (aria, inner, cap, h = 230) => `<figure class="fig"><svg viewBox="0 0 600 ${h}" role="img" aria-label="${aria}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const HOW = {"brown-1":[["Dry the surface first: browning cannot start until surface water is gone (water holds it at 100°C).","Get the surface to 140–180°C: hot pan, hot oil or a hot oven (200–230°C).","Give contact and space: one layer, pieces not touching.","Leave it alone long enough to colour, then turn.","Stop at golden-brown; past about 190°C it turns bitter."],[["Paneer","pat dry, medium-high pan, 1–2 min per side, no stirring"],["Aloo","par-boil, dry, then shallow-fry in one layer"],["Onions","medium heat, stir often, 15–25 min to deep brown"],["Roti / paratha","hot tawa (about 200°C), brown spots in under a minute"]]],"brown-2":[["Remove surface moisture: pat dry, salt just before cooking, not long before.","Heat to 140–165°C: oil shimmering, food sizzles immediately.","Add a little protein or sugar where needed: milk wash, a pinch of sugar, besan.","A pinch of baking soda (alkaline) speeds Maillard on onions and pakora.","Cook until colour is deep golden, not dark."],[["Paneer tikka","dry marinade (hung curd), 220–240°C oven or very hot tawa"],["Pakora","batter not too wet, oil 170–180°C"],["Tawa paratha","ghee on hot tawa, press to brown evenly"],["Toast/pav","butter on medium tawa, press gently"]]],"brown-3":[["Use medium-low heat: sugar caramelises from about 160°C and burns above 180–190°C.","Keep sugar moving or swirl the pan; do not stir hard dry sugar.","Watch colour: light amber, then deep amber; stop before reddish-brown.","Add liquid off heat to stop cooking (it will spit).","For onions, low-medium heat and time do the caramelising."],[["Caramel for custard / pudding","dry sugar on medium-low until amber, pour at once"],["Gajar halwa","milk reduces, sugar added late, slow cook to deep colour"],["Gur (jaggery) in chutney","add late, simmer until glossy, not burnt"],["Sweet onion","30–40 min on low with a pinch of salt"]]],"brown-4":[["Dry food well: pat with a cloth, air-dry 10–15 min, or salt and drain.","Heat pan before adding food so water evaporates fast.","Do not crowd: crowded food releases water that cannot escape, so it steams at 100°C.","Leave the lid off while browning; lids trap steam.","If liquid collects, turn up heat to boil it off, then let browning start."],[["Mushroom","no salt at start; let water cook out first, then they brown"],["Bhindi","wash early, dry fully, salt at the end"],["Cabbage / beans sabzi","high heat, wide pan, open, small batch"],["Paneer from fridge","pat dry, rest 10 min to lose surface chill and moisture"]]],"brown-5":[["Use a heavy pan (cast iron, thick steel); it holds heat when food goes in.","Preheat 2–3 min on medium; a drop of water should skitter and vanish.","Add a thin film of oil so all of the food touches the hot surface.","Press flat pieces down for full contact.","Adjust flame by sound: steady sizzle is right, silence = too cold, crackling smoke = too hot."],[["Tawa","hot enough for roti: flour sprinkled browns in 5–10 s"],["Kadhai","for frying, oil 170–180°C; for bhunao, medium"],["Non-stick","medium only; it browns less and is harmed by high heat"],["Oven tray","preheat tray with the oven for crisp bottoms"]]],"brown-6":[["Slice evenly (3–4 mm) so all pieces brown together.","Start on medium-high for 3–4 min to drive off water (onion is about 90% water).","Lower to medium once they wilt; stir every 1–2 min.","A pinch of salt helps release water; a pinch of sugar or baking soda speeds colour.","If edges darken too fast, add 1–2 spoons of water to even out, then continue.","Stop one shade lighter than you want; they keep browning in the hot oil."],[["Soft onion (light gravy, kadhi)","5–7 min, translucent, no colour"],["Golden onion (most curries)","10–15 min, golden"],["Brown onion (biryani, korma, birista)","20–25 min, deep brown; for birista fry in 160–170°C oil, spread on paper to crisp"],["Onion paste","fry 8–10 min until raw smell goes and oil separates"]]],"brown-7":[["Bloom whole spices in oil at 160–180°C for 10–40 s.","Lower flame for fragile spices (methi, hing).","Ginger-garlic: start at medium, stir 1–2 min until raw smell goes, before it browns.","Add a splash of water to protect powders; water caps heat at 100°C.","See Chapter 5B for exact spice temperatures."],[["Garlic tadka","sliced garlic in warm (not smoking) ghee, golden in 30–60 s, then pour"],["Ginger-garlic paste","medium heat 1–2 min, splash of water if sticking"],["Whole garam","150–170°C, 30–60 s until cloves swell"],["Cumin","160–175°C, 15–30 s, one shade darker"]]],"brown-8":[["Cut into even, medium pieces.","Dry and coat lightly in oil (1 tbsp per 500 g).","Spread in one layer, not touching, on a preheated tray.","Roast at 200–230°C; turn once halfway.","Season with salt before; add masala powders halfway, so they do not burn.","Finish with amchur, lemon or chaat masala."],[["Aloo / sweet potato","220°C, 30–35 min"],["Cauliflower (gobhi)","220°C, 20–25 min, edges deep brown"],["Baingan for bharta","direct flame until skin chars and inside collapses"],["Capsicum, onion, paneer for tikka","230–240°C or grill, 10–15 min"]]],"brown-9":[["Dry the surface.","Heat to the browning zone: 140–180°C.","Give space and contact; no lid.","Wait, then turn.","Stop before dark; residual heat continues."],[["Moisture","dry, don't crowd, no lid"],["Temperature","sizzle, not smoke"],["Time","colour needs minutes, not seconds"],["Order","brown first, then add wet masala or liquid"]]]};
const how = (slug) => HOW[slug] ? `<h2>How to achieve it</h2><ol class="how">${HOW[slug][0].map(x => `<li>${x}</li>`).join('')}</ol><ul class="how-ex">${HOW[slug][1].map(([k, v]) => `<li><strong>${k}</strong> — ${v}</li>`).join('')}</ul>` : '';
const L = (slug, num, title, sub, key, figure, what, spot, avoid, tryit, rem) => ({ slug, num, title, sub,
  body: `<p class="key">${key}</p>${figure}<h2>What's happening</h2><ul>${what.map(x => `<li>${x}</li>`).join('')}</ul>${how(slug)}<h2>How to spot it</h2><ul>${spot.map(x => `<li>${x}</li>`).join('')}</ul><h2>Avoid</h2><ul>${avoid.map(x => `<li>${x}</li>`).join('')}</ul><div class="try"><strong>Try it</strong><p>${tryit}</p></div><p class="remember">${rem}</p>` });

const strip = (xs, fills, labels, subs) => xs.map((x, i) => C(x, 85, 45, fills[i][0], fills[i][1] || 'ink-faint', fills[i][2] || 1) + T(x, 165, labels[i], 'middle', 15) + T(x, 187, subs[i], 'middle', 13, 'ink-soft')).join('');
const arrowRow = (txt) => Ar(60, 208, 540, 208, 'hot') + T(300, 226, txt, 'middle', 13, 'ink-soft');
const panLabel = (x, t) => T(x, 28, t, 'middle', 15);

export default {
  id: 'ch6', n: '6', name: 'Browning', emoji: '🟤', blurb: 'Maillard & caramelisation',
  label: 'Chapter 6 · Browning', accent: 'heat',
  cover: 'brown-1',
  pages: [
    L('brown-1', '6.1', `Understanding Browning`, `Browning builds colour, aroma and flavour on a food's surface.`,
      `Browning is a group of heat-driven changes that darken a food's surface and create new roasted, nutty and savoury flavours. The two main ones are the Maillard reaction and caramelisation.`,
      fig(`Onion slices going from raw to golden to brown to burnt`,
        strip([90, 230, 370, 510], [['card'], ['warm', 'warm'], ['hot', 'hot'], ['char', 'char']], ['Raw', 'Golden', 'Brown', 'Burnt'], ['pale, watery', 'sweet, mild', 'rich, roasted', 'bitter']) + arrowRow('more heat and time'),
        `Colour deepens with heat and time. Stop before burnt.`, 240),
      [`Maillard: amino compounds (from proteins) react with reducing sugars to make brown pigments and many new aromas.`, `Caramelisation: sugars break down with heat into sweet, nutty notes.`, `Both need a hot, fairly dry surface, so browning happens on the outside first.`, `You taste it in fried onions in sabzi, toasted papad, roasted jeera and the dark crust on a tawa roti.`],
      [`Colour moves from pale to golden to brown.`, `A toasty, roasted smell appears in the kitchen.`, `Food gets a slightly crisp, savoury edge.`],
      [`Overcrowding the pan: food steams instead of browning. Cook in smaller batches.`, `Wet surfaces: pat vegetables and paneer dry first.`, `Heat too high: the outside burns before the inside cooks. Lower the flame.`],
      `Slice onions evenly and split them between two pans. Stir one often. Let the other sit between stirs. Compare colour, aroma, sweetness and texture.`,
      `Browning needs heat, a dry surface and patience.`),
    L('brown-2', '6.2', `The Maillard Reaction`, `Amino compounds and sugars make toasty flavour.`,
      `The Maillard reaction happens when amino compounds meet reducing sugars under heat. It makes brown pigments and hundreds of aroma compounds. It is not the same as caramelisation.`,
      fig(`Amino compound plus sugar plus heat gives brown pigments and aroma`,
        C(80, 95, 42, 'veg') + T(80, 100, 'Amino', 'middle', 13) + T(150, 102, '+', 'middle', 26) + C(220, 95, 42, 'warm') + T(220, 100, 'Sugar', 'middle', 13) +
        Ar(275, 95, 345, 95, 'hot') + T(310, 78, 'heat', 'middle', 14, 'hot') + C(410, 95, 48, 'hot') + T(410, 100, 'Pigments', 'middle', 13) +
        P('M490 70 q8 -10 0 -20 q-8 -10 0 -20', 'hot', 3) + P('M520 70 q8 -10 0 -20 q-8 -10 0 -20', 'hot', 3) + T(505, 120, 'aroma', 'middle', 13, 'ink-soft') +
        T(300, 195, 'Works best on a dry surface, above boiling water temperature', 'middle', 14, 'ink-soft'), `Two ingredients plus heat give colour and aroma.`),
      [`Amino compounds come from the proteins in dal, paneer, wheat and vegetables.`, `Reducing sugars are simple sugars such as glucose and fructose.`, `Temperature, moisture, pH and food composition all change how fast it goes and what flavours form.`, `Toasted bread, roasted besan, dal tadka and browned paneer all use this reaction.`],
      [`Food darkens as it dries.`, `A savoury, toasty smell rises.`, `The surface turns from pale to golden to brown.`],
      [`Wet food: it cannot brown while surface water remains. Dry it first.`, `Too low heat: food dries out or stews without colour. Raise the heat a little.`, `Assuming brown means sugar burning: most savoury browning is Maillard, not caramel.`],
      `Roast two batches of potato cubes. Dry one well with a cloth and leave the other wet. Compare how fast each browns.`,
      `Dry surface plus heat gives Maillard browning.`),
    L('brown-3', '6.3', `Caramelisation`, `Heated sugar turns sweet, nutty, then bitter.`,
      `Caramelisation is the heat breakdown of sugars. Sweet, nutty, buttery notes appear first, and bitterness follows if you go too far. It needs only sugar, not protein.`,
      fig(`Sugar going from crystals to melted to amber to too dark`,
        C(90, 85, 45, 'card') + C(70, 75, 3, 'ink-soft') + C(95, 95, 3, 'ink-soft') + C(110, 70, 3, 'ink-soft') + C(80, 100, 3, 'ink-soft') +
        C(230, 85, 45, 'card', 'warm') + C(370, 85, 45, 'warm', 'hot') + C(510, 85, 45, 'char', 'char') +
        T(90, 165, 'Crystals', 'middle', 15) + T(230, 165, 'Melted', 'middle', 15) + T(370, 165, 'Amber', 'middle', 15) + T(510, 165, 'Too dark', 'middle', 15) +
        T(90, 187, 'just sweet', 'middle', 13, 'ink-soft') + T(230, 187, 'clear syrup', 'middle', 13, 'ink-soft') + T(370, 187, 'nutty, sweet', 'middle', 13, 'ink-soft') + T(510, 187, 'bitter', 'middle', 13, 'ink-soft') + arrowRow('more heat'),
        `Sugar changes fast. Watch the colour.`, 240),
      [`Sugar melts, turns amber, then darkens as it breaks down.`, `Different sugars (sucrose, fructose, glucose) caramelise at different temperatures.`, `Not every brown food is caramelised. A browned roti crust is mostly Maillard.`, `You use it in the sugar for sweet bhuna onions, kheer toppings and the first stage of sugar syrup for gulab jamun.`],
      [`A nutty, caramel smell.`, `Colour moves from clear to amber to deep brown.`, `Bitter taste and sharp smoke mean it has gone too far.`],
      [`Walking away: sugar darkens within seconds. Stay at the pan.`, `High heat: it burns before it melts evenly. Use low to medium heat.`, `Touching hot sugar: it sticks and burns skin badly. Never touch it.`],
      `Heat one spoon of sugar in a dry pan on low heat. Watch the colour and smell change. Do not touch the hot sugar. Let it cool fully before cleaning.`,
      `Caramel is sugar plus heat. Stop at amber.`),
    L('brown-4', '6.4', `Moisture and Browning`, `Surface water keeps food too cool to brown.`,
      `Water evaporating from a surface uses up heat and keeps the surface near 100°C. Browning needs hotter than that, so the surface must dry first.`,
      fig(`Pan cross-section: wet surface makes steam and stays cool; dry surface browns`,
        panLabel(150, 'Wet surface') + panLabel(450, 'Dry surface') +
        R(40, 168, 220, 10, 'ink-soft') + R(80, 105, 140, 55, 'card') + R(80, 156, 140, 8, 'cool') + steam(105, 100) + steam(150, 100) + steam(195, 100) + T(150, 205, 'stays near 100°C, pale', 'middle', 14, 'cool') +
        R(340, 168, 220, 10, 'ink-soft') + R(380, 105, 140, 55, 'card') + R(380, 156, 140, 8, 'hot') + T(450, 205, 'gets hotter, browns', 'middle', 14, 'hot'),
        `Water leaves the surface before colour arrives.`, 235),
      [`Boiling water holds the surface near 100°C, which is too cool to brown quickly.`, `Once the water is gone, the surface heats up fast and colour starts.`, `Washed vegetables, paneer straight from brine and watery sabzi carry extra water.`, `That is why a sizzling dry tadka browns and a stewing pan of mushrooms stays pale.`],
      [`Steam rises and food looks pale or grey.`, `The sizzle turns sharper and drier once the water is gone.`, `Food starts to stick and then release when it browns.`],
      [`Wet food straight into the pan: pat it dry with a clean cloth.`, `Crowded pan: steam gets trapped. Use a wider pan or cook in batches.`, `Too much liquid: cook uncovered or reduce it before expecting colour.`],
      `Fry paneer cubes taken straight from water, then fry pat-dried ones. Compare colour and cooking time.`,
      `Dry first, then it browns.`),
    L('brown-5', '6.5', `Pan Contact and Temperature`, `Steady contact with a hot pan gives even colour.`,
      `Browning happens where food touches a hot surface. Good contact and the right heat give even, deep colour without burning.`,
      fig(`Left: flat food touching hot pan browns evenly. Right: heat too high burns outside while inside stays raw`,
        panLabel(150, 'Good contact') + panLabel(450, 'Heat too high') +
        R(40, 168, 220, 10, 'ink-soft') + R(80, 105, 140, 55, 'card') + R(80, 154, 140, 10, 'hot') + Ar(100, 215, 100, 190, 'hot') + Ar(200, 215, 200, 190, 'hot') + T(150, 98, 'even golden face', 'middle', 13, 'ink-soft') +
        R(340, 168, 220, 10, 'ink-soft') + R(380, 105, 140, 55, 'card') + R(380, 148, 140, 16, 'char') + T(450, 130, 'raw inside', 'middle', 13, 'ink-soft') + Ar(380, 215, 380, 190, 'spice') + Ar(450, 215, 450, 190, 'spice') + Ar(520, 215, 520, 190, 'spice'),
        `Match the heat to the thickness of the food.`, 235),
      [`Preheat the pan so food sizzles on contact.`, `Use a pan big enough that pieces do not touch each other.`, `Turn pieces to expose fresh surfaces to the pan.`, `Very high heat burns the outside before the centre cooks, as with thick paneer, aloo tikki or kofta.`],
      [`A steady sizzle, not a violent spatter or a weak hiss.`, `An even golden face when you lift a piece.`, `Food releases easily from the pan when ready.`],
      [`Moving food constantly: let it sit so it can colour.`, `Cold pan: food sticks and stews. Preheat first.`, `Flame too high: turn it down so the centre can cook.`],
      `Cook the same paneer slices in a crowded small pan and in a larger pan with space. Compare colour and crispness.`,
      `Hot pan, space, patience.`),
    L('brown-6', '6.6', `Browning Onions`, `Onions soften and dry out before they colour.`,
      `Onions are mostly water. They must lose it first, then their sugars and amino compounds can brown.`,
      fig(`Five onion stages from raw to translucent to golden to deep brown to burnt`,
        [['Raw', 'card', 'ink-faint', 1], ['Translucent', 'warm', 'warm', 0.35], ['Golden', 'warm', 'warm', 1], ['Deep brown', 'hot', 'hot', 1], ['Burnt', 'char', 'char', 1]].map(([t, f, s, o], i) => R(25 + i * 115, 40, 100, 80, f, s, o, 12) + T(75 + i * 115, 145, t, 'middle', 14)).join('') +
        Ar(60, 190, 540, 190, 'hot') + T(300, 215, 'time and heat', 'middle', 13, 'ink-soft'), `Stop at the stage your dish needs.`),
      [`Slice evenly so all pieces cook at the same speed.`, `Early cooking drives off water. Onions soften and turn translucent first.`, `Then sugars and amino compounds brown. Colour and sweetness deepen.`, `Control heat and time to pick the stage: translucent for dal tadka, golden for kadhi, deep brown for rich gravies.`],
      [`Translucent: soft, no colour, mild taste.`, `Golden: sweet, light roast. Deep brown: rich, jammy.`, `Dark, crisp edges mean it is going too far.`],
      [`High heat from the start: edges burn before the middle softens. Use medium heat.`, `Uneven slices: thin pieces burn while thick ones stay raw. Cut evenly.`, `Burnt bits: they taste bitter, so pick them out or start over.`],
      `Cook sliced onion in oil and take a small spoon out at translucent, golden and deep brown. Taste each and note the change.`,
      `Soften first, then colour slowly.`),
    L('brown-7', '6.7', `Browning Spices and Aromatics`, `Spices toast fast and burn faster.`,
      `Toasting or tempering deepens spice aroma. Small pieces and powders burn very quickly. See Chapter 5 for spices in depth.`,
      fig(`Bar showing spices that burn slowly to fast: whole spices, then garlic and chilli, then powders`,
        R(40, 70, 170, 34, 'veg', 'veg', 0.6) + R(215, 70, 170, 34, 'warm', 'warm', 0.7) + R(390, 70, 170, 34, 'char', 'char', 0.8) +
        T(125, 60, 'Whole spices', 'middle', 14) + T(300, 60, 'Garlic, chilli', 'middle', 14) + T(475, 60, 'Powders', 'middle', 14) +
        T(125, 130, 'jeera, mustard', 'middle', 13, 'ink-soft') + T(300, 130, 'burn in seconds', 'middle', 13, 'ink-soft') + T(475, 130, 'haldi, chilli, dhania', 'middle', 13, 'ink-soft') +
        Ar(60, 175, 540, 175, 'hot') + T(60, 205, 'burns slowly', 'start', 13, 'ink-soft') + T(540, 205, 'burns very fast', 'end', 13, 'ink-soft'), `Add the fast-burning items last and keep a splash of water ready.`, 225),
      [`Whole spices like jeera and mustard release aroma in hot oil.`, `Garlic, curry leaves and chillies darken within seconds.`, `Powders such as haldi, chilli and coriander scorch fast because they are tiny and dry.`, `A splash of water or chopped tomato cools the pan and stops scorching.`],
      [`A fragrant, nutty smell, not a sharp acrid one.`, `Mustard seeds pop and jeera turns a few shades darker.`, `The oil colours with the spice but does not smoke.`],
      [`Powders in dry, very hot oil: lower the heat before adding them.`, `Burnt garlic: it turns bitter. Start the tadka again.`, `Walking away: stay at the pan for tadka. It takes under a minute.`],
      `Make two tadkas. Add chilli powder to very hot oil in one, and on low heat with a splash of water in the other. Compare smell and colour.`,
      `Small things burn fast. Watch the pan.`),
    L('brown-8', '6.8', `Roasting and Browning Vegetables`, `Dry, spaced and hot gives roasted colour.`,
      `Oven or tawa roasting browns vegetables only when the surfaces are dry, the pieces have space, and the heat is high enough.`,
      fig(`Tray top view: crowded pieces steam; spaced pieces brown`,
        panLabel(150, 'Crowded: steams') + panLabel(450, 'Spaced: browns') + R(30, 45, 240, 150, 'card', 'ink-soft') + R(330, 45, 240, 150, 'card', 'ink-soft') +
        [[80, 90], [115, 90], [150, 90], [185, 90], [220, 90], [95, 125], [130, 125], [165, 125], [200, 125], [235, 125], [80, 160], [115, 160], [150, 160], [185, 160], [220, 160]].map(([x, y]) => C(x, y, 20, 'card', 'ink-faint')).join('') +
        steam(250, 75).replace(/class/, '') +
        [[375, 80], [450, 80], [525, 80], [410, 150], [490, 150]].map(([x, y]) => C(x, y, 22, 'warm', 'hot')).join(''), `Space lets steam escape so edges brown.`, 215),
      [`Dry surfaces allow browning. Wash vegetables early and dry them fully.`, `Spacing lets steam escape. Crowded pieces trap it and soften.`, `High enough heat lets surface sugars and proteins brown.`, `Tossing turns the surfaces evenly for aloo, gobi, brinjal and carrot.`],
      [`Edges turn golden and slightly crisp.`, `A sweet, roasted smell.`, `Pieces look dry on top and are tender inside.`],
      [`Wet vegetables after washing: dry them fully, then add oil.`, `Crowded tray: use two trays or roast in batches.`, `Uneven pieces: cut to the same size so they finish together.`],
      `Roast cut cauliflower on one tray, half spaced out and half crowded together. Compare edge colour and crispness.`,
      `Dry, space, high heat.`),
    L('brown-9', '6.9', `Chapter Recap & Practice`, `Review the main ideas and try one test.`,
      `Manage moisture, surface contact, heat, time and quantity. Aim for the colour the dish needs, not the darkest.`,
      fig(`Pan cross-section with moisture, contact, heat, time and quantity labelled`,
        T(20, 40, 'Moisture: let steam out', 'start', 14) + T(20, 78, 'Contact: hot, flat pan', 'start', 14) + T(20, 116, 'Heat: not too high', 'start', 14) + T(20, 154, 'Time: wait for colour', 'start', 14) + T(20, 192, 'Quantity: one layer only', 'start', 14) +
        R(310, 150, 260, 10, 'ink-soft') + R(335, 105, 90, 45, 'card') + R(335, 142, 90, 8, 'hot') + R(455, 105, 90, 45, 'card') + R(455, 142, 90, 8, 'hot') + steam(380, 95) + steam(500, 95) + Ar(370, 205, 370, 170, 'hot') + Ar(500, 205, 500, 170, 'hot'), `Five levers decide how food browns.`, 225),
      [`Maillard needs amino compounds, sugars, heat and a dry surface.`, `Caramelisation needs sugar and heat.`, `Dry surface, space and a hot pan help most.`, `Onions and spices need slow, watched heat. Match the colour to the dish. Pale suits a dal tadka base, deep brown suits rich gravies and kofta.`, `Always judge by smell and look together, not colour alone.`],
      [`Colour suits the dish, from golden to deep brown.`, `Aroma is roasted and pleasant, not acrid.`, `Surface is dry, not wet and grey.`],
      [`Overcrowding: use batches or a wider pan.`, `Chasing the darkest colour: stop when the dish is right.`, `Skipping the drying step: pat dry first.`],
      `Roast potatoes or cauliflower twice: once dried and spaced, once wet and crowded on the tray. Compare colour, crispness and aroma.`,
      `Match colour to the dish, not the darkest shade.`)
  ],
};
