import { THREE, mat, soft, group, lerp, ss, show } from './lib3.js';
import { buildMachine } from './kit.js';

const C_AMBER = new THREE.Color(0xffb02e);
const C_CO2 = new THREE.Color(0x33383f);
const C_WATER = new THREE.Color(0x3aa0ff);

function easeIn(beat, t, cam, prev) {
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
  root.add(machine.root);

  const bars = [];
  for (let i = 0; i < 10; i++) {
    const m = mat(0xffb02e, { glow: 0xffb02e, glowI: 1.15, rough: .45 });
    const b = soft(2.6, .5, 1.2, .12, m, 20, .4 + i * .62, 0);
    b.userData.m = m;
    bars.push(b);
  }
  const barsG = group(...bars);
  root.add(barsG);

  const shots = {
    6(t, beat, p, W) {
      show(root, machine.root);
      const tw = W('water'), tc = W('carbon');
      const water = ss(tw, tw + .7, t);
      const exh = ss(tc, tc + .7, t);
      machine.set({ level: 1, feed: 1, air: 1, burn: 1, water, exh, run: t * 7, t });
      const u = ss(0, 1, p);
      const cam = easeIn(beat, t, { cx: lerp(1.4, 5.6, u), cy: 4.6, width: lerp(7, 8.5, u), yaw: 0, pitch: 0 }, { cx: 1.4, cy: 4.8, width: 6.2, yaw: 0, pitch: 0 });
      const labels = [
        { text: 'WATER', x: 4.6, y: 2.05, z: 0, at: tw, dx: 0, dy: 150 },
        { text: 'CARBON DIOXIDE', x: 7.1, y: 6.3, z: .9, at: tc, dx: 0, dy: -220 },
      ];
      return { cam, big: '', bigAt: beat.start ?? 0, labels };
    },

    7(t, beat, p, W) {
      show(root, machine.root);
      machine.set({ level: 1, feed: 1, air: 1, burn: 1, water: 1, exh: 1, run: t * 7, t });
      const u = ss(0, 1, p);
      const cam = easeIn(beat, t, { cx: 4.6, cy: 1.7, width: lerp(3.8, 3.4, u), yaw: 0, pitch: 0 }, { cx: 5.6, cy: 4.6, width: 8.5, yaw: 0, pitch: 0 });
      const labels = [
        { text: 'SWEAT', x: 4.6, y: 1.95, z: .2, at: W('sweat'), dx: -230, dy: -20 },
        { text: 'PEE', x: 4.6, y: 1.95, z: .2, at: W('pee'), dx: 230, dy: -20 },
        { text: 'BREATH', x: 4.6, y: 1.95, z: .2, at: W('breath'), dx: 0, dy: -240 },
      ];
      return { cam, big: '', bigAt: beat.start ?? 0, labels };
    },

    8(t, beat, p, W) {
      show(root, machine.root);
      machine.set({ level: 1, feed: 1, air: 1, burn: 1, water: 1, exh: 1, run: t * 7, t });
      const u = ss(0, 1, p);
      const cam = easeIn(beat, t, { cx: 8, cy: lerp(5.6, 7, u), width: lerp(6.4, 5.4, u), yaw: lerp(-14, 14, u), pitch: 0 }, { cx: 4.6, cy: 1.7, width: 3.4, yaw: 0, pitch: 0 });
      const labels = [
        { text: 'LUNGS', x: 8.9, y: 6.2, z: .8, at: W('lungs'), dx: 130, dy: -180 },
      ];
      return { cam, big: '', bigAt: beat.start ?? 0, labels };
    },

    9(t, beat, p, W) {
      show(root, machine.root, barsG);
      machine.set({ level: 1, feed: 0, air: 0, burn: 0, water: 0, exh: 0, run: 0, t: 0 });
      const t0 = beat.start ?? 0;
      const tb = W('breathe');
      for (let i = 0; i < bars.length; i++) {
        const b = bars[i], m = b.userData.m;
        const y0 = .4 + i * .62;
        if (i >= 2) {
          const st = tb + (i - 2) * .06;
          const k = ss(st, st + .25, t);
          const rise = ss(st, st + .65, t);
          b.position.set(20, y0 + 7 * rise, 0);
          m.color.copy(C_AMBER).lerp(C_CO2, k);
          m.emissive.copy(C_AMBER).lerp(C_CO2, k);
          m.emissiveIntensity = .3 * (1 - k);
        } else {
          const st = tb + .5 + i * .1;
          const k = ss(st, st + .3, t);
          b.position.set(20, y0, 0);
          m.color.copy(C_AMBER).lerp(C_WATER, k);
          m.emissive.copy(C_AMBER).lerp(C_WATER, k);
          m.emissiveIntensity = .3;
        }
      }
      const cam = easeIn(beat, t, { cx: 20, cy: 2.35, width: 5.2, yaw: 0, pitch: 0 }, { cx: 8, cy: 7, width: 5.4, yaw: 14, pitch: 0 });
      return { cam, big: '8.4 KG', bigAt: W('more'), labels: [] };
    },

    10(t, beat, p, W) {
      show(root, machine.root);
      const ts = W('shrink');
      const level = lerp(.9, .1, ss(ts, ts + 1.1, t));
      machine.set({ level, feed: 0, air: 0, burn: 0, water: 0, exh: 0, run: 0, t: 0 });
      const u = ss(0, 1, p);
      const cam = easeIn(beat, t, { cx: -6, cy: 4.5, width: lerp(5.4, 4.6, u), yaw: 0, pitch: 0 }, { cx: 20, cy: 2.35, width: 5.2, yaw: 0, pitch: 0 });
      const labels = [
        { text: 'STILL HERE', x: -6, y: 6.8, z: .5, at: W('wait'), dx: 0, dy: -160 },
      ];
      return { cam, big: '', bigAt: beat.start ?? 0, labels };
    },

    11(t, beat, p, W) {
      show(root, machine.root);
      const level = ss(0, .8, p);
      machine.set({ level, feed: 0, air: 0, burn: 0, water: 0, exh: 0, run: 0, t: 0 });
      const cam = easeIn(beat, t, { cx: -6, cy: 5.25, width: 5.9, yaw: 0, pitch: 0 }, { cx: -6, cy: 4.5, width: 4.6, yaw: 0, pitch: 0 });
      return { cam, big: '10 KG', bigAt: beat.start ?? 0, labels: [] };
    },
  };

  return { root, shots };
}
