import * as THREE from 'three';

const LENGTH = 14, HALF = LENGTH / 2;
const OUTER_R = 1.1, WALL = 0.15, INNER_R = OUTER_R - WALL;
const RBC_COUNT = 40, FAT_COUNT = 14;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function wrap(x, len) { return ((((x + len / 2) % len) + len) % len) - len / 2; }
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const num = (v, fb) => (typeof v === 'number' && Number.isFinite(v) ? v : fb);

export function buildVessel() {
  const root = new THREE.Group();
  const rng = mulberry32(0x51f15e);
  const vesselMat = new THREE.MeshPhysicalMaterial({ color: 0xc2323a, roughness: 0.32, clearcoat: 0.55, clearcoatRoughness: 0.22, side: THREE.DoubleSide });
  const insideMat = new THREE.MeshPhysicalMaterial({ color: 0x7a1b21, roughness: 0.45, clearcoat: 0.35, clearcoatRoughness: 0.3, side: THREE.DoubleSide });
  const shellGeo = new THREE.CylinderGeometry(OUTER_R, OUTER_R, LENGTH, 64, 1, true, Math.PI / 2, Math.PI).rotateZ(-Math.PI / 2);
  const shell = new THREE.Mesh(shellGeo, vesselMat);
  shell.castShadow = true; shell.receiveShadow = true;
  const innerGeo = new THREE.CylinderGeometry(INNER_R, INNER_R, LENGTH, 64, 1, true, Math.PI / 2, Math.PI).rotateZ(-Math.PI / 2);
  const inner = new THREE.Mesh(innerGeo, insideMat);
  inner.receiveShadow = true;
  const rimGeo = new THREE.BoxGeometry(LENGTH, WALL, 0.04);
  const rimTop = new THREE.Mesh(rimGeo, vesselMat);
  rimTop.position.set(0, INNER_R + WALL / 2, 0); rimTop.castShadow = rimTop.receiveShadow = true;
  const rimBottom = rimTop.clone();
  rimBottom.position.y = -(INNER_R + WALL / 2);
  rimBottom.castShadow = rimBottom.receiveShadow = true;
  root.add(shell, inner, rimTop, rimBottom);
  const key = new THREE.DirectionalLight(0xfff4ec, 2.6);
  key.position.set(6, 10, 9); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  const cam = key.shadow.camera;
  cam.left = -9; cam.right = 9; cam.top = 7; cam.bottom = -7; cam.near = 1; cam.far = 40;
  cam.updateProjectionMatrix();
  root.add(key, new THREE.HemisphereLight(0xffffff, 0x3a1c1c, 1.0));
  const profile = [[0, -0.032], [0.055, -0.04], [0.11, -0.074], [0.165, -0.088], [0.2, -0.05], [0.2, 0.05], [0.165, 0.088], [0.11, 0.074], [0.055, 0.04], [0, 0.032]];
  const rbcGeo = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 24);
  const rbcMat = new THREE.MeshPhysicalMaterial({ color: 0xe0343c, roughness: 0.26, clearcoat: 0.75, clearcoatRoughness: 0.18, side: THREE.DoubleSide });
  const rbc = [];
  for (let i = 0; i < RBC_COUNT; i++) {
    const mesh = new THREE.Mesh(rbcGeo, rbcMat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    root.add(mesh);
    const phi = Math.PI + rng() * Math.PI, rho = 0.62 * Math.sqrt(rng());
    rbc.push({ mesh, x0: -HALF + ((i + rng()) / RBC_COUNT) * LENGTH, y0: Math.cos(phi) * rho, z0: Math.sin(phi) * rho, rx: (rng() - 0.5) * 2.2, ry: (rng() - 0.5) * 2.2, rz: (rng() - 0.5) * 2.2, phase: rng() * Math.PI * 2 });
  }
  const dropGeo = new THREE.SphereGeometry(0.16, 20, 14);
  const dropMat = new THREE.MeshPhysicalMaterial({ color: 0xffc83a, roughness: 0.16, metalness: 0.05, clearcoat: 1.0, clearcoatRoughness: 0.1, emissive: 0x4a2c00, emissiveIntensity: 0.35 });
  const drops = [];
  for (let i = 0; i < FAT_COUNT; i++) {
    const mesh = new THREE.Mesh(dropGeo, dropMat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    root.add(mesh);
    const phi = Math.PI + rng() * Math.PI, rho = 0.66 * Math.sqrt(rng());
    drops.push({ mesh, x0: -HALF + ((i + 0.15 + rng() * 0.7) / FAT_COUNT) * LENGTH, y0: Math.cos(phi) * rho, z0: Math.sin(phi) * rho });
  }
  function set(options = {}) {
    const opts = options || {};
    const t = num(opts.t, 0), flow = num(opts.flow, 1), fat = clamp01(num(opts.fat, 1));
    for (const c of rbc) {
      c.mesh.position.set(wrap(c.x0 + flow * t, LENGTH), c.y0, c.z0);
      c.mesh.rotation.set(c.rx * t + c.phase, c.ry * t + c.phase * 1.3, c.rz * t + c.phase * 0.7);
    }
    for (let i = 0; i < drops.length; i++) {
      const d = drops[i], m = d.mesh;
      const a = fat * FAT_COUNT - i;
      if (a <= 0) { m.visible = false; continue; }
      m.visible = true;
      const e = a >= 1 ? 1 : a * a * (3 - 2 * a);
      m.position.set(wrap(d.x0 + flow * t * e, LENGTH), 2.5 + (d.y0 - 2.5) * e, d.z0);
      m.rotation.set(t * 0.4 + i, t * 0.3, 0);
    }
  }
  set({});
  return { root, set };
}
