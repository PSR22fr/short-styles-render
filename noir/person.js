import * as THREE from 'three';

export function buildPerson() {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff1ff, transparent: true, opacity: 0.35, depthWrite: false,
    roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05,
    side: THREE.DoubleSide
  });
  const lungMat = new THREE.MeshStandardMaterial({
    color: 0xff8f9c, roughness: 0.35, metalness: 0, transparent: true, opacity: 0.6, depthWrite: false,
    emissive: 0xff8f9c, emissiveIntensity: 0
  });
  const tubeMat = new THREE.MeshStandardMaterial({
    color: 0xf27a88, roughness: 0.4, metalness: 0.1
  });

  function add(mesh) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
    return mesh;
  }

  const headGeo = new THREE.SphereGeometry(0.5, 32, 24);
  headGeo.scale(0.98, 1.16, 1.02);
  const head = add(new THREE.Mesh(headGeo, skinMat));
  head.position.set(0, 4.46, 0.16);

  const neckGeo = new THREE.CylinderGeometry(0.25, 0.32, 0.6, 24, 1, true);
  const neck = add(new THREE.Mesh(neckGeo, skinMat));
  neck.position.set(0, 3.95, 0.06);

  const profile = [
    [0.001, 0.0], [0.78, 0.0], [0.86, 0.35], [0.9, 0.9], [1.02, 1.6],
    [1.14, 2.3], [1.2, 2.9], [1.16, 3.35], [0.95, 3.7], [0.55, 3.92], [0.001, 4.0]
  ].map(([r, y]) => new THREE.Vector2(r, y));
  const torsoGeo = new THREE.LatheGeometry(profile, 40);
  torsoGeo.scale(1, 1, 0.62);
  torsoGeo.computeVertexNormals();
  const torso = add(new THREE.Mesh(torsoGeo, skinMat));

  const shGeo = new THREE.SphereGeometry(0.34, 24, 18);
  const shoulders = [];
  for (const s of [-1, 1]) {
    const sh = add(new THREE.Mesh(shGeo, skinMat));
    sh.position.set(1.12 * s, 3.5, 0);
    shoulders.push(sh);
  }

  const armLen = 2.6;
  const armRad = 0.24;
  const armGeo = new THREE.CapsuleGeometry(armRad, armLen, 12, 20);
  const up = new THREE.Vector3(0, 1, 0);
  for (const s of [-1, 1]) {
    const arm = add(new THREE.Mesh(armGeo, skinMat));
    const a = new THREE.Vector3(1.18 * s, 3.4, 0);
    const b = new THREE.Vector3(1.3 * s, 0.45, 0.05);
    const dir = b.clone().sub(a);
    const len = dir.length();
    arm.position.copy(a).add(b).multiplyScalar(0.5);
    arm.quaternion.setFromUnitVectors(up, dir.normalize());
    arm.scale.set(1, len / (armLen + 2 * armRad), 1);
  }

  function lungGeometry(innerDir) {
    const g = new THREE.SphereGeometry(1, 28, 20);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const side = Math.max(0, x * innerDir);
      const notch = 0.22 * side * Math.exp(-y * y * 2.5) * (1 - 0.35 * Math.abs(z));
      const px = x - innerDir * notch;
      const bulge = 1 + 0.08 * Math.exp(-y * y * 3) * (1 - Math.abs(x));
      const tp = 0.5 + 0.5 * THREE.MathUtils.smoothstep(-y, -1, 0.35);
      pos.setXYZ(i, px * tp - innerDir * -0.22 * (1 - tp), Math.max(y, -0.78 - 0.18 * x * -innerDir), z * bulge * tp);
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
    return g;
  }

  const baseLungScale = [0.48, 0.95, 0.38];
  const lungs = [];
  for (const s of [-1, 1]) {
    const m = add(new THREE.Mesh(lungGeometry(-s), lungMat));
    m.position.set(0.52 * s, 2.3, 0.02);
    m.scale.set(baseLungScale[0], baseLungScale[1], baseLungScale[2]);
    m.userData.side = s;
    m.castShadow = false;
    lungs.push(m);
  }

  const mouth = new THREE.Vector3(0, 4.05, 0.75);
  const lungCentre = new THREE.Vector3(0, 2.2, 0);
  const airway = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.5, 0.0),
    new THREE.Vector3(0, 3.05, 0.02),
    new THREE.Vector3(0, 3.6, 0.14),
    new THREE.Vector3(0, 3.95, 0.42),
    new THREE.Vector3(0, 4.05, 0.68)
  ]);
  const tube = add(new THREE.Mesh(new THREE.TubeGeometry(airway, 32, 0.075, 12, false), tubeMat));
  tube.castShadow = false;
  for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 2.52, 0), new THREE.Vector3(0.18 * s, 2.38, 0), new THREE.Vector3(0.48 * s, 2.2, 0)]);
    add(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.06, 10, false), tubeMat)).castShadow = false;
  }

  function set({ breath = 0, lungGlow = 0 } = {}) {
    const b = THREE.MathUtils.clamp(Number(breath) || 0, 0, 1);
    const glow = THREE.MathUtils.clamp(Number(lungGlow) || 0, 0, 1);
    const bs = 1 + 0.16 * b;
    for (const l of lungs) {
      l.scale.set(baseLungScale[0] * bs, baseLungScale[1] * bs, baseLungScale[2] * bs);
      l.position.y = 2.3 + 0.06 * b;
    }
    torso.scale.set(1 + 0.055 * b, 1 + 0.01 * b, 1 + 0.045 * b);
    for (const sh of shoulders) {
      sh.position.x = Math.sign(sh.position.x) * (1.12 + 0.055 * b);
    }
    lungMat.emissiveIntensity = glow * 0.3;
  }

  set();
  return { root, set, mouth, lungCentre };
}
