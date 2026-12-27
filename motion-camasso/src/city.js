import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Cidade branca. skipStore: deixa o lote do cliente vazio (o vídeo de manutenção monta a loja por dentro).
export function makeCity(scene, { skipStore = false } = {}) {
// sorteio com semente: a cidade é igual em todo carregamento
let seed = 7;
const rnd = (a = 0, b = 1) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);

const mat = (color, rough = 0.95) => new THREE.MeshStandardMaterial({ color, roughness: rough });
const M = { ground: mat('#e4ebe8'), walk: mat('#ecf1ef'), white: mat('#f5f8f6'), paint: mat('#ffffff'),
  green: mat('#0fb34b', 0.6), dark: mat('#0a2a2a', 0.5) };

// ---- cidade (instâncias) ----
const buckets = new Map();
function put(geo, material, x, y, z, sx, sy, sz) {
  const k = geo.uuid + material.uuid;
  if (!buckets.has(k)) buckets.set(k, { geo, material, list: [] });
  buckets.get(k).list.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz)));
}
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(.5, .5, 1, 24), ball = new THREE.SphereGeometry(.5, 16, 12);
const slabs = new Map();
function slab(x, z, w, d) {
  const k = `${w},${d}`;
  if (!slabs.has(k)) slabs.set(k, new RoundedBoxGeometry(w, .8, d, 4, .39));
  const r = 3.5, s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -d / 2); s.lineTo(w / 2 - r, -d / 2); s.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
  s.lineTo(w / 2, d / 2 - r); s.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2); s.lineTo(-w / 2 + r, d / 2);
  s.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r); s.lineTo(-w / 2, -d / 2 + r); s.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);
  const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }), M.walk);
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.receiveShadow = true; scene.add(m);
}
function building(x, z, w, d) {
  const h = rnd(4, 11.5);
  put(box, M.white, x, h / 2, z, w, h, d);
  for (const s of [-1, 1]) {
    put(box, M.white, x + s * (w / 2 - .25), h + .3, z, .5, .6, d);
    put(box, M.white, x, h + .3, z + s * (d / 2 - .25), w, .6, .5);
  }
  for (let y = 1.4; y < h - .6; y += 1.5) for (const s of [-1, 1]) {
    for (let u = -d / 2 + 1.2; u < d / 2 - .8; u += 1.8) put(box, M.walk, x + s * w / 2, y, z + u, .16, .8, 1);
  }
  if (rnd() < .5) put(cyl, M.white, x + rnd(-2, 2), h + .7, z + rnd(-2, 2), 4, 1.4, 4);
  else put(box, M.white, x + rnd(-3, 3), h + .6, z + rnd(-3, 3), rnd(2, 4), 1.2, rnd(2, 4));
}
function park(x, z, w, d) {
  for (let i = 0; i < 46; i++) {
    const px = x + rnd(-w / 2, w / 2), pz = z + rnd(-d / 2, d / 2), s = rnd(1, 2.6), h = rnd(2.2, 4.5);
    put(cyl, M.white, px, h / 2, pz, .22, h, .22);
    put(ball, M.white, px, h, pz, s, s, s);
  }
}
const COL = 44, ROW = 62, STORE_J = -5;
function store(x, z) {
  put(box, M.white, x, 2.4, z, 20, 4.8, 17);
  put(box, M.green, x, 4.95, z, 20.4, .5, 17.4);
  put(box, M.white, x, 5.3, z, 18.6, .5, 15.6);
  put(box, M.green, x, 3.1, z + 9.6, 9, .35, 2.6);
  put(box, M.dark, x, 1.5, z + 8.55, 7, 2.8, .2);
}
for (let i = -6; i <= 5; i++) for (let j = -9; j <= 4; j++) {
  const x = i * COL + COL / 2, z = j * ROW + ROW / 2;
  slab(x, z, 27, 48);
  if (i === 0 && j >= -1 && j <= 1) {                 // estacionamento: deixa a câmera lateral livre
    for (let u = -18; u <= 18; u += 4) put(box, M.paint, x - 6, .33, z + u, 9, .04, .16);
  } else if (i === -1 && j === STORE_J) {
    if (!skipStore) store(x, z + 12);
  } else {
    const kind = rnd();
    if (kind < .2) park(x, z, 21, 42);
    else {
      const n = kind < .65 ? 3 : 2, each = 44 / n;
      for (let k = 0; k < n; k++) building(x + rnd(-1.5, 1.5), z - 22 + each * (k + .5), rnd(17, 22), each - rnd(2.5, 5));
    }
  }
  // faixas de pedestre
  for (let s = -8; s <= 8; s += 2) {
    put(box, M.paint, i * COL + s * .9, .03, j * ROW + 4.6, .9, .04, 3.6);
    put(box, M.paint, i * COL + s * .9, .03, j * ROW - 4.6, .9, .04, 3.6);
  }
}
for (let i = -6; i <= 6; i++) for (let z = -560; z < 320; z += 9) {
  if (Math.abs((((z % ROW) + ROW) % ROW) - ROW / 2) > ROW / 2 - 9) continue;
  for (const o of [-3.6, 3.6]) put(box, M.paint, i * COL + o, .03, z, .18, .04, 3.5);
}
for (const { geo, material, list } of buckets.values()) {
  const im = new THREE.InstancedMesh(geo, material, list.length);
  list.forEach((m, i) => im.setMatrixAt(i, m));
  im.castShadow = material !== M.paint; im.receiveShadow = true; im.frustumCulled = false;
  scene.add(im);
}
const ground = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), M.ground);
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
}
