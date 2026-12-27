import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeCar } from './car.js';

// ---- TROQUE AQUI: textos e cores (textos tirados do site da Camasso) ----
const CONFIG = {
  headline: '<em>Outsourcing</em><br>Você usa, a Camasso cuida do resto.',
  accent: '#0fb34b',
  status1: 'Manutenção preventiva<br>e corretiva',
  status2: 'Substituição<br>de peças',
  client: 'Sua empresa',
};

const $ = id => document.getElementById(id);
const stage = $('stage'), canvas = $('c');
document.documentElement.style.setProperty('--accent', CONFIG.accent);
$('headline').innerHTML = CONFIG.headline;
$('t1').innerHTML = CONFIG.status1; $('t2').innerHTML = CONFIG.status2;
$('done').setAttribute('stroke', CONFIG.accent);
$('client').textContent = CONFIG.client;

// sorteio com semente: a cidade é igual em todo carregamento
let seed = 7;
const rnd = (a = 0, b = 1) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#e3eae7');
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
    store(x, z + 12);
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

// ---- carro e trajeto ----
const car = makeCar(renderer);
const SCALE = 2.2;
car.scale.setScalar(SCALE);
scene.add(car);

const CORNER_Z = -248, R = 9, STOP_X = -22;
const LEG1 = -CORNER_Z - R, ARC = R * Math.PI / 2, TOTAL = LEG1 + ARC + (-R - STOP_X);
// posição e direção a d metros da largada (d negativo = antes dela)
function path(d) {
  if (d <= LEG1) return { x: 0, z: -d, turn: 0 };
  if (d <= LEG1 + ARC) {
    const a = (d - LEG1) / R;
    return { x: -R + R * Math.cos(a), z: CORNER_Z + R - R * Math.sin(a), turn: a };
  }
  return { x: -R - (d - LEG1 - ARC), z: CORNER_Z, turn: Math.PI / 2 };
}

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
const L = Math.log;
const logH = curve([[0, L(25)], [.1, L(26)], [.34, L(38)], [.5, L(105)], [.62, L(150)], [.76, L(235)], [1, L(245)]]);
const elevation = curve([[0, 21], [.1, 24], [.22, 56], [.34, 90], [1, 90]]);   // 90 = vista de cima
const azimuth = curve([[0, 62], [.1, 72], [.34, 0], [1, 0]]);                  // 90 = lado direito do carro
const screenY = curve([[0, .13], [.1, .13], [.34, .08], [.6, .04], [1, -.02]]);
const travel = curve([[0, 0], [.1, 7], [.34, 40], [.5, 112], [.7, 205], [.9, TOTAL], [1, TOTAL]]);

let W = 1, H = 1;
function resize() {
  W = stage.clientWidth; H = stage.clientHeight;
  renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.updateProjectionMatrix();
}
const v = new THREE.Vector3();
const project = (x, z) => { v.set(x, .9, z).project(camera); return `${(v.x + 1) / 2 * W},${(1 - v.y) / 2 * H}`; };

function draw(p) {
  const d = travel(p), here = path(d);
  car.position.set(here.x, 0, here.z);
  car.rotation.y = here.turn;
  car.userData.wheels.forEach(w => w.rotation.x = -d / (.315 * SCALE));

  const dist = Math.exp(logH(p)), viewH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(15));
  const el = THREE.MathUtils.degToRad(elevation(p)), az = THREE.MathUtils.degToRad(azimuth(p));
  camera.up.set(-Math.sin(el) * Math.sin(az), Math.cos(el), -Math.sin(el) * Math.cos(az));
  // em tela estreita afasta a câmera para o carro caber
  const fit = dist * Math.max(1, 1.1 / camera.aspect) ** (el < 1.2 ? 1 : .5);
  const target = new THREE.Vector3(here.x, 1.2, here.z).addScaledVector(camera.up, screenY(p) * viewH);
  camera.position.set(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).multiplyScalar(fit).add(target);
  camera.lookAt(target);
  camera.updateMatrixWorld();

  const r = Math.max(24, viewH * Math.max(1, camera.aspect) * .62);
  sun.target.position.set(target.x, 0, target.z);
  sun.position.set(target.x + r * .85, r * .8, target.z + r * .7);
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

  // rota: percorrida (verde) e prevista (cinza)
  const rp = span(p, .75, .86);
  $('route').style.opacity = span(p, .73, .78);
  const line = (from, to) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) { const q = path(from + (to - from) * i / 60); pts.push(project(q.x, q.z)); }
    return pts.join(' ');
  };
  const nose = 1.95 * SCALE;
  $('done').setAttribute('points', line(d - 170, Math.max(d - 170, d - nose)));
  $('ahead').setAttribute('points', rp > 0 && d + nose < TOTAL ? line(d + nose, d + nose + (TOTAL - d - nose) * rp) : '');
  const [cx, cy] = project(STOP_X - 1, CORNER_Z - 19).split(',');
  Object.assign($('client').style, { left: cx + 'px', top: cy + 'px', opacity: span(p, .76, .82) });

  // painel
  const hud = $('hud');
  const tall = W < H;   // no celular o painel vai para a base do cartão
  hud.style.right = W * .142 + 'px';
  hud.style.top = tall ? 'auto' : H * .14 + W * .012 + 'px';
  hud.style.bottom = tall ? H * .095 + 'px' : 'auto';
  [...hud.children].forEach((el, i) => {
    const a = span(p, .75 + i * .022, .8 + i * .022);
    el.style.opacity = a; el.style.transform = `translateX(${(1 - a) * 40}px)`;
  });
  const done = d / TOTAL;
  $('pct').textContent = Math.round(done * 100);
  $('gauge').setAttribute('stroke-dasharray', `${done * 270} 360`);
  $('state').innerHTML = p < .9 ? 'A caminho' : 'No local';
  hud.querySelectorAll('.ico i').forEach((el, i) => el.style.opacity = span(p, .91 + i * .03, .94 + i * .03));
}

// ---- scroll ----
const capture = new URLSearchParams(location.search).has('capture');
const scrollP = () => clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
resize();
if (capture) {
  document.getElementById('track').style.height = '100vh';
  window.seek = draw;
  car.userData.onLogo = () => { draw(0); window.ready = true; };
} else {
  let cur = scrollP(), last = -1;
  addEventListener('resize', () => { resize(); last = -1; });
  car.userData.onLogo = () => { last = -1; };
  (function loop() {
    cur += (scrollP() - cur) * (matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : .1);
    if (Math.abs(cur - last) > 1e-5) draw(last = cur);
    requestAnimationFrame(loop);
  })();
}
