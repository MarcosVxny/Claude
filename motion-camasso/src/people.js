// Figuras estilizadas com braços resolvidos por alvo (IK de dois ossos). Frente em +z, medidas em metros.
import * as THREE from 'three';
import logoUrl from './marca/logo-camasso.png';
import { canvasTexture } from './products.js';

const UP = new THREE.Vector3(0, 1, 0), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const L1 = .29, L2 = .27;

export function makePerson(kit, { skin, hair, top, sleeve = top, pants, cap, bun, logo, happy }) {
  const { add, std, rbox } = kit, root = new THREE.Group(), m = c => std(c, .75, { envMapIntensity: .25 });
  const M = { skin: m(skin), hair: m(hair), top: m(top), sleeve: m(sleeve), pants: m(pants), shoe: m('#1d2326'), eye: std('#15191b', .3) };
  const caps = (r, len) => new THREE.CapsuleGeometry(r, len, 8, 20);

  for (const s of [-1, 1]) {
    add(root, caps(.075, .68), M.pants, s * .09, .47, 0);
    add(root, rbox(.11, .08, .25, .035), M.shoe, s * .095, .04, .045);
  }
  const upper = new THREE.Group(); upper.position.y = .88; root.add(upper);
  const torso = add(upper, new THREE.LatheGeometry([[0, -.08], [.1, -.075], [.165, -.03], [.17, .06], [.165, .2], [.185, .36], [.185, .45], [.13, .52], [.06, .545], [0, .55]].map(p => new THREE.Vector2(...p)), 40), M.top);
  torso.scale.z = .68;
  add(upper, new THREE.CylinderGeometry(.052, .058, .12, 20), M.skin, 0, .58, 0);
  if (!bun) for (const s of [-1, 1]) add(upper, rbox(.075, .02, .05, .008), M.sleeve, s * .045, .545, .055).rotation.z = s * -.5;

  const head = new THREE.Group(); head.position.set(0, .63, .01); upper.add(head);
  add(head, new THREE.SphereGeometry(.135, 40, 30), M.skin, 0, .115, 0).scale.set(.93, 1.08, .98);
  for (const s of [-1, 1]) add(head, new THREE.SphereGeometry(.028, 16, 12), M.skin, s * .125, .1, 0).scale.x = .6;
  add(head, new THREE.SphereGeometry(.02, 16, 12), M.skin, 0, .095, .133);
  const hairCap = new THREE.SphereGeometry(.143, 40, 20, 0, Math.PI * 2, 0, Math.PI * .52);
  const h = add(head, hairCap, M.hair, 0, .125, -.012); h.scale.set(.96, 1.06, 1); h.rotation.x = -.38;
  if (bun) { add(head, new THREE.SphereGeometry(.062, 20, 16), M.hair, 0, .24, -.1); }
  if (cap) {
    const cm = m(cap), c = add(head, new THREE.SphereGeometry(.15, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), cm, 0, .15, -.004); c.scale.set(.97, .85, 1);
    const brim = add(head, new THREE.CylinderGeometry(.105, .105, .012, 32), cm, 0, .158, .125); brim.scale.z = .85; brim.rotation.x = .12;
  }
  // olhos e boca
  const eyes = [], arcs = [];
  for (const s of [-1, 1]) {
    eyes.push(add(head, new THREE.SphereGeometry(.0135, 16, 12), M.eye, s * .046, .125, .122));
    const a = add(head, new THREE.TorusGeometry(.017, .0045, 8, 20, Math.PI), M.eye, s * .046, .118, .125); a.visible = false; arcs.push(a);
    add(head, rbox(.036, .007, .008, .003), M.hair, s * .047, .157, .122).rotation.z = s * -.08;
  }
  const smile = add(head, new THREE.TorusGeometry(happy ? .034 : .026, .005, 8, 24, Math.PI), std('#8c3b36', .5), 0, happy ? .072 : .066, .121); smile.rotation.z = Math.PI; smile.rotation.x = .12;
  const grin = add(head, new THREE.CircleGeometry(.034, 24, Math.PI, Math.PI), std('#ffffff', .4, { side: THREE.DoubleSide }), 0, .072, .124); grin.visible = false; grin.rotation.x = -.12;

  // braços
  const arms = [-1, 1].map(s => {
    const up = add(root, caps(.049, L1), M.sleeve), fore = add(root, caps(.037, L2), M.skin), hand = new THREE.Group(); root.add(hand);
    add(hand, new THREE.SphereGeometry(.052, 20, 16), M.skin).scale.set(.85, 1, 1);
    // punho fechado com o polegar para cima
    const thumb = new THREE.Group(); thumb.visible = false; hand.add(thumb);
    add(thumb, rbox(.075, .085, .07, .025), M.skin, 0, .01, .01);
    for (let i = 0; i < 4; i++) add(thumb, caps(.0125, .045).rotateZ(Math.PI / 2), M.skin, -.004, .04 - i * .022, .047);
    const tip = add(thumb, caps(.017, .045), M.skin, s * -.018, .082, .012); tip.rotation.z = s * -.12;
    return { s, up, fore, hand, thumb };
  });
  const bone = (mesh, a, b) => { mesh.position.copy(a).add(b).multiplyScalar(.5); mesh.quaternion.setFromUnitVectors(UP, V().subVectors(b, a).normalize()); };

  if (logo) {
    const img = new Image(), tex = canvasTexture(978, 314, () => {});
    img.onload = () => {
      const g = tex.image.getContext('2d'); g.drawImage(img, 0, 0, 978, 314);
      const d = g.getImageData(0, 0, 978, 314), p = d.data;
      for (let i = 0; i < p.length; i += 4) if (Math.max(p[i], p[i + 1], p[i + 2]) - Math.min(p[i], p[i + 1], p[i + 2]) < 40) p[i] = p[i + 1] = p[i + 2] = 245;
      g.putImageData(d, 0, 0); tex.needsUpdate = true;
    };
    img.src = logoUrl;
    const mat = std('#ffffff', .7, { map: tex, transparent: true });
    // aplica na curvatura do peito e das costas
    const wrap = (w, hh, back) => { const r = .187, g = new THREE.CylinderGeometry(r, r, hh, 24, 1, true, -w / r / 2, w / r); const q = new THREE.Mesh(g, mat); q.scale.z = .69; const o = new THREE.Group(); o.add(q); o.rotation.y = back ? Math.PI : 0; upper.add(o); return o; };
    wrap(.25, .08, true).position.y = .36;
    const chest = wrap(.115, .037, false); chest.position.set(0, .4, 0); chest.children[0].geometry.rotateY(.42);
  }

  root.userData = {
    head, upper,
    // left/right: alvos das mãos no espaço da sala; lean: inclinação do tronco; joy: 0..1
    pose({ left, right, lean = 0, look = [0, 0], joy = 0, thumb }) {
      upper.rotation.x = lean; head.rotation.set(look[1], look[0], 0);
      eyes.forEach(e => e.visible = joy < .5); arcs.forEach(a => a.visible = joy >= .5); grin.visible = joy >= .5;
      root.updateMatrix(); const inv = root.matrix.clone().invert();
      arms.forEach((a, i) => {
        const S = V(a.s * .205, .455, 0).applyAxisAngle(V(1, 0, 0), lean).add(V(0, .88, 0));
        const goal = [left, right][i], T = goal ? V(...goal).applyMatrix4(inv) : V(a.s * .27, .82, .06);
        const dir = V().subVectors(T, S), d = Math.min(dir.length(), L1 + L2 - .004); dir.normalize();
        const k = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hgt = Math.sqrt(Math.max(0, L1 * L1 - k * k));
        const hint = V(a.s * .6, -1, -.35); hint.addScaledVector(dir, -hint.dot(dir)).normalize();
        const E = S.clone().addScaledVector(dir, k).addScaledVector(hint, hgt), H = S.clone().addScaledVector(dir, d);
        bone(a.up, S, E); bone(a.fore, E, H); a.hand.position.copy(H).addScaledVector(V().subVectors(H, E).normalize(), .03);
        a.thumb.visible = thumb === i;
      });
    },
    hand: i => arms[i].hand,
  };
  return root;
}
