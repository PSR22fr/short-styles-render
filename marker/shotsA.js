// Shots A: beats 1-5 (fat loss / where does the fat go)
import {at, cam, ss, pop, rnd, clamp, text, arrow, svg, circ} from './lib2.js';
import {bg, fat, cell, muscle, toilet, cross, pen, underline} from './kit.js';

const INK = '#1C1C1C';
const ORANGE = '#EA580C';
const BLUE = '#2563EB';
const RED = '#DC2626';
const FONT = 'Segoe Print';

const seg = (u, n, i) => clamp(u * n - i, 0, 1);

function penNear(c, x, y, active, s = 0.5) {
  if (!active) return;
  at(c, x, y, s, 0, () => pen(c, {u: 1}));
}

function dashArrow(c, x1, y1, x2, y2, u, color = INK) {
  if (u <= 0) return;
  const x = lerp1(x1, x2, u), y = lerp1(y1, y2, u);
  const a = Math.atan2(y2 - y1, x2 - x1), h = 34;
  c.save();
  c.strokeStyle = color;
  c.lineWidth = 10;
  c.lineCap = c.lineJoin = 'round';
  c.setLineDash([22, 18]);
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x, y);
  c.stroke();
  c.setLineDash([]);
  c.beginPath();
  c.moveTo(x - h * Math.cos(a - .5), y - h * Math.sin(a - .5));
  c.lineTo(x, y);
  c.lineTo(x - h * Math.cos(a + .5), y - h * Math.sin(a + .5));
  c.stroke();
  c.restore();
}
const lerp1 = (a, b, u) => a + (b - a) * u;

// orange oil hatch lines inside the centre cell oil (page coords)
const HATCH = [
  'M510,790 C520,772 540,772 552,784',
  'M508,812 C523,797 544,800 562,812',
  'M516,832 C528,818 546,818 558,830',
  'M520,778 C530,768 545,768 556,776'
];

// long wavy vessel walls (page coords), y 960 and y 1240
const V_TOP = 'M-60,960 C140,938 300,986 540,962 C760,940 930,984 1140,956';
const V_BOT = 'M-60,1240 C150,1263 320,1216 540,1242 C770,1265 950,1220 1140,1244';

// orange drop
const DROP = 'M0,-26 C6,-16 14,-4 14,8 C14,20 8,26 0,26 C-8,26 -14,20 -14,8 C-14,-4 -6,-16 0,-26 Z';

// doodle flame (local coords, about 165x235 centred)
const FLAME = [
  'M0,-118 C-34,-78 -84,-40 -80,26 C-77,82 -38,116 0,116 C38,116 78,84 80,26 C84,-38 36,-80 0,-118 Z',
  'M0,-34 C-20,-6 -40,22 -34,54 C-29,80 -12,94 0,94 C12,94 30,80 34,54 C39,22 20,-6 0,-34 Z',
  'M-48,44 C-44,72 -22,96 0,102 M50,40 C42,70 22,94 0,102',
  'M-22,56 C-18,72 -8,82 2,86 M24,52 C20,68 10,80 0,86'
];
function flame(c, u) {
  FLAME.forEach((d, i) => svg(c, d, {
    stroke: i === 0 ? ORANGE : RED, w: i === 0 ? 11 : 9,
    u: seg(u, FLAME.length, i)
  }));
}

