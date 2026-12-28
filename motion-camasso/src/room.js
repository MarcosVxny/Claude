// Empresa do cliente por dentro: teto retrátil, equipamentos, técnico e cliente. Espaço local em metros.
import * as THREE from 'three';
import { canvasTexture, makeKit, makePrinter, makeTotem, makePDV, makeWallScreen } from './products.js';
import { makePerson } from './people.js';
import { span, clamp, track } from './util.js';

export const ROOM = { x: -22, y: .3, z: -267, s: 2.2 };
// cortes do vídeo, em segundos
export const SHOTS = { printer: 6.1, totem: 8.1, pdv: 10, wall: 11.8 };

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

const TAP = SHOTS.wall + 1; // instante do toque na TV

export function makeRoom(scene, renderer, people) {
  const kit = makeKit(renderer), { add, rbox, std, mats, cylX } = kit;
  const room = new THREE.Group(); room.position.set(ROOM.x, ROOM.y, ROOM.z); room.scale.setScalar(ROOM.s); scene.add(room);
  const wall = std('#ecf2ef', .95, { envMapIntensity: .08 }), green = std('#0aa03f', .6, { envMapIntensity: .12 }), wood = std('#ffffff', .55, { envMapIntensity: .2, map: woodTexture() }), leaf = std('#2c7a45', .55, { envMapIntensity: .25, side: THREE.DoubleSide }), soil = std('#3b2d22', 1, { envMapIntensity: 0 }), glass = new THREE.MeshStandardMaterial({ color: '#cfe8e2', transparent: true, opacity: .16, roughness: .1 });
  const W = 9, D = 7.6, H = 2.5;
  const box = (w, h, d, x, y, z, m, r = .01, to = room) => add(to, rbox(w, h, d, r), m, x, y, z);

  box(W, .04, D, 0, 0, 0, std('#ffffff', .45, { envMapIntensity: .22, map: floorTexture() }));
  box(W, H, .14, 0, H / 2, -D / 2, wall); box(.14, H, D, -W / 2, H / 2, 0, wall); box(.14, H, D, W / 2, H / 2, 0, wall);
  box(W, .16, .015, 0, .45, -D / 2 + .08, green);
  // fachada de vidro
  const front = new THREE.Group(); room.add(front); // some nas cenas internas, para não ficar entre a câmera e o técnico
  for (const x of [-4.4, -1.1, 1.1, 4.4]) box(.09, H, .09, x, H / 2, D / 2, mats.dark, .01, front);
  for (const [x, w] of [[-2.75, 3.2], [2.75, 3.2]]) { const g = box(w, H - .2, .03, x, H / 2, D / 2, glass, .01, front); g.castShadow = false; }
  box(W, .22, .16, 0, H - .05, D / 2, green, .01, front);
  // continuação das paredes, só nas cenas internas: no vertical a câmera enxerga mais alto
  const inner = new THREE.Group(); room.add(inner);
  for (const [w, d, x, z] of [[W, .14, 0, -D / 2 + .008], [.14, D, -W / 2 + .008, 0], [.14, D, W / 2 - .008, 0]]) add(inner, new THREE.BoxGeometry(w, 6, d), wall, x, 3, z).castShadow = false;
  // teto que recolhe para a esquerda
  const roof = new THREE.Group(); roof.position.set(-W / 2 - .1, H, 0); room.add(roof);
  add(roof, new THREE.BoxGeometry(W + .2, .1, D + .2), wall, W / 2 + .1, .06, 0);
  for (const z of [-1, 1]) add(roof, new THREE.BoxGeometry(W + .2, .22, .2), green, W / 2 + .1, .14, z * D / 2);
  for (const x of [0, W]) add(roof, new THREE.BoxGeometry(.2, .22, D + .2), green, x + .1, .14, 0);

  // móveis
  const desks = new THREE.Group(); room.add(desks);
  for (const [x, w] of [[-2.1, 1.24], [2.9, 1.24]]) { box(w, .9, .6, x, .45, -1, wall, .03, desks); box(w + .08, .05, .68, x, .925, -1, wood, .015, desks); box(w, .06, .61, x, .12, -1, green, .01, desks); }
  for (const [x, z] of [[-4, -3.2], [4, -3.2], [-3.9, 2.9]]) {
    add(room, new THREE.CylinderGeometry(.2, .15, .4, 28), wall, x, .22, z);
    add(room, new THREE.CylinderGeometry(.185, .185, .01, 28), soil, x, .418, z);
    for (let i = 0; i < 26; i++) { const l = add(room, leafGeometry(.62 + .4 * ((i * 7) % 10) / 10, .1 + i * .021), leaf, x, .42, z); l.rotation.y = i * 2.4; }
  }

  const printer = makePrinter(kit); printer.scale.setScalar(1.55); printer.position.set(-2.3, .95, -.95); printer.rotation.y = .3; room.add(printer);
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

  // ponto e direção de uma peça, no espaço da sala: as mãos seguem a superfície dos equipamentos
  const chain = o => { const m = new THREE.Matrix4(); for (; o !== room; o = o.parent) { o.updateMatrix(); m.premultiply(o.matrix); } return m; };
  const at = (o, x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(chain(o)).toArray(), dir = (o, x, y, z) => new THREE.Vector3(x, y, z).transformDirection(chain(o)).toArray();
  const plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);

  // cada cena recebe os segundos desde o corte e devolve a pose do técnico, que trabalha sempre ao lado do equipamento
  const scenes = {
    printer(q) {
      tech.position.set(-2.93, .02, -.76); tech.rotation.y = 1.2;
      const { lid } = printer.userData, roll = at(printer, -.05, printer.userData.roll.position.y + .066, .0), along = dir(printer, 1, -.12, 0), down = dir(printer, 0, -1, 0);
      const up = [0, 1, 0], desk = [-2.58, .985, -.74], top = at(lid, -.06, .137, .16), face = dir(lid, 0, -1, 0), side = dir(lid, 1, 0, .15), label = at(printer, 0, .05, .24);
      return {
        right: { at: track(q, [[.5, roll], [.72, plus(roll, [-.16, .1, .06])], [1.1, desk]]), fingers: track(q, [[.5, along], [1.1, [.8, -.05, -.6]]]), out: track(q, [[.5, .45], [1.1, 2.2]]), palm: track(q, [[.5, down], [1.1, [0, -1, 0]]]), grip: ['cup', 'flat', span(q, .5, .9)], on: q < .8 ? [at(printer, 0, printer.userData.roll.position.y + .045, 0), dir(printer, 0, 1, 0)] : [[0, .951, 0], up] },
        left: { at: track(q, [[1.35, top], [1.6, plus(top, [-.06, .05, 0])], [1.85, plus(top, [-.03, 0, .02])]]), fingers: side, palm: face, grip: ['flat', 'cup', span(q, 1.3, 1.6) * .5], on: [at(lid, 0, .1026, 0), dir(lid, 0, 1, 0)] },
        look: track(q, [[.35, roll], [.75, top], [1.1, top], [1.4, label]]), lean: track(q, [[0, .35], [.45, .33], [1, .22], [1.7, .19]]), twist: track(q, [[.4, .22], [1, -.02]]), shift: track(q, [[.3, .02], [1.3, -.02]]), nod: Math.sin(span(q, 1.5, 1.95) * Math.PI) * .1,
      };
    },
    totem(q) {
      tech.position.set(.44, .02, .43); tech.rotation.y = 1.65;
      const { head } = totem.userData, turn = Math.sin(q * 11) * .5 * (1 - span(q, .6, .75)), into = dir(head, .9, .4, -.2);
      const screw = at(head, -.385, -.12, 0), button = at(head, -.25, -.03, .0215), press = dir(head, .35, .1, -.93), edge = at(head, -.415, .13, 0), away = dir(head, 0, 0, 1);
      return {
        right: { at: track(q, [[.62, plus(screw, into, -.165)], [.8, plus(screw, into, -.23)], [1.25, [.52, .9, .78]]]), fingers: track(q, [[.7, into], [1.2, [.4, -.88, .1]]]), palm: track(q, [[.7, dir(head, 0, -Math.cos(turn), -Math.sin(turn) - .3)], [1.2, [-.2, -.2, -1]]]), grip: 'pinch' },
        left: { at: track(q, [[.5, edge], [.7, at(head, -.46, .1, .13)], [.9, plus(button, away, .07)], [1.03, button], [1.14, button], [1.28, plus(button, away, .05)], [1.5, at(head, -.47, .1, .13)], [1.8, plus(edge, [-.05, .03, 0])]]), fingers: track(q, [[.55, dir(head, .1, .9, -.4)], [.88, press], [1.3, press], [1.75, dir(head, .3, .8, -.4)]]), palm: track(q, [[.55, dir(head, 1, 0, 0)], [.88, dir(head, .1, -.8, -.4)], [1.3, dir(head, .1, -.8, -.4)], [1.75, dir(head, 1, -.2, 0)]]), grip: ['flat', 'point', span(q, .55, .85) * (1 - span(q, 1.3, 1.6))], out: track(q, [[.5, .45], [.9, 1.2], [1.3, 1.2], [1.7, .5]]), on: q < .6 || q > 1.6 ? [at(head, -.38, 0, 0), dir(head, -1, 0, 0)] : undefined },
        look: track(q, [[.5, screw], [.85, button], [1.2, button], [1.5, at(head, 0, .05, 0)]]), lean: track(q, [[.5, .19], [.95, .24], [1.2, .24], [1.8, .08]]), twist: track(q, [[.5, -.1], [.95, -.34], [1.2, -.34], [1.8, -.05]]), shift: track(q, [[.4, -.02], [1.2, .02]]), nod: Math.sin(span(q, 1.35, 1.8) * Math.PI) * .1, tool: true,
      };
    },
    pdv(q) {
      tech.position.set(3.76, .02, -.76); tech.rotation.y = -1.2;
      const { head } = pdv.userData, press = dir(head, -.62, .1, -.78), away = dir(head, .15, 0, 1), a = at(head, .1, .045, .0135), b = at(head, .115, -.055, .0135), out = (p, k) => plus(p, away, k), tap = k => ({ 0: out(a, .07), 1: a, 2: out(a, .05), 3: b, 4: out(b, .09) })[k];
      return {
        left: { at: track(q, [[0, tap(0)], [.2, tap(0)], [.4, tap(1)], [.5, tap(1)], [.66, tap(2)], [.86, tap(3)], [.96, tap(3)], [1.15, tap(4)], [1.35, [3.4, 1.12, -.66]], [1.65, [3.4, .985, -.76]]]), fingers: track(q, [[1.1, press], [1.6, [-.8, -.05, -.6]]]), palm: track(q, [[1.1, [-.3, -.9, .1]], [1.6, [0, -1, 0]]]), grip: ['point', 'flat', span(q, 1.05, 1.5)], out: track(q, [[1.1, .6], [1.6, 2.2]]), on: q > 1.2 ? [[0, .951, 0], [0, 1, 0]] : undefined },
        right: { at: [3.44, .985, -1.1], fingers: [-1, -.05, -.1], palm: [0, -1, 0], grip: 'flat', on: [[0, .951, 0], [0, 1, 0]] },
        look: track(q, [[.5, a], [.8, b], [1, b], [1.35, at(pdv, 0, .2, .08)]]), lean: track(q, [[.4, .25], [.6, .22], [.9, .24], [1.6, .12]]), twist: track(q, [[.9, -.36], [1.6, -.08]]), shift: track(q, [[.5, .02], [1.4, -.02]]), nod: Math.sin(span(q, 1.3, 1.75) * Math.PI) * .1,
      };
    },
    wall(q) {
      // toca na tela, ela volta a funcionar, e ele abaixa a mão
      tech.position.set(-1.42, .02, -3.16); tech.rotation.y = 2.75;
      const hit = TAP - SHOTS.wall, spot = [-.95, 1.52, -3.6625], press = [.72, .12, -.68];
      return {
        right: { at: track(q, [[0, [-1.08, 1.27, -3.44]], [hit - .28, plus(spot, [-.05, -.02, .08])], [hit - .02, spot], [hit + .16, spot], [hit + .4, plus(spot, [-.07, -.04, .12])], [hit + 1.1, [-1.2, .93, -3.3]]]), fingers: track(q, [[0, [.7, .2, -.5]], [hit - .3, press], [hit + .4, press], [hit + 1.1, [.1, -1, -.2]]]), palm: track(q, [[hit + .4, [-.35, -.85, -.4]], [hit + 1.1, [-1, 0, -.2]]]), grip: ['point', 'relax', span(q, hit + .35, hit + .8)] },
        look: track(q, [[0, [-.6, 1.6, -3.66]], [hit - .3, spot], [hit + .15, spot], [hit + .6, [-.35, 1.72, -3.66]]]), lean: track(q, [[0, .02], [hit, .08], [hit + .8, -.01]]), twist: track(q, [[0, .05], [hit, .2], [hit + .9, .05]]), shift: track(q, [[hit, -.025], [hit + 1.1, .03]]), nod: Math.sin(span(q, hit + 1, hit + 1.6) * Math.PI) * .12,
      };
    },
  };

  return {
    room, kit, tech, client, solids: [printer, totem, pdv, tv, desks, kitBox],
    update(t) {
      roof.scale.x = Math.max(.001, 1 - span(t, 4.45, 5.55)); roof.visible = roof.scale.x > .002;
      const S = SHOTS;
      // impressora: rolo novo, tampa fecha, etiqueta sai
      const drop = span(t, S.printer - .1, S.printer + .42), close = span(t, S.printer + .6, S.printer + 1.1), out = clamp((t - S.printer - 1.2) / .6);
      const u = printer.userData;
      u.lid.rotation.x = -1.25 * (1 - close); u.roll.position.set(0, .125 + .07 * (1 - drop), -.03); u.label.userData.set(.21 * out);
      u.led.visible = close >= 1;
      totem.userData.screen.userData.on(t > S.totem + 1.05);
      pdv.userData.screen.userData.on(t > S.pdv + .42); pdv.userData.receipt.userData.set(.2 * clamp((t - S.pdv - .92) / .55));
      tv.userData.screen.userData.on(t > TAP); inner.visible = t >= S.printer; front.visible = !inner.visible; client.visible = t < S.wall;

      const wink = Math.max(0, 1 - Math.abs(((t + .6) % 2.7) - .12) / .09);
      client.position.set(-.55, .02, .7); client.rotation.y = -2.6; client.userData.pose({ look: [-2.2, 1.2, -.95], shift: Math.sin(t * .9) * .015, t });
      const name = t < S.totem ? 'printer' : t < S.pdv ? 'totem' : t < S.wall ? 'pdv' : 'wall', p = scenes[name](Math.max(0, t - S[name]));
      tech.userData.pose({ ...p, lean: p.lean + Math.sin(t * 2.4) * .008, blink: wink, t }); tool.visible = !!p.tool;
      kitBox.position.set(...{ printer: [-1.72, .95, -1.08], totem: [.2, .02, 1.0], pdv: [2.52, .95, -1.08], wall: [-2.5, .02, -2.6] }[name]);
      kitBox.rotation.y = .3;
    },
  };
}
