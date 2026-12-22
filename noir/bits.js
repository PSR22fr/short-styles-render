import * as THREE from 'three';

const sphereGeo = (r, seg = 32) => new THREE.SphereGeometry(r, seg, seg);

function glossy(color, opts = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness: 0.18, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.08, ...opts });
}

function solid(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buildMolecule(kind) {
  const root = new THREE.Group();
  if (kind === 'h2o') {
    const o = solid(new THREE.Mesh(sphereGeo(0.34), glossy(0xe23b2e)));
    root.add(o);
    const half = THREE.MathUtils.degToRad(104.5 / 2);
    const dirs = [half, -half];
    for (const a of dirs) {
      const h = solid(new THREE.Mesh(sphereGeo(0.2), glossy(0xf5f5f5)));
      h.position.set(Math.sin(a) * 0.42, Math.cos(a) * 0.42, 0);
      root.add(h);
    }
  } else {
    const c = solid(new THREE.Mesh(sphereGeo(0.34), glossy(0x3a3a3a)));
    root.add(c);
    for (const x of [-0.52, 0.52]) {
      const o = solid(new THREE.Mesh(sphereGeo(0.3), glossy(0xe23b2e)));
      o.position.set(x, 0, 0);
      root.add(o);
    }
  }
  return root;
}

function dropGeometry() {
  const pts = [];
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const r = Math.sin(t * Math.PI) * 0.22 * (1 - t * 0.55);
    pts.push(new THREE.Vector2(Math.max(r, 0.0001), t * 0.55 - 0.2));
  }
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.computeVertexNormals();
  return geo;
}

export function buildDrops(n = 0) {
  const root = new THREE.Group();
  const geo = dropGeometry();
  const items = [];
  const count = Math.max(0, n | 0);
  for (let i = 0; i < count; i++) {
    const mat = glossy(0x3da5ff, { transparent: true, opacity: 0.9 });
    const mesh = solid(new THREE.Mesh(geo, mat));
    const a = i * 2.399963229728653;
    const rad = 0.18 * Math.sqrt(i + 1);
    mesh.position.set(Math.cos(a) * rad, (i % 3) * 0.12, Math.sin(a) * rad);
    mesh.rotation.y = a;
    mesh.scale.setScalar(1);
    root.add(mesh);
    items.push(mesh);
  }
  const set = (i, opts = {}) => {
    const mesh = items[i];
    if (!mesh) return;
    const { position, rotation, scale, color, opacity } = opts || {};
    if (position) mesh.position.set(position.x, position.y, position.z);
    if (rotation) mesh.rotation.set(rotation.x, rotation.y, rotation.z);
    if (scale !== undefined) {
      if (typeof scale === 'number') mesh.scale.setScalar(scale);
      else mesh.scale.set(scale.x, scale.y, scale.z);
    }
    if (color !== undefined) mesh.material.color.set(color);
    if (opacity !== undefined) {
      mesh.material.opacity = opacity;
      mesh.material.transparent = opacity < 1;
    }
  };
  return { root, items, set };
}
