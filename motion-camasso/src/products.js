// Equipamentos do outsourcing, modelados a partir das fotos. Medidas em metros, frente em +z.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function makeKit(renderer) {
  const env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  const std = (color, rough = .5, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, envMap: env, envMapIntensity: .5, ...extra });
  const mats = { black: std('#15181b', .38), dark: std('#23282c', .7), teal: std('#5fd3cd', .4), white: std('#f1f4f7', .4), paper: std('#ffffff', .8), steel: std('#aab4bb', .3, { metalness: .8 }), shade: std('#c3ccd4', .6) };
  const add = (parent, geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m;
  };
  const rbox = (w, h, d, r = .01) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
  const cylX = (r, len, seg = 32) => new THREE.CylinderGeometry(r, r, len, seg).rotateZ(Math.PI / 2);
  return { std, mats, add, rbox, cylX };
}

export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
const F = (g, weight, size, color, align = 'left') => { g.font = `${weight} ${size}px Inter, Arial, sans-serif`; g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; };
const rr = (g, x, y, w, h, r, fill) => { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
export function check(g, x, y, r, bg = '#0fb34b', fg = '#fff') {
  g.fillStyle = bg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.strokeStyle = fg; g.lineWidth = r * .2; g.lineCap = g.lineJoin = 'round';
  g.beginPath(); g.moveTo(x - r * .42, y + r * .03); g.lineTo(x - r * .1, y + r * .34); g.lineTo(x + r * .45, y - r * .32); g.stroke();
}
function bars(g, x, y, w, h) { let s = 5; g.fillStyle = '#111'; for (let i = 0; i < w;) { s = (s * 37 + 11) % 101; const b = 2 + s % 5; if (s % 2) g.fillRect(x + i, y, b, h); i += b + 1; } }

// tela em manutenção / tela funcionando
const maintenance = (w, h) => canvasTexture(w, h, g => {
  g.fillStyle = '#12191c'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#ffb347'; g.lineWidth = h * .035; g.beginPath(); g.arc(w / 2, h * .4, h * .13, .6, 5.6); g.stroke();
  F(g, 700, h * .1, '#ffb347', 'center'); g.fillText('Em manutenção', w / 2, h * .7);
});
const totemUI = canvasUI => canvasTexture(1024, 600, (g, w, h) => {
  g.fillStyle = '#f4f8f6'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 120, 0, '#0fb34b');
  F(g, 800, 58, '#fff', 'center'); g.fillText('Bem-vindo', w / 2, 62);
  F(g, 500, 36, '#0a2a2a', 'center'); g.fillText('Toque para começar', w / 2, 178);
  [['Retirar senha', '#008542'], ['Fazer check-in', '#0fb34b']].forEach(([t, c], i) => { rr(g, 70 + i * 452, 240, 432, 280, 30, c); F(g, 700, 50, '#fff', 'center'); g.fillText(t, 286 + i * 452, 380); });
});
const pdvUI = () => canvasTexture(1000, 760, (g, w, h) => {
  g.fillStyle = '#f4f8f6'; g.fillRect(0, 0, w, h); rr(g, 0, 0, w, 96, 0, '#008542');
  F(g, 700, 46, '#fff'); g.fillText('Venda', 36, 50);
  [['Produto A', '42,50'], ['Produto B', '18,90'], ['Produto C', '7,60']].forEach(([a, b], i) => {
    rr(g, 30, 126 + i * 96, 580, 82, 12, '#fff'); F(g, 500, 36, '#0a2a2a'); g.fillText(a, 56, 168 + i * 96); F(g, 600, 36, '#0a2a2a', 'right'); g.fillText(b, 586, 168 + i * 96);
  });
  ['Dinheiro', 'Cartão', 'Pix'].forEach((t, i) => { rr(g, 650, 126 + i * 128, 320, 108, 16, '#0a2a2a'); F(g, 600, 38, '#fff', 'center'); g.fillText(t, 810, 180 + i * 128); });
  F(g, 700, 50, '#0a2a2a'); g.fillText('Total  R$ 69,00', 36, 480);
  rr(g, 30, 560, 940, 160, 24, '#0fb34b'); F(g, 800, 62, '#fff', 'center'); g.fillText('Venda concluída', w / 2 + 40, 642); check(g, 200, 640, 44, '#fff', '#0fb34b');
});
const wallUI = () => canvasTexture(1600, 900, (g, w, h) => {
  g.fillStyle = '#0a2a2a'; g.fillRect(0, 0, w, h);
  check(g, w / 2, 270, 130);
  F(g, 800, 110, '#fff', 'center'); g.fillText('Tudo funcionando', w / 2, 520);
  ['Impressoras', 'Totens', 'PDVs', 'Telas'].forEach((t, i) => { rr(g, 90 + i * 365, 660, 325, 120, 60, '#0fb34b'); F(g, 700, 42, '#fff', 'center'); g.fillText(t, 252 + i * 365, 722); });
});