export const shots = {
  1: (c, t, beat, p, W) => {
    const z = 1 + 0.03 * ss(0, 1, p);
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      at(c, 540, 400, 1, 0, () => text(c, '10 kg', 0, 0, {font: FONT, size: 130, color: INK}));
      at(c, 540, 492, 1, 0, () => underline(c, 380, {u: 1}));

      // loose pile: rows of 4, 3, 2, 1 from the bottom, bottom at y 1150
      const rows = [[4, 1087], [3, 959], [2, 831], [1, 703]];
      let k = 0;
      rows.forEach(([n, y]) => {
        for (let i = 0; i < n; i++) {
          const x = 540 + (i - (n - 1) / 2) * 205 + (rnd(k * 3 + 1) - .5) * 26;
          const yy = y + (rnd(k * 3 + 2) - .5) * 16;
          const r = (rnd(k * 3 + 3) - .5) * .2;
          at(c, x, yy, .9, r, () => fat(c, {t}));
          k++;
        }
      });

      const tq = W('Where');
      const arrs = [
        [340, 720, 190, 530, 180, 435],
        [540, 720, 540, 652, 540, 592],
        [760, 710, 890, 530, 900, 435]
      ];
      arrs.forEach((a, i) => {
        const st = tq + i * .17;
        const u = ss(st, st + .55, t);
        if (u <= 0) return;
        dashArrow(c, a[0], a[1], a[2], a[3], u);
        const s = pop(t, st + .55);
        if (s > 0) at(c, a[4], a[5], s, 0, () => text(c, '?', 0, 0, {font: FONT, size: 130, color: INK}));
      });
    });
  },

  2: (c, t, beat, p, W) => {
    const z = 1 + 0.025 * ss(0, 1, p);
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      at(c, 540, 520, .8, 0, () => muscle(c, {u: 1, t}));
      const tm = W('muscle');
      const ux = ss(tm, tm + .55, t);
      if (ux > 0) {
        at(c, 540, 520, .78, 0, () => cross(c, {u: ux}));
        penNear(c, 815, 365, ux < 1, .5);
      }
      const ta = W('And');
      const ut = ss(ta, ta + .65, t);
      if (ut > 0) {
        at(c, 540, 1080, .8, 0, () => toilet(c, {u: ut}));
        penNear(c, 370, 900, ut < 1, .5);
      }
      const tp = W('poop');
      const up = ss(tp, tp + .55, t);
      if (up > 0) {
        at(c, 540, 1080, .72, 0, () => cross(c, {u: up}));
        penNear(c, 820, 1020, up < 1, .5);
      }
    });
  },

  3: (c, t, beat, p, W) => {
    const z = 1 + 0.025 * ss(0, 1, p);
    cam(c, 540, 800+0*p, 1.4*z, () => {
      bg(c, t, beat.id);
      const lt = t - beat.start;
      const cx = 540, cy = 800, sc = .6, R = 155;
      const pos = [[0, 0]];
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 3;
        pos.push([Math.cos(a) * R, Math.sin(a) * R]);
      }
      let px = 0, py = 0, active = 0;
      pos.forEach((q, i) => {
        const st = i === 0 ? 0 : .1 + (i - 1) * .11;
        const u = ss(st, st + .55, lt);
        if (u <= 0) return;
        const x = cx + q[0], y = cy + q[1];
        at(c, x, y, sc, 0, () => cell(c, {u, fill: .72}));
        if (u < 1) { px = x; py = y; active = 1; }
      });
      if (active) penNear(c, px + 45, py - 55, 1, .35);

      // centre oil gets orange hatching at W("drop")
      const td = W('drop');
      const uh = ss(td, td + .6, t);
      if (uh > 0) {
        HATCH.forEach((d, i) => svg(c, d, {stroke: ORANGE, w: 9, u: seg(uh, HATCH.length, i)}));
      }
      const ua = ss(td + .1, td + .4, t);
      if (ua > 0) arrow(c, 570, 770, 700, 530, {u: ua, w: 10, head: 38});
      const s = pop(t, td + .3);
      if (s > 0) at(c, 745, 440, s, 0, () => text(c, 'oil!', 0, 0, {font: FONT, size: 110, color: ORANGE}));
    });
  },

  4: (c, t, beat, p, W) => {
    const z = 1 + 0.025 * ss(0, 1, p);
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      const lt = t - beat.start;
      const uv = ss(0, .6, lt);
      svg(c, V_TOP, {stroke: INK, w: 11, u: uv});
      svg(c, V_BOT, {stroke: INK, w: 11, u: uv});
      if (uv > 0 && uv < 1) penNear(c, 540, 968, 1, .45);

      // red blood cells drifting right inside the vessel
      for (let i = 0; i < 12; i++) {
        const x = ((i * 137 + t * 145) % 1340) - 130;
        const y = 1002 + (i % 5) * 42 + rnd(i + 5) * 16;
        const r = 20 + rnd(i + 11) * 7;
        circ(c, x, y, r, {stroke: RED, w: 8, fill: 'rgba(220,38,38,.16)'});
        circ(c, x, y, r * .42, {stroke: RED, w: 5});
      }

      // small group of 3 cells at (540,420)
      const xs = [380, 540, 700];
      let px = 0, py = 0, active = 0;
      xs.forEach((x, i) => {
        const st = i * .12;
        const u = ss(st, st + .55, lt);
        if (u <= 0) return;
        at(c, x, 420, .6, 0, () => cell(c, {u, fill: .7}));
        if (u < 1) { px = x; py = 420; active = 1; }
      });
      if (active) penNear(c, px + 45, py - 55, 1, .35);

      const tb = W('blood');
      const sb = pop(t, tb);
      if (sb > 0) at(c, 225, 1100, sb, 0, () => text(c, 'blood', 0, 0, {font: FONT, size: 76, color: INK}));

      // orange drops falling from the cells into the vessel and drifting right
      const tl = W('let');
      if (t >= tl) {
        for (let k = 0; k < 5; k++) {
          const st = tl + .05 + k * .22;
          if (t < st) continue;
          const T = 2.3 + (k % 2) * .35;
          const tau = (t - st) % T;
          const x0 = 420 + (k % 3) * 120;
          const fall = .95;
          let x, y;
          if (tau < fall) {
            const q = ss(0, fall, tau);
            x = lerp1(x0, 540 + (x0 - 540) * .35, q);
            y = lerp1(515, 1075 + (k % 3) * 42, q);
          } else {
            const dv = tau - fall;
            x = 540 + (x0 - 540) * .35 + dv * 235;
            y = 1075 + (k % 3) * 42 + Math.sin(t * 4.5 + k * 1.3) * 9;
          }
          if (x > 1090) continue;
          c.save();
          c.globalAlpha *= 1 - ss(980, 1090, x);
          at(c, x, y, .9, .15 * Math.sin(t * 5 + k), () =>
            svg(c, DROP, {stroke: ORANGE, w: 7, fill: 'rgba(234,88,12,.30)', u: 1}));
          c.restore();
        }
      }
    });
  },

  5: (c, t, beat, p, W) => {
    const z = 1 + 0.025 * ss(0, 1, p);
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      const lt = t - beat.start;
      const uM = ss(0, .6, lt);
      const tb = W('burn');
      const burn = .9 * ss(tb, tb + .5, t);
      at(c, 540, 820, .9, 0, () => muscle(c, {u: uM, t, burn}));
      if (uM < 1) penNear(c, 760, 650, 1, .5);

      // wobbling doodle flame above the muscle
      const uF = ss(tb, tb + .6, t);
      if (uF > 0) {
        at(c, 540 + 9 * Math.sin(t * 3.1), 448 + 4 * Math.sin(t * 4.4),
          .85 * (1 + .05 * Math.sin(t * 7)), .07 * Math.sin(t * 5.2), () => flame(c, uF));
        penNear(c, 700, 470, uF < 1, .45);
      }

      // blue O2 from the right with an arrow into the muscle
      const to = W('oxygen');
      const so = pop(t, to);
      if (so > 0) at(c, 885, 520, so, 0, () => text(c, 'O2', 0, 0, {font: FONT, size: 112, color: BLUE}));
      const ua = ss(to + .15, to + .65, t);
      if (ua > 0) arrow(c, 1020, 640, 835, 765, {u: ua, w: 12, color: BLUE, head: 40});
    });
  }
};
