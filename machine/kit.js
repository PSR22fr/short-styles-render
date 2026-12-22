import { THREE, mat, box, soft, ball, cyl, pill, ring, tube, onPath, group, clamp, lerp, ss, TAU , lung3} from './lib3.js';

const STEEL = () => mat(0xaeb6bf, { rough: .3, metal: .9 });
const COPPER = () => mat(0xc8763a, { rough: .3, metal: .9 });
const SHELL = () => mat(0x274b73, { rough: .55, metal: .25 });
const RUBBER = () => mat(0x14171a, { rough: .9, metal: 0 });
const GLASS = () => mat(0xbfe0ff, { opacity: .22, rough: .06, metal: 0 });
const AMBER = () => mat(0xffb02e, { glow: 0xffb02e, glowI: 1.15, rough: .45 });
const WATER = () => mat(0x3aa0ff, { glow: 0x3aa0ff, glowI: 1.0, rough: .25 });
const CO2 = () => mat(0x33383f, { rough: .75, metal: .1 });
const OXY = () => mat(0x7fe9ff, { glow: 0x7fe9ff, glowI: 1.35, rough: .3 });

const FEED = [[-6, 1.9, 0], [-6, 1, 0], [-4, 1, 0], [-2, 1.6, 0], [-.5, 3.2, 0]];
const AIR = [[3.2, 7.85, 0], [3.2, 7.2, 0], [3.0, 6.65, 0], [2.55, 6.2, 0]];
const EXH = [[3.4, 3, 0], [5.5, 3.4, 0], [7.6, 4.2, 0], [8, 6.5, 0], [8, 10.8, 0]];

function stream(pts, r, m, n) {
  const g = group(), balls = [];
  for (let i = 0; i < n; i++) { const b = ball(r, m, 0, 0, 0); g.add(b); balls.push(b); }
  return { g, balls };
}
function place(list, pts, t) {
  const n = list.length;
  for (let i = 0; i < n; i++) {
    const u = ((i / n + t * .25) % 1 + 1) % 1;
    const p = onPath(pts, u);
    list[i].position.set(p.x, p.y, p.z);
  }
}
function zshift(pts, z) { return pts.map(p => [p[0], p[1], p[2] + z]); }
function flat(r, rr, m, x, y, z) { const k = ring(r, rr, m, x, y, z); k.rotation.x = Math.PI / 2; return k; }