// papel que sai da máquina: ângulo inicial, curvatura e comprimento
function paper(kit, parent, width, texture, max, a0, curl, minA) {
  const N = 40, geo = new THREE.BufferGeometry(), pos = new Float32Array((N + 1) * 6), uv = new Float32Array((N + 1) * 4), idx = [];
  for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const m = kit.add(parent, geo, kit.std('#ffffff', .8, { map: texture, side: THREE.DoubleSide })); m.frustumCulled = false;
  m.userData.set = len => {
    let y = 0, z = 0; const ds = len / N;
    for (let i = 0; i <= N; i++) {
      const a = Math.max(minA, a0 + curl * i * ds);
      pos.set([-width / 2, y, z, width / 2, y, z], i * 6);
      const v = (len - i * ds) / max; uv.set([0, v, 1, v], i * 4);
      y += Math.sin(a) * ds; z += Math.cos(a) * ds;
    }
    geo.attributes.position.needsUpdate = geo.attributes.uv.needsUpdate = true; geo.computeVertexNormals(); m.visible = len > .002;
  };
  m.userData.set(0);
  return m;
}
const labelTex = () => canvasTexture(400, 1200, (g, w, h) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  for (let k = 0; k < 3; k++) { const y = k * 400; g.strokeStyle = '#c9d2d6'; g.lineWidth = 3; g.strokeRect(12, y + 12, w - 24, 376); F(g, 800, 46, '#0fb34b'); g.fillText('camasso', 40, y + 66); g.fillStyle = '#444'; for (let i = 0; i < 3; i++) g.fillRect(40, y + 112 + i * 30, 300 - i * 60, 11); bars(g, 40, y + 220, 320, 120); }
});
const receiptTex = () => canvasTexture(300, 900, (g, w, h) => {
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); F(g, 800, 38, '#222', 'center'); g.fillText('RECIBO', w / 2, 60);
  g.fillStyle = '#666'; for (let i = 0; i < 12; i++) { g.fillRect(30, 120 + i * 36, 130 - (i % 3) * 20, 9); g.fillRect(220, 120 + i * 36, 50, 9); }
  bars(g, 30, 620, 240, 120);
});
const plate = (kit, text, w, h, color = '#e8edf0', style = '') => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ transparent: true, roughness: .5, map: canvasTexture(512, 128, g => { g.font = `${style} 800 84px Inter, Arial, sans-serif`; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 66); }) }));

function screen(kit, w, h, off, on) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: off, toneMapped: false }));
  m.userData.on = v => { m.material.map = v ? on : off; };
  return m;
}

export function makePrinter(kit) {
  const { add, rbox, cylX, mats, std } = kit, g = new THREE.Group();
  add(g, rbox(.215, .085, .29, .022), mats.black, 0, .0425, 0);
  add(g, rbox(.17, .01, .22, .004), mats.dark, 0, .083, -.005);
  for (const s of [-1, 1]) add(g, rbox(.012, .075, .05, .006), mats.teal, s * .068, .11, -.03);
  const roll = add(g, cylX(.045, .118), mats.paper, 0, .125, -.03); add(roll, cylX(.018, .122), mats.dark);
  const lid = new THREE.Group(); lid.position.set(0, .088, -.135); g.add(lid);
  add(lid, rbox(.215, .1, .284, .032), mats.black, 0, .05, .135);
  add(lid, rbox(.15, .004, .15, .002), std('#3a4147', .25), 0, .1005, .12);
  add(lid, new THREE.TorusGeometry(.012, .002, 8, 24).rotateX(-Math.PI / 2), std('#dfe7ea', .3), 0, .103, .1);
  add(lid, rbox(.17, .012, .22, .004), mats.dark, 0, -.001, .13);
  add(lid, cylX(.02, .15), std('#0c0e10', .2), 0, -.01, .2);
  const badge = plate(kit, 'Gainscha', .085, .021, '#dfe5e8', 'italic'); badge.position.set(0, .055, .2775); lid.add(badge);
  for (const s of [-1, 1]) { add(lid, rbox(.006, .024, .05, .003), mats.dark, s * .107, .04, .17); add(lid, rbox(.008, .015, .026, .003), mats.teal, s * .108, .04, .172); }
  add(g, rbox(.13, .006, .006, .002), std('#050607', .9), 0, .086, .144);
  const led = add(lid, new THREE.SphereGeometry(.004, 10, 8), std('#0fb34b', .3, { emissive: '#19ff6a', emissiveIntensity: 1.5 }), .06, .103, .08);
  const label = paper(kit, g, .1, labelTex(), .3, .15, -9, -1.45); label.position.set(0, .088, .146);
  g.userData = { lid, roll, label, led };
  return g;
}

