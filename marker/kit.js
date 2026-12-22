// Hand-drawn marker doodle kit for the "where does body fat go" Short.
// Every function draws centred on the origin at its natural size and is a
// pure function of its arguments. u = share of lines already drawn.
import {svg, clamp, ARM, ARM_LINES} from './lib2.js';

const INK = '#1C1C1C';
const ORANGE = '#EA580C';
const BLUE = '#2563EB';
const RED = '#DC2626';
const PAPER = '#F5F4EF';

const prog = o => typeof o === 'number' ? clamp(o, 0, 1)
  : o && o.u !== undefined ? clamp(o.u, 0, 1) : 1;
const val = (o, k, d) => o && typeof o === 'object' && o[k] !== undefined ? o[k] : d;
const seg = (u, n, i) => clamp(u * n - i, 0, 1);
const ell = (rx, ry, cx = 0, cy = 0) =>
  `M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`;
const P = (c, d, u, o = {}) => svg(c, d, {
  stroke: o.color || INK, w: o.w || 11, u, fill: o.fill
});

// ---------- background ----------
export function bg(c, t = 0, id = 0) {
  const tones = ['#F5F4EF', '#F6F3ED', '#F4F5F1', '#F7F3EA', '#F3F4F2'];
  const k = ((Math.round(id || 0) % tones.length) + tones.length) % tones.length;
  c.save();
  c.fillStyle = tones[k];
  c.fillRect(-300, -300, 1700, 2600);
  c.restore();
}

// ---------- lump of fat 210x130 ----------
const FAT_D = 'M-98,8 C-102,-42 -58,-66 -20,-48 C2,-74 62,-68 80,-36 C108,-22 108,26 82,44 C58,66 20,58 0,46 C-30,68 -86,58 -98,8 Z';
const FAT_HATCH = [
  'M-62,-12 C-48,-34 -18,-36 -2,-22',
  'M12,6 C38,-6 62,2 74,18',
  'M-44,28 C-24,16 4,22 14,36'
];
export function fat(c, o = {}) {
  const u = prog(o), t = val(o, 't', 0);
  const wob = Math.sin(t * 3) * 1.8;
  c.save();
  c.translate(wob, wob * 0.5);
  P(c, FAT_D, seg(u, 4, 0), {fill: 'rgba(234,88,12,.14)'});
  FAT_HATCH.forEach((d, i) => P(c, d, seg(u, 4, i + 1), {color: ORANGE, w: 8}));
  c.restore();
}

// ---------- fat cell: skin r125, oil drop r=100*cbrt(fill), edge nucleus ----------
export function cell(c, o = {}) {
  const u = prog(o);
  const fill = clamp(val(o, 'fill', 0.7), 0, 1);
  const r = 100 * Math.cbrt(fill);
  P(c, ell(125, 125), seg(u, 5, 0), {w: 11});
  if (r > 0.5) {
    P(c, ell(r, r), seg(u, 5, 1), {
      color: ORANGE, w: 10, fill: 'rgba(234,88,12,.20)'
    });
  }
  if (r > 18) {
    const hl = `M${-0.5 * r},${-0.15 * r} C${-0.55 * r},${-0.45 * r} ${-0.25 * r},${-0.62 * r} ${0.02 * r},${-0.58 * r}`;
    P(c, hl, seg(u, 5, 2), {color: ORANGE, w: 7});
  }
  P(c, ell(15, 15, 76, -76), seg(u, 5, 3), {w: 9});
  P(c, ell(4.5, 4.5, 76, -76), seg(u, 5, 4), {color: INK, w: 3, fill: INK});
}

// ---------- flexed arm (burn adds orange heat) ----------
const HEAT_D = 'M-150,-210 C-160,-240 -140,-260 -150,-290 M-40,-205 C-50,-240 -30,-255 -40,-285 M70,-200 C62,-232 82,-250 74,-278';
export function muscle(c, o = {}) {
  const u = prog(o), t = val(o, 't', 0);
  const burn = clamp(val(o, 'burn', 0), 0, 1);
  const pulse = 0.8 + 0.2 * Math.sin(t * 6);
  const tint = 0.08 + 0.28 * burn * pulse;
  P(c, ARM, seg(u, 8, 0), {w: 11, fill: `rgba(234,88,12,${tint.toFixed(3)})`});
  ARM_LINES.forEach((d, i) => P(c, d, seg(u, 8, i + 1), {w: 8}));
  if (burn > 0) P(c, HEAT_D, clamp(burn * pulse, 0, 1), {color: ORANGE, w: 8});
}