export function buildMachine() {
  const lungs = [];
  const root = group();
  const steel = STEEL(), copper = COPPER(), shell = SHELL(), rubber = RUBBER(), glass = GLASS();
  const amber = AMBER(), water = WATER(), co2 = CO2(), oxy = OXY();
  const add = (...m) => root.add(...m);

  add(box(28, .8, 14, mat(0x12161b, { rough: .78, metal: .15 }), 1, -.4, -2));

  // ---- TANK ----
  add(cyl(1.5, 1.5, 5, glass, -6, 4.5, 0));
  add(cyl(1.66, 1.66, .34, steel, -6, 2.05, 0), cyl(1.66, 1.66, .34, steel, -6, 6.95, 0));
  add(cyl(.7, .95, .3, copper, -6, 7.27, 0), cyl(.3, .3, .22, steel, -6, 7.52, 0));
  for (let i = 0; i < 4; i++) {
    const a = i * TAU / 4 + TAU / 8;
    add(cyl(.14, .14, 1.9, steel, -6 + 1.12 * Math.cos(a), .95, 1.12 * Math.sin(a)));
    add(cyl(.055, .055, 5, steel, -6 + 1.63 * Math.cos(a), 4.5, 1.63 * Math.sin(a)));
  }
  add(flat(1.56, .06, copper, -6, 3.2, 0), flat(1.56, .06, copper, -6, 5.8, 0));
  const blocks = [];
  for (let L = 0; L < 6; L++) for (let k = 0; k < 4; k++) {
    const a = k * TAU / 4 + TAU / 8;
    const b = soft(.72, .68, .72, .1, amber, -6 + .78 * Math.cos(a), 2.42 + L * .73, .78 * Math.sin(a));
    blocks.push(b); add(b);
  }

  // ---- FEED PIPE ----
  add(tube(FEED, .38, glass), tube(zshift(FEED, .4), .07, copper), tube(zshift(FEED, -.4), .07, copper));
  add(flat(.5, .07, copper, -6, 1.98, 0), flat(.58, .08, copper, -.5, 3.2, 0));
  const feed = stream(FEED, .2, amber, 14); add(feed.g);

  // ---- ENGINE ----
  add(soft(5.1, 4.6, .32, .14, shell, 1.2, 4.2, -1.12));
  add(soft(5.1, .32, 2.0, .1, shell, 1.2, 6.38, 0), soft(5.1, .32, 2.0, .1, shell, 1.2, 2.02, 0));
  add(soft(.32, 4.6, 2.0, .1, shell, -1.35, 4.2, 0), soft(.32, 4.6, 2.0, .1, shell, 3.75, 4.2, 0));
  add(box(4.7, 4.2, .25, mat(0x1d3a59, { rough: .5, metal: .3 }), 1.2, 4.2, -1.28));
  for (let i = 0; i < 4; i++) add(cyl(.1, .1, .22, steel, -1.35 + i * 1.7 + .2, 6.55, 0));
  add(cyl(.18, .18, 1.5, steel, 1.2, 2.25, .3).rotateX(Math.PI / 2));
  add(box(4.2, .18, .5, rubber, 1.2, 2.24, .35));

  const chamberM = mat(0xff6a10, { glow: 0xff6a10, glowI: 1, rough: .55 });
  const chamber = soft(1.04, 1.4, .86, .16, chamberM, 1.2, 5.05, .1);
  add(chamber);
  add(cyl(.28, .34, .6, copper, 1.2, 5.95, .1));

  const makePiston = (x) => {
    const g = group();
    g.add(cyl(.7, .7, 1.2, steel, 0, 0, 0), cyl(.73, .73, .13, rubber, 0, .3, 0), cyl(.72, .72, .1, rubber, 0, -.3, 0));
    g.add(cyl(.17, .17, 1.15, steel, 0, -1.1, 0));
    g.position.set(x, 4.85, .45);
    add(g); return g;
  };
  const pL = makePiston(.05), pR = makePiston(2.35);

  const crank = cyl(.18, .18, 1.65, steel, 1.2, 3.5, .35); crank.rotation.x = Math.PI / 2; add(crank);
  const fw = group();
  fw.add(ring(1.1, .15, steel, 0, 0, 0));
  for (let i = 0; i < 3; i++) { const s = box(.12, 2.0, .1, steel, 0, 0, 0); s.rotation.z = i * TAU / 3; fw.add(s); }
  fw.add(cyl(.3, .3, .42, steel, 0, 0, 0).rotateX(Math.PI / 2));
  fw.add(box(.62, .28, .2, copper, .52, 0, .05), box(.62, .28, .2, copper, -.52, 0, .05));
  fw.position.set(1.2, 3.5, 1.05); add(fw);

  // ---- AIR INTAKE ----
  add(cyl(1.2, .42, 1.0, copper, 3.2, 8.35, 0), flat(1.2, .08, steel, 3.2, 8.86, 0));
  add(cyl(.34, .3, .3, copper, 3.2, 7.75, 0), tube(AIR, .3, glass));
  add(flat(.34, .06, copper, 3.2, 7.05, 0));
  const air = stream(AIR, .22, oxy, 10); add(air.g);

  // ---- WATER OUTLET ----
  add(tube([[3.78, 2.3, 0], [4.35, 2.3, 0], [4.62, 2.1, 0], [4.6, 1.78, 0]], .14, copper));
  add(box(.5, .22, .26, steel, 4.18, 2.3, 0), box(.26, .5, .14, steel, 4.18, 2.55, 0));
  add(cyl(.06, .06, .44, copper, 4.18, 2.62, .16).rotateX(Math.PI / 2));
  add(cyl(.62, .56, .08, steel, 4.6, 1.5, 0), cyl(.6, .66, .1, steel, 4.6, .05, 0));
  add(cyl(.58, .54, 1.5, glass, 4.6, .78, 0));
  const jarWater = cyl(.42, .46, 1.0, water, 0, 0, 0); add(jarWater);
  const drops = stream([], .13, water, 5); add(drops.g);

  // ---- EXHAUST ----
  const lungM = mat(0xff8296, { opacity: .5, rough: .15, glow: 0xff5a78, glowI: .8 });
  for (const sd of [-1, 1]) { const L = lung3(sd, lungM); L.scale.setScalar(1.45); L.position.set(8 + sd * 1.05, 4.9, 0); add(L); lungs.push(L); }
  add(tube([[7.1, 7.0, 0], [7.55, 6.75, 0], [8, 6.5, 0]], .28, glass));
  add(tube([[8.9, 7.0, 0], [8.45, 6.75, 0], [8, 6.5, 0]], .28, glass));
  add(cyl(.58, .5, .34, copper, 8, 6.62, 0));
  add(tube([[8, 6.5, 0], [8, 10.6, 0]], .4, glass));
  for (let i = 0; i < 4; i++) {
    const a = i * TAU / 4 + TAU / 8;
    add(cyl(.065, .065, 4.05, copper, 8 + .45 * Math.cos(a), 8.55, .45 * Math.sin(a)));
  }
  add(flat(.5, .08, copper, 8, 7.6, 0), flat(.5, .08, copper, 8, 9.1, 0), flat(.52, .09, copper, 8, 10.55, 0));
  const exh = stream(EXH, .19, co2, 26); add(exh.g);

  const P = { tank: [-6, 4.5], engine: [1.2, 4.2], tap: [4.6, 2], exh: [8, 6], air: [3.2, 7.5] };

  function set(o = {}) {
    const { level = 1, feed: fFeed = 1, air: fAir = 1, burn = 1, water: fWater = 1, exh: fExh = 1, run = 0, t = 0 } = o || {};

    for (let i = 0; i < blocks.length; i++) blocks[i].visible = (i + .5) / blocks.length <= level;

    feed.g.visible = fFeed > .001; feed.g.scale.setScalar(Math.max(0, fFeed));
    place(feed.balls, FEED, t);

    air.g.visible = fAir > .001; air.g.scale.setScalar(Math.max(0, fAir));
    place(air.balls, AIR, t);

    const s = Math.sin(run), c = Math.cos(run);
    pL.position.y = 4.85 + .45 * s;
    pR.position.y = 4.85 - .45 * s;
    fw.rotation.z = run;
    chamberM.emissiveIntensity = Math.max(0, burn) * (1 + .15 * Math.sin(run * 2));
    for (const L of lungs) L.scale.setScalar(1.45 + .06 * Math.sin(t * 3.2));
    chamber.scale.set(.85 + .15 * burn, .5 + .5 * burn, 1);
    chamber.visible = burn > .001;

    drops.g.visible = fWater > .001;
    drops.g.scale.setScalar(Math.max(0, fWater));
    for (let i = 0; i < drops.balls.length; i++) {
      const u = ((i / drops.balls.length + t * .55) % 1 + 1) % 1;
      drops.balls[i].position.set(4.6, 1.72 - u * .9, 0);
    }
    const w = clamp(fWater, 0, 1);
    jarWater.visible = w > .01;
    jarWater.scale.y = Math.max(.001, w);
    jarWater.position.set(4.6, .08 + .5 * w, 0);

    exh.g.visible = fExh > .001; exh.g.scale.setScalar(Math.max(0, fExh));
    const n = exh.balls.length;
    for (let i = 0; i < n; i++) {
      const u = ((i / n + t * .25) % 1 + 1) % 1;
      const p = onPath(EXH, u);
      let x = p.x, y = p.y, z = p.z;
      const k = ss(.42, .62, u) * (1 - ss(.72, .84, u));
      if (k > 0) {
        x += (i % 2 ? 1 : -1) * (.45 + .25 * ((i * 37 % 11) / 11)) * k;
        y += .35 * k * ((i * 53 % 7) / 7 - .5);
      }
      exh.balls[i].position.set(x, y, z);
    }
  }

  set({ level: 1, feed: 1, air: 1, burn: 0, water: 1, exh: 1, run: 0, t: 0 });
  return { root, set, P };
}