export function makeTotem(kit) {
  const { add, rbox, mats } = kit, g = new THREE.Group();
  add(g, rbox(.56, .035, .5, .016), mats.white, 0, .018, 0);
  // perfil lateral: sobe para a frente, dobra e inclina para trás
  const s = new THREE.Shape([[-.06, .03], [.05, .03], [.2, .33], [.19, .37], [.03, .98], [-.09, 1], [-.02, .5], [-.03, .35], [-.12, .1]].map(p => new THREE.Vector2(...p)));
  const col = add(g, new THREE.ExtrudeGeometry(s, { depth: .27, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 4 }), mats.white);
  col.rotation.y = -Math.PI / 2; col.position.x = .135;
  const groove = new THREE.Shape([[.01, .16], [.06, .2], [.1, .36], [.0, .82], [-.03, .84], [.035, .5], [.01, .34]].map(p => new THREE.Vector2(...p)));
  for (const x of [.149, -.1465]) { const m = add(g, new THREE.ExtrudeGeometry(groove, { depth: .003, bevelEnabled: false }), mats.shade); m.rotation.y = -Math.PI / 2; m.position.x = x; }
  const slot = add(g, rbox(.1, .008, .01, .002), mats.dark, 0, .74, .108); slot.rotation.x = -.25;
  const head = new THREE.Group(); head.position.set(0, 1.03, -.0); head.rotation.x = -.72; g.add(head);
  add(head, rbox(.76, .47, .04, .014), mats.white);
  add(head, rbox(.4, .2, .05, .01), mats.shade, 0, -.05, -.035);
  const scr = screen(kit, .68, .398, maintenance(1024, 600), totemUI()); scr.position.z = .0212; head.add(scr);
  g.userData = { screen: scr, head };
  return g;
}

export function makePDV(kit) {
  const { add, rbox, cylX, mats, std } = kit, g = new THREE.Group();
  const st = new THREE.Shape(), r = .06, w = .09; st.moveTo(-w, -r); st.lineTo(w, -r); st.absarc(w, 0, r, -Math.PI / 2, Math.PI / 2); st.lineTo(-w, r); st.absarc(-w, 0, r, Math.PI / 2, Math.PI * 1.5);
  add(g, new THREE.ExtrudeGeometry(st, { depth: .26, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 4, curveSegments: 24 }), mats.black, 0, .068, -.14);
  const face = add(g, new THREE.ExtrudeGeometry(st, { depth: .004, bevelEnabled: false, curveSegments: 24 }), std('#3a4245', .35), 0, .068, .126); face.scale.set(.93, .88, 1);
  const neck = add(g, rbox(.2, .2, .05, .024), mats.black, 0, .19, -.11); neck.rotation.x = -.12;
  add(g, rbox(.1, .006, .06, .002), mats.dark, 0, .134, .03);
  add(g, cylX(.011, .01), std('#cfd6d8', .3), .153, .07, .05);
  const head = new THREE.Group(); head.position.set(0, .315, -.045); head.rotation.x = -.3; g.add(head);
  add(head, rbox(.37, .285, .024, .011), mats.black);
  const scr = screen(kit, .325, .238, maintenance(1000, 740), pdvUI()); scr.position.set(0, .01, .0128); head.add(scr);
  const badge = plate(kit, 'gafil.', .05, .0125, '#ffffff'); badge.position.set(0, -.1255, .0128); head.add(badge);
  const receipt = paper(kit, g, .075, receiptTex(), .26, 1.25, -13, -1.35); receipt.position.set(0, .136, .045);
  g.userData = { screen: scr, receipt, head };
  return g;
}

export function makeWallScreen(kit) {
  const { add, rbox, mats } = kit, g = new THREE.Group();
  add(g, rbox(1.72, 1, .05, .012), mats.black);
  const scr = screen(kit, 1.64, .9225, maintenance(1600, 900), wallUI()); scr.position.z = .0262; g.add(scr);
  g.userData = { screen: scr };
  return g;
}
