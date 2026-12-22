// Shots B: beats 6-11 (water & CO2 exits, pie, cells, loop back to beat 1)
import {at, cam, ss, pop, rnd, clamp, lerp, text, arrow, svg} from './lib2.js';
import {bg, fat, cell, water, co2, person, pen, underline} from './kit.js';

const INK = '#1C1C1C';
const ORANGE = '#EA580C';
const BLUE = '#2563EB';
const GREEN = '#16A34A';
const PAPER = '#F5F4EF';
const FONT = 'Segoe Print';

const seg = (u, n, i) => clamp(u * n - i, 0, 1);

function penNear(c, x, y, active, s = 0.5) {
  if (!active) return;
  at(c, x, y, s, 0, () => pen(c, {u: 1}));
}

const ellD = (rx, ry, cx = 0, cy = 0) =>
  `M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`;

const BEAN_D = 'M-14,-140 C58,-140 106,-68 106,14 C106,98 54,148 -20,142 C-72,138 -110,102 -106,58 C-103,30 -56,22 -51,-14 C-48,-36 -66,-56 -66,-86 C-66,-118 -40,-140 -14,-140 Z';

// blue drop + arrow + handwritten label for beat 7
function dropLabel(c, t, when, fx, fy, dx, dy, label, lx, ly) {
  const u = ss(when, when + .55, t);
  if (u <= 0) return;
  arrow(c, fx, fy, dx, dy, {u: clamp(u * 1.5, 0, 1), color: BLUE, w: 9, head: 28});
  at(c, dx, dy, .5, 0, () => water(c, {u}));
  if (u < 1) penNear(c, dx + 34, dy + 14, 1, .4);
  const s = pop(t, when + .5);
  if (s > 0) at(c, lx, ly, s, 0, () => text(c, label, 0, 0, {font: FONT, size: 62, color: BLUE}));
}

function sector(c, x, y, r, a0, a1) {
  c.beginPath();
  c.moveTo(x, y);
  c.arc(x, y, r, a0, a1);
  c.closePath();
}

