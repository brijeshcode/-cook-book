// Shared hand-drawn-style cut illustrations for Chapter 4B (EN + HI). Art is drawn around (0,0), roughly +-48 x +-44.
const R = seed => { let s = seed; return () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296; };
const n1 = v => +v.toFixed(1);
const pg = (pts, fill, op) => `<polygon points="${pts}" fill="${fill}"${op ? ` fill-opacity="${op}"` : ''}/>`;
const s2 = a => a.map(p => p.map(n1).join(',')).join(' ');
const cube = (x, y, s, c) => {
  const T = [[x, y], [x + s, y + s / 2], [x, y + s], [x - s, y + s / 2]], Lf = [[x - s, y + s / 2], [x, y + s], [x, y + 2 * s], [x - s, y + 1.5 * s]], Rt = [[x, y + s], [x + s, y + s / 2], [x + s, y + 1.5 * s], [x, y + 2 * s]];
  return pg(s2(Lf), c) + pg(s2(Rt), c) + pg(s2(Rt), '#000', .2) + pg(s2(T), c) + pg(s2(T), '#fff', .4);
};
const cubes = (c, s, pts) => pts.map(([x, y]) => cube(x, y, s, c)).join('');
const poly = (cx, cy, r, rnd, c, n = 6) => pg(s2(Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 + rnd() * .5, rr = r * (.65 + .35 * rnd()); return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; })), c);
const pieces = (c, r, n, seed, w = 36, h = 30) => { const q = R(seed); return Array.from({ length: n }, () => poly((q() - .5) * 2 * w, (q() - .3) * 2 * h * .8, r * (.8 + .4 * q()), q, c)).join(''); };
const bits = (c, n, seed, size = 3.6, w = 34, h = 26) => { const q = R(seed); return Array.from({ length: n }, () => { const x = (q() - .5) * 2 * w, y = 8 + (q() - .5) * 2 * h * (1 - Math.abs(x) / (w * 1.5)), a = q() * 180; return `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(size * (.7 + q() * .6))}" height="${n1(size * (.6 + q() * .5))}" fill="${c}" transform="rotate(${n1(a)} ${n1(x)} ${n1(y)})" stroke-width=".7"/>`; }).join(''); };
const strand = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="${w + 1.8}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const curls = (c, n, seed, long = false) => { const q = R(seed); return Array.from({ length: n }, (_, i) => { const x = (q() - .5) * (long ? 40 : 56), y = (long ? -34 + i * (68 / n) : 6 + (q() - .5) * 36 * (1 - Math.abs(x) / 50)); return strand(long ? `M${n1(x - 18)},${n1(y)} q9,-8 18,0 t18,0 t18,0` : `M${n1(x)},${n1(y)} q3,-6 6,0 t6,0`, c, long ? 3.2 : 2.4); }).join(''); };
const sticks = (c, n, w, h, gap, rot = 2) => Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * gap; return `<rect x="${n1(x - w / 2)}" y="${-h / 2}" width="${w}" height="${h}" rx="${w / 3}" fill="${c}" transform="rotate(${n1((i - (n - 1) / 2) * rot)} ${n1(x)} ${h / 2})"/>`; }).join('');
const half = (x, y, r, c, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${-r},0 A${r},${r} 0 0 1 ${r},0 Z" fill="${c}"/><path d="M${-r * .72},0 A${r * .72},${r * .72} 0 0 1 ${r * .72},0 M${-r * .42},0 A${r * .42},${r * .42} 0 0 1 ${r * .42},0" fill="none" stroke-width="1"/></g>`;
const ring = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * .8}" fill="none" stroke-width=".9"/><circle cx="${x}" cy="${y}" r="${r * .58}" fill="var(--paper)"/>`;
const wedge = (c, rot, x = 0, y = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-28,-6 Q0,-13 28,-6 Q24,28 0,32 Q-24,28 -28,-6Z" fill="${c}"/><path d="M-19,-2 Q0,-7 19,-2 Q15,19 0,22 Q-15,19 -19,-2Z" fill="#fff" fill-opacity=".28" stroke-width="1"/><circle cx="-7" cy="8" r="1.6"/><circle cx="7" cy="8" r="1.6"/><circle cx="0" cy="14" r="1.6"/></g>`;
const oval = (x, y, c, rot = -35) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="22" ry="11" fill="${c}"/><ellipse rx="15" ry="6.5" fill="#fff" fill-opacity=".3" stroke-width=".9"/></g>`;
const bowl = c => `<path d="M-34,-4 Q-30,34 0,34 Q30,34 34,-4Z" fill="var(--paper)"/><ellipse cx="0" cy="-4" rx="34" ry="9" fill="var(--paper)"/><ellipse cx="0" cy="-3" rx="29" ry="6.5" fill="${c}"/><path d="M-14,-4 q7,-3 14,0 t14,0" fill="none" stroke-width="1" stroke-opacity=".7"/>`;
const leaf = (x, y, rot, c, l = 22, w = 9) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0,0 Q${w},${-l / 2} 0,${-l} Q${-w},${-l / 2} 0,0Z" fill="${c}"/><path d="M0,0 L0,${-l * .85}" fill="none" stroke-width=".9"/></g>`;
const pod = (c, rot = 0, x = 0, y = 0, len = 74) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${-len / 2},0 Q${-len / 4},-9 ${len / 2 - 8},-5 Q${len / 2 + 4},0 ${len / 2},4 Q${-len / 4},9 ${-len / 2},0Z" fill="${c}"/></g>`;
const slitLine = (len, rot, x, y, fillc, bg = 'var(--paper)') => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${-len / 2 + 6},0 L${len / 2 - 10},0" fill="none" stroke-width="3.4" stroke="${bg}"/><path d="M${-len / 2 + 6},0 L${len / 2 - 10},0" fill="none" stroke-width="1.2"/>${[-18, -6, 6, 18].map(d => `<circle cx="${d}" cy="0" r="1.8" fill="${fillc}" stroke-width=".6"/>`).join('')}</g>`;
const round = (c, rim, seeds) => (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${rim}"/><circle cx="${x}" cy="${y}" r="${r * .78}" fill="${c}" stroke-width="1"/>` + (seeds ? Array.from({ length: 5 }, (_, i) => `<circle cx="${n1(x + r * .42 * Math.cos(i * 1.2566 - 1.57))}" cy="${n1(y + r * .42 * Math.sin(i * 1.2566 - 1.57))}" r="${n1(r * .1)}" fill="${seeds}" stroke-width=".6"/>`).join('') : '');
const potato = (x, y, c = '#C9A66B') => `<ellipse cx="${x}" cy="${y}" rx="32" ry="22" fill="${c}" transform="rotate(-8 ${x} ${y})"/><circle cx="${x - 12}" cy="${y - 4}" r="1.4"/><circle cx="${x + 10}" cy="${y + 6}" r="1.4"/><circle cx="${x + 14}" cy="${y - 8}" r="1.4"/>`;
const GING = '#D9B26F';
const ginger = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="12" fill="${GING}" transform="rotate(-12 ${x} ${y})"/><ellipse cx="${x - 20}" cy="${y - 14}" rx="9" ry="14" fill="${GING}" transform="rotate(-20 ${x - 20} ${y - 14})"/><ellipse cx="${x + 22}" cy="${y - 10}" rx="8" ry="13" fill="${GING}" transform="rotate(25 ${x + 22} ${y - 10})"/><path d="M${x - 10},${y - 4} q3,5 0,10 M${x + 8},${y - 6} q3,5 0,10" fill="none" stroke-width="1"/>`;
const clove = (x, y, rot, sx = 1, sy = 1, c = '#F1E7D0') => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sx} ${sy})"><path d="M0,-20 Q14,-6 10,12 Q0,20 -10,12 Q-14,-6 0,-20Z" fill="${c}"/></g>`;

const GR = '#B9D58A', ON = '#E3B5CB', BR = '#6B3FA0';
const cr = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#4E9A3A"/><circle cx="${x}" cy="${y}" r="8.5" fill="var(--paper)" stroke-width="1"/>` + [0, 1, 2, 3, 4].map(i => `<circle cx="${n1(x + 6 * Math.cos(i * 1.2566))}" cy="${n1(y + 6 * Math.sin(i * 1.2566))}" r="1.3" fill="#F3E6B8" stroke-width=".4"/>`).join('');
const rd = round('#DDEBB9', 'var(--veg)', '#F3E6B8');
export const A = {
  chop: () => pieces('var(--warm)', 9, 9, 3, 34, 30),
  mince: () => bits('var(--warm)', 40, 5),
  dsmall: () => cubes('var(--warm)', 7, [[-24, -16], [-6, -22], [14, -14], [-34, 2], [-14, -3], [6, 5], [26, 3], [-4, 20], [18, 22]]),
  dmed: () => cubes('var(--warm)', 12, [[-20, -26], [14, -22], [-2, -4], [-32, 8]]),
  dlarge: () => cubes('var(--warm)', 18, [[-16, -34], [18, -16]]),
  julienne: () => `<g transform="translate(0 4)">${sticks('var(--hot)', 11, 3.6, 70, 5.2, 2.4)}</g>`,
  batons: () => `<g transform="translate(0 2)">${sticks('var(--warm)', 5, 11, 66, 15, 0)}</g>`,
  slices: () => Array.from({ length: 5 }, (_, i) => `<ellipse cx="${-30 + i * 15}" cy="0" rx="13" ry="30" fill="var(--veg)"/><ellipse cx="${-30 + i * 15}" cy="0" rx="8" ry="22" fill="#fff" fill-opacity=".3" stroke-width=".8"/>`).join(''),
  halfmoon: () => half(-22, 18, 22, 'var(--warm)') + half(22, 18, 22, 'var(--warm)') + half(0, -22, 22, 'var(--warm)', 180),
  rings: () => ring(-16, -10, 22, 'var(--warm)') + ring(18, 4, 22, 'var(--warm)') + ring(-8, 22, 20, 'var(--warm)'),
  wedges: () => wedge('var(--hot)', -22, -16, -8) + wedge('var(--hot)', 22, 18, 0),
  diagonal: () => oval(-22, -22, 'var(--hot)') + oval(-8, -9, 'var(--hot)') + oval(8, 4, 'var(--hot)') + oval(24, 17, 'var(--hot)'),
  grated: () => curls('var(--hot)', 30, 7),
  shred: () => curls(GR, 8, 11, true),

  onionHalf: () => half(-22, 18, 22, ON) + half(22, 18, 22, ON) + half(0, -22, 22, ON, 180),
  onionRings: () => ring(-16, -10, 22, ON) + ring(18, 4, 22, ON) + ring(-8, 22, 20, ON),
  onionFine: () => bits(ON, 44, 9, 3),
  onionRough: () => pieces(ON, 11, 8, 13, 34, 28),
  petals: () => [-24, 0, 24].map((r, i) => `<g transform="translate(${i * 8 - 8} 30) rotate(${r})"><path d="M0,0 Q22,-28 0,-66 Q-22,-28 0,0Z" fill="${ON}"/><path d="M0,-4 Q12,-28 0,-56" fill="none" stroke-width="1"/></g>`).join(''),
  onionWedge: () => wedge(ON, -22, -16, -8) + wedge(ON, 22, 18, 0),
  paste: () => bowl(ON),

  gingerJul: () => `<g transform="translate(0 4)">${sticks(GING, 13, 2.6, 66, 4.6, 2)}</g>`,
  gingerGrated: () => curls(GING, 30, 17),
  garlicCrushed: () => clove(-16, 4, -70, 1.5, .55) + clove(16, 8, 60, 1.4, .6) + '<path d="M-28,2 l7,3 M-6,6 l6,-3 M10,-2 l6,3" fill="none"/>',
  garlicSliced: () => [[-24, -6], [0, 6], [24, -4]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${(i - 1) * 25})"><path d="M0,-22 Q16,-6 12,12 Q0,22 -12,12 Q-16,-6 0,-22Z" fill="#F1E7D0"/><path d="M0,-14 Q8,-4 6,8 M0,-14 Q-8,-4 -6,8" fill="none" stroke-width=".9"/></g>`).join(''),
  garlicMinced: () => bits('#F1E7D0', 42, 21, 3),
  tomChop: () => pieces('var(--hot)', 10, 8, 23, 34, 28),
  tomPuree: () => bowl('var(--hot)'),
  chilliSlit: () => pod('var(--veg)', -12, 0, 0, 84) + slitLine(84, -12, 0, 0, '#F3E6B8'),
  chilliRounds: () => cr(-20, -12) + cr(18, -2) + cr(-4, 20),

  chiff: () => [-26, -6, 14, 32].map((x, i) => `<g transform="translate(${x} ${i % 2 ? -4 : 6})">${strand('M0,-30 C14,-28 14,-12 0,-12 C-12,-12 -10,4 2,4 C14,4 14,20 0,22 C-8,22 -10,30 -2,32', 'var(--veg)', 6)}</g>`).join(''),
  corChop: () => bits('var(--veg)', 34, 31, 3.4) + [[-30, -26, -50], [-8, -30, -20], [18, -28, 15], [34, -22, 40]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0,0 L0,16" stroke="#9BBF6A" stroke-width="3.4"/></g>`).join(''),
  methi: () => pieces('var(--veg)', 8, 10, 41, 34, 28),
  curry: () => `<path d="M-40,20 Q0,-6 40,-24" fill="none" stroke="var(--ink)" stroke-width="2"/>` + [[-26, 14, -60], [-10, 8, 60], [4, 2, -60], [18, -6, 60], [32, -14, -60], [-14, 14, 120], [10, -2, 120]].map(([x, y, r]) => leaf(x, y, r, 'var(--veg)', 24, 7)).join(''),

  florets: () => [[-20, 6, 1], [24, 12, .8]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-7,6 L-9,30 L9,30 L7,6Z" fill="#B9D58A"/>${[[-18, -6, 14], [0, -16, 16], [18, -6, 14], [-8, 4, 12], [10, 4, 12]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#F4EEDC"/>`).join('')}<path d="M-14,-6 q4,-4 8,0 M4,-16 q4,-4 8,0 M8,6 q4,-4 8,0" fill="none" stroke-width=".9"/></g>`).join(''),
  bhindiRounds: () => rd(-22, -14, 17) + rd(20, -4, 17) + rd(-6, 22, 17),
  bhindiSlit: () => pod('var(--veg)', -10, 0, 0, 84) + slitLine(84, -10, 0, 0, '#E0A100'),
  bRounds: () => { const r = round('#F4EEDC', BR); return r(-22, -14, 18) + r(20, -4, 18) + r(-6, 22, 18); },
  bSlit: () => `<g transform="rotate(-10)"><path d="M-36,0 Q-36,-20 -4,-20 Q40,-22 40,0 Q40,22 -4,20 Q-36,20 -36,0Z" fill="${BR}"/><path d="M38,-4 q8,0 8,4 q0,4 -8,4" fill="#6FA14A"/></g>` + slitLine(66, -10, -4, 0, '#E0A100', '#F4EEDC'),
  karela: () => [[-20, -8, 22], [20, 12, 22]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--ink)" stroke-width="13"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--veg)" stroke-width="10" stroke-dasharray="5 2.5" stroke-linecap="round"/>`).join(''),
  cabbage: () => curls('#C7E0A0', 8, 51, true),
  laukiCubes: () => cubes('#CFE3A8', 12, [[-20, -26], [14, -22], [-2, -4], [-32, 8]]),
  capsicum: () => [['var(--veg)', -30, -4], ['var(--warm)', -10, 0], ['var(--hot)', 10, 4], ['var(--veg)', 30, 8]].map(([c, x, r]) => `<path d="M${x - 5},-34 Q${x + 4},-4 ${x - 2},34 L${x + 8},34 Q${x + 14},-4 ${x + 6},-34Z" fill="${c}" transform="rotate(${r} ${x} 0)"/>`).join(''),
  paneer: () => cubes('#F4EEDC', 14, [[-16, -30], [18, -12], [-18, 0]]),

  peeler: () => potato(-8, 8) + '<path d="M-22,-8 Q-8,-12 14,-8 L12,6 Q-6,10 -24,6Z" fill="#F0DFA8" stroke-width="1"/>' + strand('M14,-8 C30,-24 40,-6 28,-12 C20,-16 24,-26 34,-28', '#C9A66B', 3) + '<path d="M-20,-32 L22,-32 M22,-32 l-6,-4 M22,-32 l-6,4" fill="none"/>',
  knifePeel: () => potato(-14, 12) + '<path d="M0,-30 L44,-4 L40,0 L-4,-24Z" fill="#B8C0C8"/><path d="M-4,-24 L-18,-40 L-26,-34 L-8,-20Z" fill="#6B4A2F"/>' + strand('M10,-10 C26,-6 28,6 18,4', '#C9A66B', 3),
  spoon: () => ginger(-6, 14) + '<g transform="rotate(-35 20 -10)"><ellipse cx="24" cy="-14" rx="11" ry="8" fill="#B8C0C8"/><path d="M34,-14 L52,-14" stroke-width="3" fill="none"/></g>',
};

const galleryBody = (aria, items, W, cols, cls) => {
  const g = 14, cw = (W - (cols - 1) * g) / cols, ch = 150, rows = Math.ceil(items.length / cols), H = rows * ch + (rows - 1) * g;
  const fit = (t, fs) => Math.min(fs, n1((cw - 12) / (t.length * .62)));
  const cards = items.map(([k, label, size], i) => {
    const x = (i % cols) * (cw + g), y = Math.floor(i / cols) * (ch + g);
    return `<g transform="translate(${n1(x)} ${y})"><rect width="${n1(cw)}" height="${ch}" rx="10" fill="var(--paper)" stroke="var(--line)"/>` +
      `<g transform="translate(${n1(cw / 2)} 54) scale(.95)" stroke="var(--ink)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">${A[k]()}</g>` +
      `<text x="${n1(cw / 2)}" y="116" text-anchor="middle" font-size="${fit(label, 13.5)}" font-weight="700" fill="var(--ink)">${label}</text>` +
      `<text x="${n1(cw / 2)}" y="135" text-anchor="middle" font-size="${fit(size, 11.5)}" fill="var(--ink-soft)">${size}</text></g>`;
  }).join('');
  return `<svg class="${cls}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">${cards}</svg>`;
};

export const gallery = (aria, cap, items, cols = 4) =>
  `<figure class="fig gal">${galleryBody(aria, items, 600, cols, 'gal-w')}${galleryBody(aria, items, 360, 2, 'gal-n')}<figcaption>${cap}</figcaption></figure>`;
