// Vídeo de 15 s: o carro chega, o técnico faz a manutenção e tudo volta a funcionar.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { makeCar } from './car.js';
import { makeCity } from './city.js';
import { makeRoom, ROOM, SHOTS } from './room.js';
import { loadPeople } from './people.js';
import { path, CORNER_Z, TOTAL } from './route.js';
import { span, curve } from './util.js';

const $ = id => document.getElementById(id), stage = $('stage'), canvas = $('c');
export const DURATION = 15;
// no celular: sombra menor e sem desfoque, para rodar liso
const light = matchMedia('(pointer: coarse)').matches && !location.search.includes('capture');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(); scene.background = new THREE.Color('#e3eae7');
const camera = new THREE.PerspectiveCamera(30, 16 / 9, .4, 2000);
const hemi = new THREE.HemisphereLight('#eef5ff', '#8fabd4', 2); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff2e2', 1.7);
sun.castShadow = true; sun.shadow.mapSize.setScalar(light ? 2048 : 4096); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
scene.add(sun, sun.target);

makeCity(scene, { skipStore: true });
let store;
const car = makeCar(renderer), SCALE = 2.2; car.scale.setScalar(SCALE); scene.add(car);

const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
const bokeh = new BokehPass(scene, camera, { focus: 6, aperture: .003, maxblur: .006 });
composer.addPass(new RenderPass(scene, camera)); composer.addPass(bokeh); composer.addPass(new OutputPass());

