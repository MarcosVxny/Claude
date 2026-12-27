import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// ---- TROQUE AQUI: textos e cores ----
const CONFIG = {
  headline: 'Cada rua percorrida<br>com prova. <em>Porque serviço<br>deve ser verificado.</em>',
  accent: '#ff6a13',
  cabColor: '#f7f8fa',
  hopperColor: '#3c434c',
  status1: 'Vassoura<br>acionada',
  status2: 'Água<br>acionada',
  lat: -23.5505, lon: -46.6333,
  topSpeed: 16,
};

const $ = id => document.getElementById(id);
const stage = $('stage'), canvas = $('c');
document.documentElement.style.setProperty('--accent', CONFIG.accent);
$('headline').innerHTML = CONFIG.headline;
$('t1').innerHTML = CONFIG.status1; $('t2').innerHTML = CONFIG.status2;
$('done').setAttribute('stroke', CONFIG.accent);
$('pin').querySelector('circle').setAttribute('fill', CONFIG.accent);

// sorteio com semente: a cidade é igual em todo carregamento
let seed = 7;
const rnd = (a = 0, b = 1) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#dde3eb');
const camera = new THREE.PerspectiveCamera(30, 16 / 9, 1, 2000);
camera.up.set(0, 0, -1);

scene.add(new THREE.HemisphereLight('#eef5ff', '#8fabd4', 2.0));
const sun = new THREE.DirectionalLight('#fff2e2', 1.7);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.05;
scene.add(sun, sun.target);

const mat = (color, rough = 0.95) => new THREE.MeshStandardMaterial({ color, roughness: rough });
const M = { ground: mat('#e3e7ed'), walk: mat('#eaedf2'), white: mat('#f3f5f8'), paint: mat('#ffffff'),
  cab: mat(CONFIG.cabColor, 0.45), hopper: mat(CONFIG.hopperColor, 0.6), dark: mat('#22272e', 0.7),
  glass: mat('#4a5663', 0.15), amber: new THREE.MeshStandardMaterial({ color: '#ffb020', emissive: '#ff9a00', emissiveIntensity: 0.6 }) };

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
const COL = 44, ROW = 62;
for (let i = -6; i <= 5; i++) for (let j = -9; j <= 4; j++) {
  const x = i * COL + COL / 2, z = j * ROW + ROW / 2;
  slab(x, z, 27, 48);
  const kind = (i === -1 && (j === -2 || j === -3)) ? .1 : rnd();
  if (kind < .2) park(x, z, 21, 42);
  else {
    const n = kind < .65 ? 3 : 2, each = 44 / n;
    for (let k = 0; k < n; k++) building(x + rnd(-1.5, 1.5), z - 22 + each * (k + .5), rnd(17, 22), each - rnd(2.5, 5));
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

// ---- caminhão (frente aponta para -z) ----
const truck = new THREE.Group();
function part(w, h, d, x, y, z, material, r = .15) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), material);
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; truck.add(m); return m;
}
part(2.3, 1.1, 1.8, 0, 1.35, -4.7, M.cab, .5);                 // capô
part(2.7, 2.2, 2.3, 0, 1.9, -2.75, M.cab, .45);                // cabine
part(2.3, .9, .7, 0, 2.55, -3.75, M.glass, .3).rotation.x = .5; // para-brisa
part(1.1, .14, .5, 0, 3.05, -2.6, M.dark); part(.85, .1, .3, 0, 3.12, -2.6, M.amber);
for (const x of [-1, -.5, 0, .5, 1]) part(.13, .12, .25, x, 3.05, -3.25, M.amber);
for (const s of [-1, 1]) { part(.6, .1, .1, s * 1.65, 2.2, -3.5, M.dark); part(.15, .5, .35, s * 1.95, 2.2, -3.5, M.cab); }
part(2.2, .7, 9.4, 0, .9, -.4, M.dark);                        // chassi
for (let k = 0; k < 4; k++) part(2.4, .25, .14, 0, 1.5, -1.3 + k * .28, M.dark);
part(2.85, 1.7, 3.4, 0, 2.05, 1.6, M.cab, .3);                 // reservatório
part(1.5, .1, .42, 0, 2.92, .5, M.dark, .2); part(1.5, .1, .42, 0, 2.92, 2.5, M.dark, .2);
part(2.75, 1.2, 2.3, 0, 1.8, 4.5, M.hopper, .18);              // caçamba
const roller = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, 2.2, 20), M.dark);
roller.rotation.z = Math.PI / 2; roller.position.set(0, 2.5, 3.85); roller.castShadow = true; truck.add(roller);
for (const x of [-.8, .8]) part(.3, .15, .15, x, 2.2, 5.66, M.amber);
for (const s of [-1, 1]) for (const z of [-4.5, .3, 4.2]) {
  const w = new THREE.Mesh(new THREE.CylinderGeometry(.62, .62, .5, 24), M.dark);
  w.rotation.z = Math.PI / 2; w.position.set(s * 1.25, .62, z); w.castShadow = true; truck.add(w);
}
const brooms = [-1, 1].map(s => {
  const g = new THREE.Group(); g.position.set(s * 1.55, .2, -.9);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(.55, .8, .28, 20), M.dark));
  for (let i = 0; i < 16; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(.5, .05, .07), M.hopper), a = i / 16 * Math.PI * 2;
    b.position.set(Math.cos(a) * .9, -.05, Math.sin(a) * .9); b.rotation.y = -a + .5; g.add(b);
  }
  truck.add(g); return g;
});
scene.add(truck);