export const shots = {
  6: (c, t, beat, p, W) => {
    const z = 1 + 0.025 * ss(0, 1, p);
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      at(c, 540, 380, 1, 0, () => text(c, 'fat', 0, 0, {font: FONT, size: 150, color: ORANGE}));
      const lt = t - beat.start;
      const ua = ss(0, .65, lt);
      if (ua > 0) {
        arrow(c, 540, 465, 390, 660, {u: ua, w: 11, head: 40});
        arrow(c, 540, 465, 690, 660, {u: ua, w: 11, head: 40});
        if (ua < 1) penNear(c, lerp(540, 390, ua), lerp(465, 660, ua), 1, .45);
      }

      const tw = W('water');
      const uw = ss(tw, tw + .6, t);
      if (uw > 0) {
        at(c, 290, 860, 1.8, 0, () => water(c, {u: uw}));
        if (uw < 1) penNear(c, 360, 920, 1, .5);
        const sw = pop(t, tw + .55);
        if (sw > 0) at(c, 290, 1115, sw, 0, () => text(c, 'water', 0, 0, {font: FONT, size: 84, color: BLUE}));
      }

      const tc = W('carbon');
      const uc = ss(tc, tc + .6, t);
      if (uc > 0) {
        at(c, 790, 860, 1.6, 0, () => co2(c, {u: uc}));
        if (uc < 1) penNear(c, 930, 900, 1, .5);
        const sc = pop(t, tc + .55);
        if (sc > 0) at(c, 790, 1115, sc, 0, () => text(c, 'CO2', 0, 0, {font: FONT, size: 84, color: INK}));
      }
    });
  },

  7: (c, t, beat, p, W) => {
    const z = 1.35 + 0.04 * ss(0, 1, p);
    cam(c, 540, 812, z, () => {
      bg(c, t, beat.id);
      const breath = .62 + .16 * Math.sin(t * 2.6);
      at(c, 540, 800, .6, 0, () => person(c, {u: 1, breath}));
      dropLabel(c, t, W('sweat'), 505, 545, 375, 595, 'sweat', 262, 505);
      dropLabel(c, t, W('pee'), 505, 1085, 385, 1115, 'pee', 255, 1025);
      dropLabel(c, t, W('breath'), 575, 612, 710, 588, 'breath', 790, 485);
    });
  },

  8: (c, t, beat, p, W) => {
    const z = 1.5 + 0.05 * ss(0, 1, p);
    cam(c, 540, 812, z, () => {
      bg(c, t, beat.id);
      const breath = .6 + .18 * Math.sin(t * 2.8);
      const s = .5 + .4 * breath;
      at(c, 540, 800, .6, 0, () => person(c, {u: 1, breath}));

      const tOnly = W('only');
      const ul = ss(tOnly, tOnly + .65, t);
      if (ul > 0) {
        at(c, 540, 800, .6, 0, () => {
          [[-118, -s], [118, s]].forEach(([lx, sx], i) => {
            c.save();
            c.translate(lx, 20);
            c.scale(sx, s);
            svg(c, BEAN_D, {stroke: GREEN, w: 20, u: seg(ul, 2, i)});
            c.restore();
          });
        });
        if (ul < 1) penNear(c, 665, 800, 1, .45);
      }

      const te = W('exit');
      if (t >= te) {
        for (let k = 0; k < 4; k++) {
          const st = te + k * .3;
          if (t < st) continue;
          const tau = (t - st) % 1.7;
          const q = tau / 1.7;
          const x = 540 + (k - 1.5) * 20 - q * 190 + Math.sin(tau * 4 + k) * 14;
          const y = lerp(585, 375, q);
          c.save();
          c.globalAlpha *= ss(0, .1, tau) * (1 - ss(.75, 1, q));
          at(c, x, y, .34, .1 * Math.sin(tau * 5 + k), () => co2(c, {u: 1}));
          c.restore();
        }
      }

      const tl = W('lungs');
      const ua = ss(tl + .1, tl + .55, t);
      if (ua > 0) arrow(c, 672, 520, 620, 748, {u: ua, color: GREEN, w: 12, head: 40});
      const sl = pop(t, tl);
      if (sl > 0) at(c, 745, 455, sl, 0, () => text(c, 'lungs!', 0, 0, {font: FONT, size: 92, color: GREEN}));
    });
  },

  9: (c, t, beat, p, W) => {
    const z = 1 + 0.025 * ss(0, 1, p);
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      const lt = t - beat.start;
      const cx = 540, cy = 800, R = 330;
      const aS = -Math.PI / 2;
      const aE = aS + 0.16 * Math.PI * 2;
      const aBigEnd = aS + Math.PI * 2;

      const uo = ss(0, .65, lt);
      if (uo > 0) {
        at(c, cx, cy, 1, 0, () => svg(c, ellD(R, R), {stroke: INK, w: 11, u: uo}));
        if (uo < 1) penNear(c, cx + R * Math.cos(-.6 + uo * 1.6), cy + R * Math.sin(-.6 + uo * 1.6), 1, .45);
      }

      const tb = W('breathe');
      const uh = ss(tb, tb + .7, t);
      const ub = ss(tb, tb + .35, t);
      if (ub > 0) {
        svg(c, `M${cx},${cy} L${cx + R * Math.cos(aS)},${cy + R * Math.sin(aS)}`, {stroke: INK, w: 11, u: seg(ub, 2, 0)});
        svg(c, `M${cx},${cy} L${cx + R * Math.cos(aE)},${cy + R * Math.sin(aE)}`, {stroke: INK, w: 11, u: seg(ub, 2, 1)});
      }
      if (uh > 0) {
        const n = 27;
        c.save();
        sector(c, cx, cy, R - 1, aE, aBigEnd);
        c.clip();
        for (let i = 0; i < n; i++) {
          const x = cx - R - 70 + i * 34;
          svg(c, `M${x},${cy - R - 10} L${x + 180},${cy + R + 10}`, {stroke: GREEN, w: 8, u: seg(uh, n, i)});
        }
        c.restore();
        c.save();
        sector(c, cx, cy, R - 1, aS, aE);
        c.clip();
        for (let i = 0; i < n; i++) {
          const x = cx - R - 70 + i * 34;
          svg(c, `M${x},${cy - R - 10} L${x + 180},${cy + R + 10}`, {stroke: BLUE, w: 8, u: seg(uh, n, i)});
        }
        c.restore();
        if (uh < 1) penNear(c, 640, 1030, 1, .45);
      }

      const tm = W('more');
      const s1 = pop(t, tm);
      if (s1 > 0) at(c, 480, 1230, s1, 0, () => text(c, '8.4 kg air', 0, 0, {font: FONT, size: 100, color: GREEN, stroke: PAPER, sw: 16}));
      const s2 = pop(t, tm + .18);
      if (s2 > 0) at(c, 760, 395, s2, 0, () => text(c, '1.6 kg water', 0, 0, {font: FONT, size: 76, color: BLUE, stroke: PAPER, sw: 12}));
    });
  },

  10: (c, t, beat, p, W) => {
    const z = 1 + 0.025 * ss(0, 1, p);
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      const lt = t - beat.start;
      const cells = [[240, 660], [440, 660], [640, 660], [840, 660], [340, 880], [540, 880], [740, 880]];
      const ts = W('shrink');
      const fill = lerp(1, .15, ss(ts, ts + .7, t));
      const tw = W('wait');
      const ue = ss(tw, tw + .4, t);
      const sleepy = [1, 3, 5];
      cells.forEach(([x, y], i) => {
        const st = i * .04;
        const u = ss(st, st + .5, lt);
        if (u <= 0) return;
        at(c, x, y, .62, 0, () => {
          cell(c, {u, fill});
          if (ue > 0 && sleepy.includes(i)) {
            svg(c, 'M-58,-34 Q-38,-12 -18,-34', {stroke: INK, w: 13, u: seg(ue, 2, 0)});
            svg(c, 'M18,-34 Q38,-12 58,-34', {stroke: INK, w: 13, u: seg(ue, 2, 1)});
          }
        });
      });

      if (t >= tw) {
        sleepy.forEach((idx, k) => {
          const [x, y] = cells[idx];
          for (let j = 0; j < 3; j++) {
            const st = tw + k * .18 + j * .32;
            if (t < st) continue;
            const tau = (t - st) % 1.45;
            const q = tau / 1.45;
            const yy = y - 95 - q * 140;
            const xx = x + 48 + q * 46 + 14 * Math.sin(q * 6 + k + j);
            c.save();
            c.globalAlpha *= ss(0, .12, q) * (1 - ss(.72, 1, q));
            at(c, xx, yy, 1, .12 * Math.sin(q * 7 + j), () => text(c, 'z', 0, 0, {font: FONT, size: 44 + q * 34, color: INK}));
            c.restore();
          }
        });
      }
    });
  },

  11: (c, t, beat, p, W) => {
    const lt = t - beat.start, dur = beat.end - beat.start;
    const z = 1 + 0.03 * (1 - ss(0, .8, p));
    cam(c, 540, 960, z, () => {
      bg(c, t, beat.id);
      const rows = [[4, 1087], [3, 959], [2, 831], [1, 703]];
      let k = 0, active = null;
      rows.forEach(([n, y]) => {
        for (let i = 0; i < n; i++) {
          const x = 540 + (i - (n - 1) / 2) * 205 + (rnd(k * 3 + 1) - .5) * 26;
          const yy = y + (rnd(k * 3 + 2) - .5) * 16;
          const r = (rnd(k * 3 + 3) - .5) * .2;
          const st = k * .055;
          const u = ss(st, st + .5, lt);
          if (u > 0) {
            at(c, x, yy, .9, r, () => fat(c, {t: t - beat.end, u}));
            if (u < 1) active = [x + 80, yy - 45];
          }
          k++;
        }
      });
      if (active) penNear(c, active[0], active[1], 1, .4);

      const stText = beat.start + dur * .42;
      const s = pop(t, stText);
      if (s > 0) at(c, 540, 400, s, 0, () => text(c, '10 kg', 0, 0, {font: FONT, size: 130, color: INK}));
      const uu = ss(beat.start + dur * .55, beat.start + dur * .78, t);
      if (uu > 0) at(c, 540, 492, 1, 0, () => underline(c, 380, {u: uu}));
    });
  }
};