// externa: carro (0 a 4,2 s) e mergulho até a loja (4,2 a 6,1 s)
const L = Math.log, rad = THREE.MathUtils.degToRad;
const travel = curve([[0, 0], [1.1, 10], [2.3, 62], [3.4, 185], [4.3, TOTAL], [15, TOTAL]]);
const logD = curve([[0, L(23)], [1.1, L(25)], [2.3, L(75)], [3.4, L(140)], [4.2, L(125)], [5.6, L(30)], [6.2, L(28)]]);
const elev = curve([[0, 19], [1.1, 24], [2.2, 90], [4.2, 90], [5.6, 42], [6.2, 40]]);
const azim = curve([[0, 60], [1.1, 70], [2.2, 0], [15, 0]]);
// no vertical: afastamento e giro extras da parte externa, para carro e loja caberem na largura
const tallZoom = curve([[0, 1.05], [1.1, 1.05], [2.3, .75], [4.2, .8], [5.6, 1.62], [6.2, 1.6]]), tallTurn = curve([[0, -32], [1.1, -32], [2.2, 0], [15, 0]]);
// p = enquadramento vertical (celular): alvo, meia largura que precisa caber (m), elevação e giro
// internas: alvo (m, na loja), distância (m), elevação e giro; do início ao fim do plano
const cuts = [
  { t: SHOTS.printer, a: [[-2.45, 1.24, -1.05], 2.6, 11, 26], b: [[-2.4, 1.2, -1], 2.15, 8, 18], title: 'Impressoras',
    p: { at: [-2.42, 1.12, -1.1], w: .6, el: [11, 8], az: [16, 8] } },
  { t: SHOTS.totem, a: [[.95, .98, .1], 3.9, 13, 36], b: [[.98, 1.02, .1], 3.4, 17, 24], title: 'Totens de autoatendimento',
    p: { at: [.93, 1.05, .1], w: .84, el: [11, 13], az: [34, 24] } },
  { t: SHOTS.pdv, a: [[2.82, 1.27, -1.1], 2.6, 12, -30], b: [[2.85, 1.25, -1.05], 2.3, 14, -20], title: 'PDVs',
    p: { at: [2.82, 1.12, -1.12], w: .6, el: [10, 12], az: [-26, -18] } },
  { t: SHOTS.wall, a: [[-.62, 1.5, -3.4], 3.6, 4, 14], b: [[-.55, 1.56, -3.4], 2.95, 3, 6], title: 'Telas interativas',
    p: { at: [-.6, 1.3, -3.4], w: 1.16, el: [3, 3], az: [8, 3] } },
];
const v = new THREE.Vector3();
const project = (x, y, z) => { v.set(x, y, z).project(camera); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; };
let W = 1, H = 1, tall = false; // tall = tela em pé
function resize() { W = stage.clientWidth; H = stage.clientHeight; renderer.setSize(W, H, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(W, H); camera.aspect = W / H; tall = W / H < 1; camera.fov = tall ? 42 : 30; camera.updateProjectionMatrix(); stage.classList.toggle('tall', tall); }

function draw(t) {
  const d = travel(t), here = path(d);
  car.position.set(here.x, 0, here.z); car.rotation.y = here.turn;
  car.userData.wheels.forEach(w => w.rotation.x = -d / (.315 * SCALE));
  store.update(t);

  let target, dist, el, az, lift = 0;
  const i = cuts.findLastIndex(c => t >= c.t), cut = cuts[i];
  if (cut) {
    const end = cuts[i + 1]?.t ?? DURATION, k = (t - cut.t) / (end - cut.t), m = (a, b) => a + (b - a) * k;
    target = new THREE.Vector3(...cut.a[0].map((q, j) => m(q, cut.b[0][j]))).multiplyScalar(ROOM.s).add(new THREE.Vector3(ROOM.x, ROOM.y, ROOM.z));
    dist = m(cut.a[1], cut.b[1]) * ROOM.s * Math.max(1, 1.7 / camera.aspect); el = m(cut.a[2], cut.b[2]); az = m(cut.a[3], cut.b[3]);
    if (tall) {
      const p = cut.p; target.set(...p.at).multiplyScalar(ROOM.s).add(new THREE.Vector3(ROOM.x, ROOM.y, ROOM.z));
      dist = p.w * m(1.1, 1) / (Math.tan(rad(21)) * Math.min(camera.aspect, .62)) * ROOM.s; el = m(...p.el); az = m(...p.az);
    }
  } else {
    const go = span(t, 4, 5.5);
    target = new THREE.Vector3(here.x, 1.2, here.z).lerp(new THREE.Vector3(ROOM.x, 1.8, ROOM.z - 1.5), go);
    dist = Math.exp(logD(t)); el = elev(t); az = azim(t); lift = (1 - span(t, 1, 2.2)) * .11;
    if (tall) { dist *= tallZoom(t) * .55 / Math.min(camera.aspect, .75); az += tallTurn(t); }
    else dist *= Math.max(1, 1.7 / camera.aspect);
  }
  const e = rad(el), a = rad(az);
  camera.up.set(-Math.sin(e) * Math.sin(a), Math.cos(e), -Math.sin(e) * Math.cos(a));
  target.addScaledVector(camera.up, lift * 2 * dist * Math.tan(rad(camera.fov / 2)));
  camera.position.set(Math.cos(e) * Math.sin(a), Math.sin(e), Math.cos(e) * Math.cos(a)).multiplyScalar(dist).add(target);
  camera.lookAt(target); camera.updateMatrixWorld();

  const r = cut ? 9 : Math.max(20, dist * .62);
  sun.target.position.copy(target);
  if (cut) sun.position.set(target.x + r * .75, target.y + r * .95, target.z + r * 1.15);
  else sun.position.set(target.x + r * .85, r * .8 + (r * .5) * span(t, 4.2, 5.6), target.z + r * .7);
  Object.assign(sun.shadow.camera, { left: -r * 1.3, right: r * 1.3, top: r * 1.3, bottom: -r * 1.3, near: .5, far: r * 5 });
  sun.shadow.camera.updateProjectionMatrix();
  // dentro da loja o sol é mais suave, para não estourar os brancos
  const inside = span(t, 4.8, 5.8); sun.intensity = 1.7 + .25 * inside; hemi.intensity = 2 - .55 * inside;
  // dentro da loja, o fundo fica desfocado como numa câmera de verdade
  if (cut && !light) { Object.assign(bokeh.uniforms.focus, { value: dist }); bokeh.uniforms.aperture.value = .0032; bokeh.uniforms.maxblur.value = .006; composer.render(); }
  else renderer.render(scene, camera);

  // textos
  const o = span(t, .9, 1.5);
  $('headline').style.opacity = 1 - o; $('headline').style.transform = `translateY(${-o * H * .12}px)`;
  const pts = []; for (let k = 0; k <= 60; k++) { const q = path(d - 170 + (170 - 1.95 * SCALE) * k / 60); pts.push(project(q.x, .9, q.z).join(',')); }
  $('done').setAttribute('points', pts.join(' ')); $('route').style.opacity = span(t, 2, 2.5) * (1 - span(t, 4.2, 4.7));
  const [cx, cy] = project(ROOM.x, 6, ROOM.z);
  Object.assign($('client').style, { left: cx + 'px', top: cy + 'px', opacity: span(t, 2.7, 3.1) * (1 - span(t, 4.25, 4.6)) });
  const show = cut?.title ? span(t, cut.t + .08, cut.t + .35) : 0;
  $('cap').style.opacity = show; $('cap').style.transform = `translateX(${(show - 1) * W * .02}px)`;
  if (cut?.title) $('capt').textContent = cut.title;
}

resize();
const start = () => {
  if (new URLSearchParams(location.search).has('capture')) { window.seek = draw; window.store = store; draw(0); window.ready = true; return; }
  addEventListener('resize', resize);
  const t0 = performance.now(); (function loop() { draw(((performance.now() - t0) / 1000) % DURATION); requestAnimationFrame(loop); })();
};
const logo = new Promise(ok => { car.userData.onLogo = ok; });
Promise.all([loadPeople(), logo, document.fonts.ready]).then(([people]) => { store = makeRoom(scene, renderer, people); setTimeout(start, 50); });
