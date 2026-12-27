// Empresa do cliente por dentro: teto retrátil, equipamentos, técnico e cliente. Espaço local em metros.
import * as THREE from 'three';
import { makeKit, makePrinter, makeTotem, makePDV, makeWallScreen } from './products.js';
import { makePerson } from './people.js';
import { span, clamp } from './util.js';

export const ROOM = { x: -22, y: .3, z: -267, s: 2.2 };
// cortes do vídeo, em segundos
export const SHOTS = { printer: 6.1, totem: 7.9, pdv: 9.5, wall: 11, client: 12.2, end: 13.8 };

export function makeRoom(scene, renderer) {
  const kit = makeKit(renderer), { add, rbox, std, mats, cylX } = kit;
  const room = new THREE.Group(); room.position.set(ROOM.x, ROOM.y, ROOM.z); room.scale.setScalar(ROOM.s); scene.add(room);
  const wall = std('#ecf2ef', .95, { envMapIntensity: .08 }), green = std('#0aa03f', .6, { envMapIntensity: .12 }), wood = std('#cdb491', .8, { envMapIntensity: .1 }), leaf = std('#23814a', .8, { envMapIntensity: .1 }), glass = new THREE.MeshStandardMaterial({ color: '#cfe8e2', transparent: true, opacity: .16, roughness: .1 });
  const W = 9, D = 7.6, H = 2.5;
  const box = (w, h, d, x, y, z, m, r = .01) => add(room, rbox(w, h, d, r), m, x, y, z);

  box(W, .04, D, 0, 0, 0, std('#cbd6d0', .8, { envMapIntensity: .08 }));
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
    for (let i = 0; i < 9; i++) { const l = add(room, new THREE.SphereGeometry(.14, 14, 10), leaf, x + Math.cos(i * 2.4) * .16, .62 + i * .07, z + Math.sin(i * 2.4) * .16); l.scale.set(.6, 1.5, .6); l.rotation.set(Math.sin(i) * .6, 0, Math.cos(i) * .6); }
  }

  const printer = makePrinter(kit); printer.scale.setScalar(1.55); printer.position.set(-2.22, .95, -.95); printer.rotation.y = .45; room.add(printer);
  const totem = makeTotem(kit); totem.position.set(1.25, .02, .1); totem.rotation.y = .3; totem.scale.setScalar(1.05); room.add(totem);
  const pdv = makePDV(kit); pdv.scale.setScalar(1.25); pdv.position.set(3.05, .95, -.92); pdv.rotation.y = -.3; room.add(pdv);
  const tv = makeWallScreen(kit); tv.position.set(-.35, 1.65, -D / 2 + .11); room.add(tv);
  // maleta de ferramentas
  const kitBox = new THREE.Group(); room.add(kitBox);
  add(kitBox, rbox(.4, .2, .2, .03), green, 0, .1, 0); add(kitBox, rbox(.41, .02, .21, .005), mats.dark, 0, .13, 0); add(kitBox, new THREE.TorusGeometry(.06, .012, 10, 24, Math.PI), mats.dark, 0, .2, 0);

  const tech = makePerson(kit, { skin: '#c98f68', hair: '#2b1d16', top: '#12211f', sleeve: '#0aa03f', pants: '#2b353b', cap: '#0aa03f', logo: true });
  const client = makePerson(kit, { skin: '#e3b08c', hair: '#4a2c1c', top: '#f0b84a', pants: '#3d4d6b', bun: true, happy: true });
  room.add(tech, client);
  // chave de fenda
  const tool = new THREE.Group(); tech.userData.hand(0).add(tool);
  add(tool, new THREE.CylinderGeometry(.014, .017, .09, 16), mats.teal, 0, 0, 0); add(tool, new THREE.CylinderGeometry(.004, .004, .12, 10), mats.steel, 0, .1, 0);

  const at = (obj, x, y, z) => { obj.updateMatrix(); return new THREE.Vector3(x, y, z).applyMatrix4(obj.matrix).toArray(); };
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

  return {
    room, kit,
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

      const T = tech.userData, C = client.userData, breathe = Math.sin(t * 3) * .006;
      client.position.set(-.55, .02, .7); client.rotation.y = -2.6; C.pose({ look: [.1, 0] });
      if (t < S.totem) {
        tech.position.set(-2.74, .02, -1.5); tech.rotation.y = .5;
        const edge = at(printer, -.085, .088 + .21 * (1 - close) + .1 * close, .1 * close + .02 * (1 - close));
        const rollL = at(printer, -.07, u.roll.position.y, -.03), rollR = at(printer, .02, u.roll.position.y + .05, -.03);
        const rest = [-2.62, .97, -1.12];
        T.pose({ left: mix(rollR, at(printer, .05, .2, .13), close), right: t > S.printer + 1.05 ? mix(edge, rest, span(t, S.printer + 1.05, S.printer + 1.4)) : mix(rollL, edge, close), lean: .22 + breathe, look: [.25, .32], joy: 0 });
      } else if (t < S.pdv) {
        tech.position.set(.5, .02, .22); tech.rotation.y = 1.35;
        tool.visible = true; tool.rotation.set(1.5, 0, 0);
        const k = q(S.totem), work = 1 - span(t, S.totem + .85, S.totem + 1.05), w = Math.sin(k * 16) * .012 * work;
        T.pose({ right: at(totem, -.3, 1.24, -.12), left: mix([.66, .93, .5], at(totem, -.37, .93 + w, .17), work), lean: .16 + breathe, look: [-.05, .3] });
        tool.visible = work > .5;
      } else if (t < S.wall) {
        tech.position.set(2.52, .02, -1.48); tech.rotation.y = .55;
        const rest = span(t, S.pdv + .6, S.pdv + .85); const tap = Math.abs(Math.sin(q(S.pdv) * 5.2)) * .05 * (1 - span(t, S.pdv + .6, S.pdv + .8));
        T.pose({ left: at(pdv, -.21, .3, -.05), right: mix(at(pdv, -.1 + tap, .36 + tap * .4, .04), [2.62, .98, -.98], rest), lean: .2 + breathe, look: [.35, .28] });
      } else if (t < S.client) {
        tech.position.set(-1.38, .02, -3.2); tech.rotation.y = 2.3;
        const k = span(t, S.wall + .2, S.wall + .5) * (1 - span(t, S.wall + .55, S.wall + .85));
        T.pose({ right: mix([-1.2, 1.35, -3.4], [-1.02, 1.5, -3.62], k), lean: .03 + breathe, look: [.2, -.05] });
      } else {
        // aperto de mãos e joinha
        const k = q(S.client), shake = Math.sin(k * 11) * .025 * (1 - span(t, S.client + .8, S.client + 1));
        const meet = [-.45, 1.1 + shake, -1.4], hop = Math.max(0, Math.sin(k * 7)) * .02;
        tech.position.set(-.86, .02, -1.72); tech.rotation.y = .75;
        client.position.set(-.02, .02 + hop, -1.7); client.rotation.y = -.55;
        const up = span(t, S.client + .15, S.client + .5);
        T.pose({ left: meet, lean: .03 + breathe, look: [.35, .02], joy: 1 });
        C.pose({ left: meet, right: mix([.24, .9, -1.6], [.4, 1.36 + hop, -1.36], up), look: [-.05, -.03], lean: .02, joy: 1, thumb: up > .4 ? 1 : -1 });
      }
      kitBox.position.set(...(t < S.totem ? [-3.05, .95, -.98] : t < S.pdv ? [.45, .02, .7] : t < S.wall ? [3.5, .95, -1] : [-1.55, .02, -2.6]));
      kitBox.rotation.y = .3;
    },
  };
}
