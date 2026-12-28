// Empresa do cliente por dentro: teto retrátil, equipamentos, técnico e cliente. Espaço local em metros.
import * as THREE from 'three';
import { canvasTexture, makeKit, makePrinter, makeTotem, makePDV, makeWallScreen } from './products.js';
import { makePerson } from './people.js';
import { span, clamp } from './util.js';

export const ROOM = { x: -22, y: .3, z: -267, s: 2.2 };
// cortes do vídeo, em segundos
export const SHOTS = { printer: 6.1, totem: 7.9, pdv: 9.5, wall: 11, client: 12.2 };

const noise = () => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
const woodTexture = () => { const r = noise(); return canvasTexture(1024, 512, (g, w, h) => {
  g.fillStyle = '#b98f63'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 420; i++) { const y = r() * h, a = 3 + r() * 9; g.strokeStyle = `rgba(${r() > .5 ? '92,60,34' : '222,184,138'},${.05 + r() * .16})`; g.lineWidth = .6 + r() * 2.4; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x / 170 + y / 60) * a); g.stroke(); }
}); };
const floorTexture = () => { const r = noise(), t = canvasTexture(1024, 1024, (g, w, h) => {
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const v = 196 + r() * 7; g.fillStyle = `rgb(${v},${v + 3},${v})`; g.fillRect(i * 512, j * 512, 512, 512); }
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '110,120,115'},${r() * .16})`; g.beginPath(); g.arc(r() * w, r() * h, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = '#a3ada7'; g.lineWidth = 4; for (const q of [0, 512]) { g.strokeRect(q, -9, 512, h + 18); g.strokeRect(-9, q, w + 18, 512); }
}); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4); return t; };
// folha comprida que sobe do vaso e cai na ponta
const leafGeometry = (len, out) => { const g = new THREE.PlaneGeometry(1, 1, 4, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getY(i) + .5, s = p.getX(i), w = .085 * Math.sin(Math.PI * Math.min(1, u * .93 + .07)) ** .8; p.setXYZ(i, s * w * 2, len * (u - out * u * u * .9), out * len * u * (.6 + u) + Math.abs(s) * w * .9); } g.computeVertexNormals(); return g; };

export function makeRoom(scene, renderer, people) {
  const kit = makeKit(renderer), { add, rbox, std, mats, cylX } = kit;
  const room = new THREE.Group(); room.position.set(ROOM.x, ROOM.y, ROOM.z); room.scale.setScalar(ROOM.s); scene.add(room);
  const wall = std('#ecf2ef', .95, { envMapIntensity: .08 }), green = std('#0aa03f', .6, { envMapIntensity: .12 }), wood = std('#ffffff', .55, { envMapIntensity: .2, map: woodTexture() }), leaf = std('#2c7a45', .55, { envMapIntensity: .25, side: THREE.DoubleSide }), soil = std('#3b2d22', 1, { envMapIntensity: 0 }), glass = new THREE.MeshStandardMaterial({ color: '#cfe8e2', transparent: true, opacity: .16, roughness: .1 });
  const W = 9, D = 7.6, H = 2.5;
  const box = (w, h, d, x, y, z, m, r = .01) => add(room, rbox(w, h, d, r), m, x, y, z);

  box(W, .04, D, 0, 0, 0, std('#ffffff', .45, { envMapIntensity: .22, map: floorTexture() }));
  box(W, H, .14, 0, H / 2, -D / 2, wall); box(.14, H, D, -W / 2, H / 2, 0, wall); box(.14, H, D, W / 2, H / 2, 0, wall);
  box(W, .16, .015, 0, .45, -D / 2 + .08, green);
  // fachada de vidro
  for (const x of [-4.4, -1.1, 1.1, 4.4]) box(.09, H, .09, x, H / 2, D / 2, mats.dark);
  for (const [x, w] of [[-2.75, 3.2], [2.75, 3.2]]) { const g = box(w, H - .2, .03, x, H / 2, D / 2, glass); g.castShadow = false; }
  box(W, .22, .16, 0, H - .05, D / 2, green);
  // teto que recolhe para a esquerda
  const roof = new THREE.Group(); roof.position.set(-W / 2 - .1, H, 0); room.add(roof);
  add(roof, new THREE.BoxGeometry(W + .2, .1, D + .2), wall, W / 2 + .1, .06, 0);
  for (const z of [-1, 1]) add(roof, new THREE.BoxGeometry(W + .2, .22, .2), green, W / 2 + .1, .14, z * D / 2);
  for (const x of [0, W]) add(roof, new THREE.BoxGeometry(.2, .22, D + .2), green, x + .1, .14, 0);

  // móveis
  for (const [x, w] of [[-2.55, 1.5], [2.95, 1.5]]) { box(w, .9, .6, x, .45, -1, wall, .03); box(w + .08, .05, .68, x, .925, -1, wood, .015); box(w, .06, .61, x, .12, -1, green); }
  for (const [x, z] of [[-4, -3.2], [4, -3.2], [-3.9, 2.9]]) {
    add(room, new THREE.CylinderGeometry(.2, .15, .4, 28), wall, x, .22, z);
    add(room, new THREE.CylinderGeometry(.185, .185, .01, 28), soil, x, .418, z);
    for (let i = 0; i < 26; i++) { const l = add(room, leafGeometry(.62 + .4 * ((i * 7) % 10) / 10, .1 + i * .021), leaf, x, .42, z); l.rotation.y = i * 2.4; }
  }

  const printer = makePrinter(kit); printer.scale.setScalar(1.55); printer.position.set(-2.22, .95, -.95); printer.rotation.y = .45; room.add(printer);
  const totem = makeTotem(kit); totem.position.set(1.25, .02, .1); totem.rotation.y = .3; totem.scale.setScalar(1.05); room.add(totem);
  const pdv = makePDV(kit); pdv.scale.setScalar(1.25); pdv.position.set(3.05, .95, -.92); pdv.rotation.y = -.3; room.add(pdv);
  const tv = makeWallScreen(kit); tv.position.set(-.35, 1.65, -D / 2 + .11); room.add(tv);
  // maleta de ferramentas
  const kitBox = new THREE.Group(); room.add(kitBox);
  add(kitBox, rbox(.4, .2, .2, .03), green, 0, .1, 0); add(kitBox, rbox(.41, .02, .21, .005), mats.dark, 0, .13, 0); add(kitBox, new THREE.TorusGeometry(.06, .012, 10, 24, Math.PI), mats.dark, 0, .2, 0);

  const tech = makePerson(kit, people.tech), client = makePerson(kit, people.client);
  room.add(tech, client);
  // chave de fenda
  const tool = new THREE.Group(); tech.userData.hand(0).add(tool);
  add(tool, new THREE.CylinderGeometry(.014, .017, .09, 16), mats.teal, 0, 0, 0); add(tool, new THREE.CylinderGeometry(.004, .004, .12, 10), mats.steel, 0, .1, 0);

  const at = (obj, x, y, z) => { obj.updateMatrix(); return new THREE.Vector3(x, y, z).applyMatrix4(obj.matrix).toArray(); };
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

  return {
    room, kit, tech, client,
    update(t) {
      roof.scale.x = Math.max(.001, 1 - span(t, 4.45, 5.55)); roof.visible = roof.scale.x > .002;
      const S = SHOTS, q = x => t - x;
      // impressora: rolo novo, tampa fecha, etiqueta sai
      const drop = span(t, S.printer - .1, S.printer + .5), close = span(t, S.printer + .55, S.printer + 1), out = clamp((t - S.printer - 1.05) / .7);
      const u = printer.userData;
      u.lid.rotation.x = -1.25 * (1 - close); u.roll.position.set(0, .125 + .12 * (1 - drop), -.03); u.label.userData.set(.21 * out);
      u.led.visible = close >= 1;
      totem.userData.screen.userData.on(t > S.totem + 1);
      pdv.userData.screen.userData.on(t > S.pdv + .55); pdv.userData.receipt.userData.set(.2 * clamp((t - S.pdv - .75) / .6));
      tv.userData.screen.userData.on(t > S.wall + .5);
      tool.visible = false;

      const T = tech.userData, C = client.userData, breathe = Math.sin(t * 2.4) * .008;
      const wink = c => Math.max(0, 1 - Math.abs(((t + c) % 2.7) - .12) / .09), blink = wink(0);
      client.position.set(-.55, .02, .7); client.rotation.y = -2.6; C.pose({ look: [.1, 0] });
      if (t < S.totem) {
        tech.position.set(-2.71, .02, -1.46); tech.rotation.y = .5;
        const edge = at(printer, -.085, .1 + .21 * (1 - close) + .1 * close, .1 * close + .02 * (1 - close));
        const rollL = at(printer, -.07, u.roll.position.y + .03, -.03), rollR = at(printer, .05, u.roll.position.y + .05, -.03);
        const rest = [-2.62, .985, -1.06], done = span(t, S.printer + 1.05, S.printer + 1.4);
        T.pose({
          right: { at: mix(mix(rollL, edge, close), rest, done), palm: mix([.9, -.6, 0], [0, -1, 0], close), grip: done > .5 ? 'flat' : 'hold' },
          left: { at: mix(rollR, at(printer, .05, .21, .1), close), palm: mix([-.9, -.6, 0], [0, -1, 0], close), grip: close > .5 ? 'flat' : 'hold' },
          lean: .27 + breathe, look: [.12, .4], gaze: [.05, .12], blink, joy: done * .35 });
      } else if (t < S.pdv) {
        tech.position.set(.5, .02, .22); tech.rotation.y = 1.35;
        const work = 1 - span(t, S.totem + .85, S.totem + 1.05), w = Math.sin(q(S.totem) * 16) * .012 * work;
        T.pose({ left: { at: at(totem, -.3, 1.24, -.1), palm: [.6, 0, -.8], grip: 'flat' }, right: { at: mix([.66, .93, .55], at(totem, -.4, .95 + w, .2), work), palm: [.3, -.8, -.5], grip: 'pinch' }, lean: .14 + breathe, look: [.05, .3 * work + .05], gaze: [0, .1 * work], blink, joy: (1 - work) * .5 });
        tool.visible = work > .5;
      } else if (t < S.wall) {
        tech.position.set(2.52, .02, -1.5); tech.rotation.y = .55;
        const rest = span(t, S.pdv + .6, S.pdv + .85), tap = Math.abs(Math.sin(q(S.pdv) * 5.2)) * .05 * (1 - rest);
        T.pose({ right: { at: at(pdv, -.21, .3, -.05), palm: [1, 0, .2], grip: 'flat' }, left: { at: mix(at(pdv, -.06 + tap, .36 + tap * .4, .06), [2.98, .97, -.78], rest), palm: [-.2, -1, -.3], grip: 'point' }, lean: .18 + breathe, look: [.2, .38], gaze: [.05, .1], blink, joy: rest * .4 });
      } else if (t < S.client) {
        tech.position.set(-1.38, .02, -3.2); tech.rotation.y = 2.3;
        const k = span(t, S.wall + .2, S.wall + .5) * (1 - span(t, S.wall + .55, S.wall + .85));
        T.pose({ left: { at: mix([-1.1, 1.38, -3.4], [-.98, 1.5, -3.64], k), palm: [.2, -.7, -.7], grip: 'point' }, lean: .03 + breathe, look: [-.1, -.05], blink, joy: .3 });
      } else {
        // aperto de mãos e joinha
        const k = q(S.client), shake = Math.sin(k * 11) * .022 * (1 - span(t, S.client + .8, S.client + 1));
        const meet = (x, z) => [-1.5 + x, 1.08 + shake, -1.47 + z], happy = span(t, S.client - .3, S.client + .4);
        tech.position.set(-1.79, .02, -1.72); tech.rotation.y = .7;
        client.position.set(-1.22, .02, -1.66); client.rotation.y = -.6;
        const up = span(t, S.client + .15, S.client + .5);
        T.pose({ right: { at: meet(.01, .022), fingers: [1, 0, .1], palm: [.1, 0, -1], grip: 'shake' }, lean: .09 + breathe, look: [.02, .02], gaze: [.12, .05], tilt: -.04, joy: .75 * happy, blink });
        C.pose({ right: { at: meet(-.01, -.022), fingers: [-1, 0, .1], palm: [.1, 0, 1], grip: 'shake' }, left: { at: mix([-.95, .9, -1.48], [-.96, 1.24, -1.28], up), fingers: [-.25, .15, 1], palm: [-1, 0, -.25], grip: up > .3 ? 'thumb' : 'relax' }, look: [.3, -.02], tilt: .07 + Math.sin(k * 2) * .02, lean: .02 - breathe, joy: happy, brow: .5 * happy, blink: wink(.5) });
      }
      kitBox.position.set(...(t < S.totem ? [-3.05, .95, -.98] : t < S.pdv ? [.45, .02, .7] : t < S.wall ? [3.5, .95, -1] : [-2.5, .02, -2.6]));
      kitBox.rotation.y = .3;
    },
  };
}
