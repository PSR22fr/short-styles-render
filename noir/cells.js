import * as THREE from 'three';

export function buildCells() {
  const root = new THREE.Group();
  const sphere = new THREE.SphereGeometry(1, 32, 24);
  const sizes = [1.05, 0.95, 1.0, 0.9, 1.08, 0.97, 1.02];
  const cells = [];

  for (let i = 0; i < 7; i++) {
    const size = sizes[i];
    const group = new THREE.Group();
    const membraneMat = new THREE.MeshPhysicalMaterial({
      color: 0xffe9a8, transparent: true, opacity: 0.28,
      roughness: 0.25, metalness: 0.0, clearcoat: 0.6,
      depthWrite: false, side: THREE.FrontSide,
    });
    const rimMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff3c4, transparent: true, opacity: 0.22,
      roughness: 0.2, metalness: 0.0, clearcoat: 0.8,
      depthWrite: false, side: THREE.BackSide,
    });
    const oilMat = new THREE.MeshPhysicalMaterial({
      color: 0xffa200, roughness: 0.12, metalness: 0.35,
      clearcoat: 1.0, clearcoatRoughness: 0.08,
    });
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0x8a4fd0, roughness: 0.45, metalness: 0.05,
    });

    const membrane = new THREE.Mesh(sphere, membraneMat);
    const rim = new THREE.Mesh(sphere, rimMat);
    const oil = new THREE.Mesh(sphere, oilMat);
    const nucleus = new THREE.Mesh(sphere, nucleusMat);
    oil.castShadow = true;
    nucleus.castShadow = true;
    membrane.renderOrder = 2;
    rim.renderOrder = 1;
    oil.renderOrder = 0;
    nucleus.renderOrder = 0;
    group.add(membrane, rim, oil, nucleus);

    const angle = (i - 1) * (Math.PI / 3);
    const cell = {
      group, membrane, rim, oil, nucleus,
      size,
      hexDir: i === 0 ? new THREE.Vector3(0, 0, 0) : new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0),
      phase: i * 1.37,
      zOff: (i - 3) * 0.045,
      nucDir: new THREE.Vector3(
        Math.cos(i * 2.1 + 0.6) * 0.6,
        Math.sin(i * 2.1 + 0.6) * 0.6,
        0.5
      ).normalize(),
      radius: 0,
    };
    if (i === 0) {
      cell.hexDir.set(0, 0, 0);
      cell.nucDir.set(0.1, 0.75, 0.65).normalize();
    }
    cells.push(cell);
    root.add(group);
  }

  function set(opts = {}) {
    const fill = THREE.MathUtils.clamp(opts.fill ?? 1, 0, 1);
    const t = opts.t ?? 0;
    const baseR = 0.55 + 0.45 * fill;
    const radii = cells.map((c, i) => {
      const wob = 1 + 0.025 * Math.sin(t * 1.3 + c.phase);
      return c.size * baseR * wob;
    });
    const centreR = radii[0];
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i];
      const R = radii[i];
      c.radius = R;
      c.membrane.scale.setScalar(R);
      c.rim.scale.setScalar(R * 1.07);
      const oilR = c.size * (0.25 + 0.6 * fill) * (1 + 0.015 * Math.sin(t * 1.7 + c.phase));
      c.oil.scale.setScalar(oilR);
      const nub = R * 0.85;
      c.nucleus.position.copy(c.nucDir).multiplyScalar(nub);
      c.nucleus.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), c.nucDir);
      const nucS = R * 0.17;
      c.nucleus.scale.set(nucS, nucS * 0.5, nucS);
      if (i === 0) {
        c.group.position.set(0, 0, 0);
      } else {
        const dist = centreR + R;
        const wobble = 0.02 * Math.sin(t * 0.9 + c.phase);
        c.group.position.set(
          c.hexDir.x * dist + wobble,
          c.hexDir.y * dist + wobble * 0.5,
          c.zOff
        );
      }
    }
  }

  set({ fill: 1, t: 0 });
  return { root, set };
}
