import * as THREE from 'three';
import { makeCar } from './car.js';
import { makeCity } from './city.js';
import { path, CORNER_Z, STOP_X, TOTAL } from './route.js';
import { clamp, span, curve } from './util.js';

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

makeCity(scene);

// ---- carro ----
const car = makeCar(renderer);
const SCALE = 2.2;
car.scale.setScalar(SCALE);
scene.add(car);

// ---- linha do tempo (p vai de 0 a 1) ----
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