// ---------- toilet side view 420x520 ----------
const TANK_D = 'M-190,-222 L-84,-222 Q-68,-222 -68,-206 L-68,4 Q-68,20 -84,20 L-190,20 Q-206,20 -206,4 L-206,-206 Q-206,-222 -190,-222 Z';
const LID_D = 'M-212,-238 L-56,-238 Q-46,-238 -46,-228 L-46,-214 L-212,-214 L-212,-232 Q-212,-238 -212,-238 Z';
const HANDLE_D = 'M-206,-180 C-224,-186 -236,-176 -242,-164 C-246,-154 -238,-146 -230,-150';
const SEAT_OUT = ell(146, 26, 66, -14);
const SEAT_IN = ell(110, 14, 66, -14);
const BOWL_D = 'M-58,-10 C-90,40 -78,116 -30,156 L78,156 C152,130 198,64 196,-10 Z';
const BASE_D = 'M-36,154 C-48,190 -74,212 -120,236 L96,236 C106,204 96,178 76,154';
export function toilet(c, o = {}) {
  const u = prog(o);
  const parts = [TANK_D, LID_D, HANDLE_D, SEAT_OUT, SEAT_IN, BOWL_D, BASE_D];
  parts.forEach((d, i) => P(c, d, seg(u, 7, i), {w: 11}));
}

// ---------- big red X 460x460 ----------
export function cross(c, o = {}) {
  const u = prog(o);
  P(c, 'M-205,-205 L205,205', seg(u, 3, 0), {color: RED, w: 18});
  P(c, 'M205,-205 L-205,205', seg(u, 3, 1), {color: RED, w: 18});
  P(c, 'M-213,-197 L198,216', seg(u, 3, 2), {color: 'rgba(220,38,38,.55)', w: 6});
}

// ---------- front-view person, 700 wide 1100 high ----------
// landmarks: mouth (0,-330), forehead (0,-470), lungs centre (0,20), lower belly (0,480)
const HEAD_D = `${ell(112, 142, 0, -410)} M-112,-424 C-132,-424 -132,-392 -112,-392 M112,-424 C132,-424 132,-392 112,-392`;
const FACE_D = `M-60,-452 Q-42,-462 -26,-452 M60,-452 Q42,-462 26,-452 ${ell(6, 6, -42, -428)} ${ell(6, 6, 42, -428)} M0,-404 C-7,-390 -6,-382 5,-378 M-26,-336 Q0,-324 26,-336`;
const TORSO_D = 'M-52,-262 L-52,-208 C-140,-216 -218,-196 -254,-156 C-276,-40 -258,120 -228,258 C-256,332 -252,432 -196,490 C-120,532 120,532 196,490 C252,432 256,332 228,258 C258,120 276,-40 254,-156 C218,-196 140,-216 52,-208 L52,-262 M-8,472 Q0,482 8,472';
const ARMS_D = 'M-252,-148 C-322,-112 -352,24 -330,158 C-320,206 -314,248 -312,286 M252,-148 C322,-112 352,24 330,158 C320,206 314,248 312,286 ' + ell(17, 21, -312, 306) + ' ' + ell(17, 21, 312, 306);
const WIND_D = 'M-11,-270 L-11,-92 C-11,-62 -45,-46 -84,-18 M11,-270 L11,-92 C11,-62 45,-46 84,-18 M-11,-200 L11,-200 M-11,-165 L11,-165 M-11,-130 L11,-130';
const BEAN_D = 'M-14,-140 C58,-140 106,-68 106,14 C106,98 54,148 -20,142 C-72,138 -110,102 -106,58 C-103,30 -56,22 -51,-14 C-48,-36 -66,-56 -66,-86 C-66,-118 -40,-140 -14,-140 Z';
export function person(c, o = {}) {
  const u = prog(o);
  const breath = clamp(val(o, 'breath', 1), 0, 1);
  const lungs = clamp(val(o, 'lungs', 0), 0, 1);
  const s = 0.5 + 0.4 * breath;
  const lungFill = `rgba(234,88,12,${(0.34 * lungs).toFixed(3)})`;
  P(c, HEAD_D, seg(u, 7, 0), {w: 11});
  P(c, FACE_D, seg(u, 7, 1), {w: 7});
  P(c, TORSO_D, seg(u, 7, 2), {w: 11});
  P(c, ARMS_D, seg(u, 7, 3), {w: 11});
  P(c, WIND_D, seg(u, 7, 4), {w: 8});
  c.save();
  c.translate(-118, 20); c.scale(-s, s);
  svg(c, BEAN_D, {stroke: INK, w: 10, u: seg(u, 7, 5), fill: lungFill});
  c.restore();
  c.save();
  c.translate(118, 20); c.scale(s, s);
  svg(c, BEAN_D, {stroke: INK, w: 10, u: seg(u, 7, 6), fill: lungFill});
  c.restore();
}