// ---- linha do tempo (p vai de 0 a 1) ----
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);
const span = (p, a, b) => smooth(clamp((p - a) / (b - a)));
// interpolação monotônica (sem tranco nos pontos-chave)
function curve(keys) {
  const n = keys.length, s = [], m = [];
  for (let i = 0; i < n - 1; i++) s[i] = (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0]);
  for (let i = 0; i < n; i++) m[i] = i === 0 || i === n - 1 || s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]);
  return p => {
    if (p <= keys[0][0]) return keys[0][1];
    if (p >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0; while (p > keys[i + 1][0]) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (p - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return keys[i][1] * (2 * t3 - 3 * t2 + 1) + m[i] * h * (t3 - 2 * t2 + t) + keys[i + 1][1] * (-2 * t3 + 3 * t2) + m[i + 1] * h * (t3 - t2);
  };
}
const logH = curve([[0, Math.log(30)], [.24, Math.log(33)], [.38, Math.log(68)], [.5, Math.log(120)], [.62, Math.log(150)], [.76, Math.log(270)], [1, Math.log(285)]]);
const screenY = curve([[0, 1.15], [.06, .95], [.2, .12], [.34, .08], [.5, .07], [1, -.03]]); // posição do caminhão abaixo do centro (fração da tela)
const travel = curve([[0, 0], [.2, 14], [.5, 110], [.75, 190], [1, 245]]);

let W = 1, H = 1;
function resize() {
  W = stage.clientWidth; H = stage.clientHeight;
  renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.updateProjectionMatrix();
}
const v = new THREE.Vector3();
const project = (x, z) => { v.set(x, .4, z).project(camera); return `${(v.x + 1) / 2 * W},${(1 - v.y) / 2 * H}`; };

function draw(p) {
  const d = travel(p), tz = -d;
  truck.position.set(0, 0, tz);
  brooms.forEach((b, i) => b.rotation.y = d * 1.4 * (i ? -1 : 1));

  const height = Math.exp(logH(p)), viewH = 2 * height * Math.tan(THREE.MathUtils.degToRad(15));
  const cz = tz - screenY(p) * viewH;
  camera.position.set(0, height, cz); camera.lookAt(0, 0, cz);
  camera.updateMatrixWorld();

  const r = Math.max(22, viewH * Math.max(1, camera.aspect) * .62);
  sun.target.position.set(0, 0, cz);
  sun.position.set(r * .85, r * .8, cz + r * .7);
  Object.assign(sun.shadow.camera, { left: -r * 1.3, right: r * 1.3, top: r * 1.3, bottom: -r * 1.3, near: 1, far: r * 4 });
  sun.shadow.camera.updateProjectionMatrix();
  renderer.render(scene, camera);

  // título sobe e some
  const out = span(p, .07, .2);
  $('headline').style.transform = `translateY(${-out * H * .55}px)`;
  $('headline').style.opacity = 1 - span(p, .13, .2);

  // cena encolhe e vira cartão
  const c = span(p, .63, .76), ix = c * W * .13, it = c * H * .14, ib = c * H * .08;
  $('card').style.clipPath = `inset(${it}px ${ix}px ${ib}px ${ix}px round ${c * 18}px)`;
  Object.assign($('shadow').style, { left: ix + 'px', right: ix + 'px', top: it + 'px', bottom: ib + 'px', opacity: c, borderRadius: c * 18 + 'px' });

  // rota: percorrida (cor) e prevista (cinza)
  const rp = span(p, .76, .9);
  $('route').style.opacity = span(p, .74, .8);
  const past = [project(0, tz + 160), project(0, tz + 5.8)];
  $('done').setAttribute('points', past.join(' '));
  const end = -245; // trecho previsto a partir da posição final
  const way = [[0, tz - 5.8], [0, end - 34], [-44, end - 34], [-44, end + 30], [-88, end + 30]];
  const lens = way.slice(1).map((q, i) => Math.hypot(q[0] - way[i][0], q[1] - way[i][1]));
  let left = lens.reduce((a, b) => a + b, 0) * rp;
  const pts = [project(...way[0])];
  for (let i = 0; i < lens.length && left > 0; i++) {
    const t = Math.min(1, left / lens[i]); left -= lens[i];
    pts.push(project(way[i][0] + (way[i + 1][0] - way[i][0]) * t, way[i][1] + (way[i + 1][1] - way[i][1]) * t));
  }
  $('ahead').setAttribute('points', rp > 0 ? pts.join(' ') : '');
  const [px, py] = project(0, tz + viewH * .2).split(',');
  $('pin').setAttribute('transform', `translate(${px},${py})`);

  // painel
  const hud = $('hud');
  hud.style.right = W * .13 + W * .012 + 'px'; hud.style.top = H * .14 + W * .012 + 'px';
  [...hud.children].forEach((el, i) => {
    const a = span(p, .75 + i * .022, .8 + i * .022);
    el.style.opacity = a; el.style.transform = `translateX(${(1 - a) * 40}px)`;
  });
  const sp = Math.round(CONFIG.topSpeed * span(p, .78, .96));
  $('speed').textContent = sp;
  $('gauge').setAttribute('stroke-dasharray', `${sp / 30 * 270} 360`);
  $('gps').textContent = `${(CONFIG.lat + d * 9e-6).toFixed(4)}  ${CONFIG.lon.toFixed(4)}`;
  hud.querySelectorAll('.ico i').forEach((el, i) => el.style.opacity = span(p, .86 + i * .05, .89 + i * .05));
}

// ---- scroll ----
const capture = new URLSearchParams(location.search).has('capture');
const scrollP = () => clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
resize();
if (capture) {
  document.getElementById('track').style.height = '100vh';
  window.seek = draw;
  draw(0);
  window.ready = true;
} else {
  let cur = scrollP(), last = -1;
  addEventListener('resize', () => { resize(); last = -1; });
  (function loop() {
    cur += (scrollP() - cur) * (matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : .1);
    if (Math.abs(cur - last) > 1e-5) draw(last = cur);
    requestAnimationFrame(loop);
  })();
}
