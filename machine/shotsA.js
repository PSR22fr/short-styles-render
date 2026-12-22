import { THREE, mat, box, cyl, ring, group, lerp, ss, pop, show, toilet3 } from './lib3.js';
import { buildMachine } from './kit.js';

const STEEL = mat(0xaeb6bf, { rough: .3, metal: .9 });
const WHITE = mat(0xe4eaf0, { rough: .3, metal: .5 });
const RED = mat(0xff2a2a, { glow: 0xff2a2a, glowI: 1.1, rough: .4 });
const DARK = mat(0x14171a, { rough: .9, metal: 0 });

function makeX(z) {
  const g = group();
  g.position.set(0, 0, z);
  for (const a of [Math.PI / 4, -Math.PI / 4]) {
    const b = box(.24, 2.9, .17, RED, 0, 0, 0);
    b.rotation.z = a;
    g.add(b);
  }
  return g;
}

function makeDumbbell() {
  const prop = group();
  prop.position.set(-20, 4.2, 0);
  const db = group(); db.scale.setScalar(1);
  const bar = cyl(.12, .12, 2.6, STEEL, 0, 0, 0);
  bar.rotation.z = Math.PI / 2;
  db.add(bar);
  for (const s of [-1, 1]) {
    for (const [x, r, t] of [[.72, .52, .2], [.98, .42, .16]]) {
      const pl = cyl(r, r, t, STEEL, s * x, 0, 0);
      pl.rotation.z = Math.PI / 2;
      db.add(pl);
    }
  }
  const xg = makeX(1.9);
  prop.add(db, xg);
  return { prop, db, xg };
}

function makeToilet() {
  const prop = group();
  prop.position.set(-20, 4.2, 0);
  const body = group(toilet3()); body.children[0].position.y = -1.6;
  const xg = makeX(1.9);
  prop.add(body, xg);
  return { prop, body, xg };
}

function easeCam(beat, t, cam, prev) {
  const t0 = beat.start ?? 0;
  const k = ss(t0, t0 + .5, t);
  return {
    cx: lerp(prev.cx, cam.cx, k),
    cy: lerp(prev.cy, cam.cy, k),
    width: lerp(prev.width, cam.width, k),
    yaw: lerp(prev.yaw || 0, cam.yaw || 0, k),
    pitch: lerp(prev.pitch || 0, cam.pitch || 0, k),
  };
}

export function build() {
  const root = new THREE.Group();
  const machine = buildMachine();
  const dum = makeDumbbell();
  const toi = makeToilet();
  root.add(machine.root, dum.prop, toi.prop);
  machine.root.visible = true;
  dum.prop.visible = false;
  toi.prop.visible = false;

  const shots = {
    1(t, beat, p, W) {
      show(root, machine.root);
      const level = 1 - ss(W('Where'), beat.end, t);
      machine.set({ level, feed: 0, air: 0, burn: 0, water: 0, exh: 0, run: 0, t: 0 });
      const u = ss(0, 1, p);
      const cam = easeCam(beat, t, { cx: -6, cy: 5.25, width: lerp(5.9, 5.4, u), yaw: 0, pitch: 0 }, { cx: -6, cy: 5.25, width: 5.9, yaw: 0, pitch: 0 });
      return { cam, big: '10 KG', bigAt: 0, labels: [] };
    },

    2(t, beat, p, W) {
      const t0 = beat.start ?? 0;
      const tAnd = W('And');
      const onToilet = t >= tAnd;
      show(root, onToilet ? toi.prop : dum.prop);
      const u = ss(0, 1, p);
      if (!onToilet) {
        dum.db.scale.setScalar(Math.max(1e-4, pop(t, t0)));
        dum.xg.scale.setScalar(Math.max(1e-4, pop(t, W('muscle'))));
      } else {
        toi.body.scale.setScalar(Math.max(1e-4, pop(t, tAnd)));
        toi.xg.scale.setScalar(Math.max(1e-4, pop(t, W('poop'))));
      }
      const cam = easeCam(beat, t, { cx: lerp(-20.15, -19.85, u), cy: lerp(4.05, 3.95, u), width: 4, yaw: 0, pitch: 0 }, { cx: -6, cy: 4.6, width: 5, yaw: 0, pitch: 0 });
      return { cam, big: '', bigAt: t0, labels: [] };
    },

    3(t, beat, p, W) {
      show(root, machine.root);
      machine.set({ level: 1, feed: 0, air: 0, burn: 0, water: 0, exh: 0, run: 0, t: 0 });
      const u = ss(0, 1, p);
      const cam = easeCam(beat, t, { cx: -6, cy: 4, width: lerp(5, 4.3, u), yaw: lerp(-18, 18, p), pitch: 0 }, { cx: -20, cy: 4, width: 5.4, yaw: 0, pitch: 0 });
      const labels = [
        { text: 'FAT CELLS', x: -5.45, y: 5.34, z: .55, at: W('cells'), dx: -60, dy: -170 },
        { text: 'OIL', x: -6.55, y: 3.88, z: .55, at: W('drop'), dx: 120, dy: -150 },
      ];
      return { cam, big: '', bigAt: beat.start ?? 0, labels };
    },

    4(t, beat, p, W) {
      show(root, machine.root);
      const tl = W('let');
      const feed = ss(tl, tl + .6, t);
      const u = ss(0, 1, p);
      const level = lerp(1, .75, u);
      machine.set({ level, feed, air: 0, burn: 0, water: 0, exh: 0, run: 0, t });
      const cam = easeCam(beat, t, { cx: lerp(-5.5, -2, u), cy: 2.8, width: 6.5, yaw: 0, pitch: 0 }, { cx: -6, cy: 4.6, width: 4, yaw: 18, pitch: 0 });
      const labels = [
        { text: 'BLOOD', x: -3, y: 1.2, z: 0, at: W('blood'), dx: 40, dy: -170 },
      ];
      return { cam, big: '', bigAt: beat.start ?? 0, labels };
    },

    5(t, beat, p, W) {
      show(root, machine.root);
      const tb = W('burn'), to = W('oxygen');
      const burn = ss(tb, tb + .7, t);
      const air = ss(to, to + .7, t);
      machine.set({ level: 1, feed: 1, air, burn, water: 1, exh: 1, run: t * 7, t });
      const u = ss(0, 1, p);
      const cam = easeCam(beat, t, { cx: 1.4, cy: 4.8, width: lerp(7, 6.2, u), yaw: 0, pitch: 0 }, { cx: -2, cy: 2.8, width: 6.5, yaw: 0, pitch: 0 });
      const labels = [
        { text: 'MUSCLE', x: 1.2, y: 4.4, z: 1, at: W('muscles'), dx: -40, dy: -160 },
        { text: 'OXYGEN', x: 3.2, y: 8.6, z: 0, at: W('oxygen'), dx: 60, dy: -160 },
      ];
      return { cam, big: '', bigAt: beat.start ?? 0, labels };
    },
  };

  return { root, shots };
}