// ---------- blood vessel band 1080x300 with drifting red cells ----------
const V_TOP = 'M-560,-150 C-300,-168 -100,-138 120,-150 C300,-160 430,-142 560,-150';
const V_BOT = 'M-560,150 C-300,166 -120,140 100,150 C300,162 440,140 560,150';
const CELLS = [[-470, -78], [-280, 64], [-90, -56], [110, 74], [310, -64], [500, 48]];
export function vessel(c, o = {}) {
  const u = prog(o), t = val(o, 't', 0);
  P(c, V_TOP, seg(u, 8, 0), {w: 11});
  P(c, V_BOT, seg(u, 8, 1), {w: 11});
  CELLS.forEach(([x0, y], i) => {
    let x = (x0 + t * 170 + 600) % 1200;
    if (x < 0) x += 1200;
    x -= 600;
    const d = ell(34, 22, x, y) + ' ' + ell(17, 11, x, y);
    P(c, d, seg(u, 8, i + 2), {color: RED, w: 8, fill: 'rgba(220,38,38,.16)'});
  });
}

// ---------- water drop 130x160 ----------
const DROP_D = 'M0,-80 C18,-50 64,-4 64,36 C64,78 30,80 0,80 C-30,80 -64,78 -64,36 C-64,-4 -18,-50 0,-80 Z';
export function water(c, o = {}) {
  const u = prog(o);
  P(c, DROP_D, seg(u, 3, 0), {color: BLUE, w: 11, fill: 'rgba(37,99,235,.14)'});
  P(c, 'M-34,24 C-38,44 -26,58 -8,60', seg(u, 3, 1), {color: BLUE, w: 7});
  P(c, 'M22,62 C32,58 40,50 44,40', seg(u, 3, 2), {color: BLUE, w: 7});
}

// ---------- CO2 molecule: three touching balls O-C-O ----------
export function co2(c, o = {}) {
  const u = prog(o);
  const parts = [
    ell(42, 42, -84, 0),
    ell(42, 42, 0, 0),
    ell(42, 42, 84, 0),
    ell(14, 14, -84, 0),
    'M10,-11 A15,15 0 1 0 10,11',
    ell(14, 14, 84, 0)
  ];
  parts.forEach((d, i) => P(c, d, seg(u, 6, i), {w: i < 3 ? 11 : 8}));
}

// ---------- felt-tip marker: tip at origin, body up to the right ----------
export function pen(c, o = {}) {
  const u = prog(o);
  c.save();
  c.rotate(-Math.PI / 3);
  P(c, 'M0,0 L30,-18 L44,-27 L44,27 L30,18 Z', seg(u, 5, 0), {
    color: INK, w: 9, fill: INK
  });
  P(c, 'M44,-30 L326,-30 Q342,-30 342,-14 L342,14 Q342,30 326,30 L44,30 Z', seg(u, 5, 1), {
    color: INK, w: 9, fill: INK
  });
  P(c, 'M140,-30 L246,-30 L246,30 L140,30 Z', seg(u, 5, 2), {
    color: INK, w: 8, fill: PAPER
  });
  svg(c, 'M264,-30 L286,-30 L286,30 L264,30 Z', {fill: ORANGE, u: seg(u, 5, 3)});
  P(c, 'M316,-30 L316,30', seg(u, 5, 4), {color: PAPER, w: 6});
  c.restore();
}

// ---------- wavy hand-drawn underline ----------
export function underline(c, w, o = {}) {
  const u = prog(o);
  const color = val(o, 'color', INK);
  const half = w / 2;
  const n = Math.max(2, Math.round(w / 95));
  const step = w / (n * 2);
  const amp = Math.min(12, Math.max(6, w * 0.018));
  let d = `M${-half},0`;
  for (let i = 0; i < n * 2; i++) {
    const x1 = -half + (i + 0.5) * step;
    const x2 = -half + (i + 1) * step;
    const cy = i % 2 ? amp : -amp;
    d += ` Q${x1.toFixed(1)},${cy} ${x2.toFixed(1)},0`;
  }
  P(c, d, u, {color, w: 11});
}
