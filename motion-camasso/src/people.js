// Pessoas realistas (modelos em ../pessoas, gerados por gerar.py) com braços por alvo (IK), dedos, olhar e piscar.
// Frente em +z, medidas em metros. Os ossos têm rotação zero no repouso, então todo giro é dado nos eixos do corpo.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import techData from '../pessoas/tecnico.glb';
import clientData from '../pessoas/cliente.glb';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion();
const axis = (v, a) => Q().setFromAxisAngle(v, a);
// orientação cujo 1º eixo é a e cujo 2º eixo fica o mais perto possível de b
const frame = (a, b) => { const x = a.clone().normalize(), z = V().crossVectors(x, b).normalize(), y = V().crossVectors(z, x); return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
const turn = (a0, b0, a1, b1) => frame(a1, b1).multiply(frame(a0, b0).invert());

// dedos: [polegar, indicador, médio, anelar, mínimo], 0 = esticado, 1 = fechado
const GRIPS = { relax: [.15, .22, .28, .34, .4], flat: [-.05, .06, .05, .07, .1], point: [.55, .04, .8, .9, .95], hold: [.6, .55, .62, .7, .75], shake: [.25, .42, .46, .5, .55], thumb: [-.35, 1, 1, 1, 1], pinch: [.55, .5, .55, .6, .65], cup: [.3, .2, .24, .28, .32] };
const TIP = { point: [1, .085], shake: [.5, 0] }; // ponto da mão que encosta no alvo: fração até os nós dos dedos + dedo
// pegada: nome ou [de, para, quanto]
const blend = g => { const [a, b, k] = Array.isArray(g) ? g : [g, g, 0], m = (x, y) => x.map((v, i) => v + (y[i] - v) * k), q = n => TIP[n] ?? [.95, 0]; return { curl: m(GRIPS[a], GRIPS[b]), tip: m(q(a), q(b)) }; };

// pele: luz avermelhada na borda da sombra, como na pele de verdade
const skinShader = s => {
  s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
    void RE_Direct_Skin(const in IncidentLight l, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial m, inout ReflectedLight r) {
      RE_Direct_Physical(l, p, n, v, c, m, r);
      float d = dot(n, l.direction); vec3 w = vec3(.42, .16, .09);
      r.directDiffuse += l.color * BRDF_Lambert(m.diffuseColor) * max(vec3(0.), (vec3(d) + w) / (1. + w) - max(d, 0.));
    }
    #undef RE_Direct
    #define RE_Direct RE_Direct_Skin`);
};

export const loadPeople = async () => {
  // sem createImageBitmap o carregador usa <img>, que funciona em páginas que bloqueiam fetch (como o link do Claude)
  const bitmap = window.createImageBitmap; window.createImageBitmap = undefined;
  const load = d => new GLTFLoader().parseAsync(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength), '');
  const [tech, client] = await Promise.all([load(techData), load(clientData)]);
  window.createImageBitmap = bitmap;
  return { tech, client };
};

export function makePerson(kit, gltf) {
  const root = gltf.scene, B = {}, env = kit.std('#fff').envMap, meshes = [];
  root.traverse(o => { if (o.isBone) B[o.name] = o; if (o.isMesh) meshes.push(o); });
  const bone = n => B[THREE.PropertyBinding.sanitizeNodeName(n)];
  for (const m of meshes) {
    m.castShadow = !/lash|brow|eye/.test(m.name); m.receiveShadow = true; m.frustumCulled = false;
    const t = m.material; t.envMap = env; t.envMapIntensity = .3; if (t.map) t.map.anisotropy = 8;
    if (t.alphaTest && m.name === 'cloth') { t.side = THREE.DoubleSide; t.alphaTest = .5; t.alphaToCoverage = true; }
    if (m.name === 'skin') { t.onBeforeCompile = skinShader; t.bumpMap = t.map; t.bumpScale = 1.6; }
    if (m.name === 'cloth') t.normalScale.setScalar(1.7);
    if (m.name === 'eye') { t.envMapIntensity = .9; m.renderOrder = 1; }
    if (/brow|lash/.test(m.name)) { t.depthWrite = false; m.renderOrder = 2; }
    if (m.name === 'hair') {
      // miolo opaco + pontas translúcidas dos fios
      t.side = THREE.DoubleSide; t.envMapIntensity = .12; t.roughness = .7; t.alphaTest = .55; m.renderOrder = 3;
      const soft = m.clone(); soft.material = t.clone(); Object.assign(soft.material, { transparent: true, depthWrite: false, alphaTest: .02 }); soft.castShadow = false; soft.renderOrder = 4; soft.frustumCulled = false;
      soft.bind(m.skeleton, m.bindMatrix); m.parent.add(soft);
    }
  }
  const morph = (name, v) => { for (const m of meshes) if (m.morphTargetDictionary) m.morphTargetInfluences[m.morphTargetDictionary[name]] = v; };

  root.updateMatrixWorld(true);
  const rest = {}; for (const n in B) rest[n] = B[n].getWorldPosition(V());
  const R = n => rest[THREE.PropertyBinding.sanitizeNodeName(n)];
  const dirOf = (a, b) => V().subVectors(R(b), R(a)).normalize();
  // orientação de um osso no espaço da pessoa
  const world = b => { const q = Q(); for (; b && b.isBone; b = b.parent) q.premultiply(b.quaternion); return q; };
  const place = b => { const p = V(); for (; b && b.isBone; b = b.parent) p.applyQuaternion(b.quaternion).add(b.position); return p; };
  const orient = (b, q) => b.quaternion.copy(world(b.parent)).invert().multiply(q);

  const arms = ['R', 'L'].map((k, i) => {
    const s = i ? 1 : -1, n = x => `${x}.${k}`;
    const up = dirOf(n('upperarm01'), n('lowerarm01')), fore = dirOf(n('lowerarm01'), n('wrist'));
    const knuckle = R(n('finger3-1')), hand = V().subVectors(knuckle, R(n('wrist'))).normalize();
    // normal da palma no repouso
    const across = V().subVectors(R(n('finger5-1')), R(n('finger2-1')));
    const palm = V().crossVectors(across, hand).multiplyScalar(s).normalize(); // aponta para dentro da mão
    const hinge = V().crossVectors(up, V(0, 0, -1)).normalize();
    const grip = V().subVectors(knuckle, R(n('wrist'))), holder = new THREE.Group();
    bone(n('wrist')).add(holder); holder.position.copy(grip).multiplyScalar(.95).addScaledVector(palm, .035);
    holder.quaternion.copy(turn(V(0, 1, 0), V(0, 0, 1), hand, palm));
    const fingers = [1, 2, 3, 4, 5].map(f => [1, 2, 3].map(j => {
      const b = bone(n(`finger${f}-${j}`)), e = j < 3 ? R(n(`finger${f}-${j + 1}`)) : V(...b.userData.tail);
      const d = V().subVectors(e, R(n(`finger${f}-${j}`))).normalize();
      return { b, end: V().subVectors(e, R(n(`finger${f}-${j}`))), ax: (f === 1 ? V().crossVectors(d, across.clone().normalize().addScaledVector(palm, .6)) : V().crossVectors(d, palm)).normalize() };
    }));
    return { s, n, up, fore, hand, palm, hinge, holder, fingers, len: grip.length(), l1: R(n('upperarm01')).distanceTo(R(n('lowerarm01'))), l2: R(n('lowerarm01')).distanceTo(R(n('wrist'))) };
  });

  const tipOf = ({ b, end }) => end.clone().applyQuaternion(world(b)).add(place(b));
  function reach(a, spec, inv, rot) {
    solve(a, spec, inv, rot);
    // corrige pela posição real da ponta do indicador, para o toque ser exato
    const [p, q, k] = Array.isArray(spec?.grip) ? spec.grip : [spec?.grip, spec?.grip, 0], w = (p === 'point') * (1 - k) + (q === 'point') * k;
    if (w) { const want = V(...spec.at).applyMatrix4(inv); for (let i = 0, off = V(); i < 2; i++) { off.add(want.clone().sub(tipOf(a.fingers[1][2]))); solve(a, spec, inv, rot, off.clone().multiplyScalar(w)); } }
  }
  function solve(a, spec, inv, rot, off = V()) {
    const { s, n } = a, U = bone(n('upperarm01')), L = bone(n('lowerarm01')), L2 = bone(n('lowerarm02')), Wr = bone(n('wrist'));
    const at = spec?.at && V(...spec.at).applyMatrix4(inv).add(off), vec = v => v && V(...v).normalize().applyQuaternion(rot);
    const { curl, tip: [tk, tf] } = blend(spec?.grip ?? 'relax'), tip = a.len * tk + tf;
    const S0 = place(U);
    // ombro acompanha quando a mão sobe
    bone(n('clavicle')).quaternion.copy(axis(V(0, 0, 1), s * (at ? THREE.MathUtils.clamp((at.y - S0.y + .1) * .5, 0, .3) : -.1)));
    const S = place(U), goal = at ?? V(s * .27, S.y - .62, .07);
    let fingers = vec(spec?.fingers) ?? null, palm = vec(spec?.palm) ?? (at ? V(-s * .25, -1, 0).normalize() : V(-s, 0, -.25).normalize());
    let E, W2, f = fingers ?? V().subVectors(goal, S).normalize();
    for (let i = 0; i < 4; i++) {
      const T = at ? goal.clone().addScaledVector(f, -tip) : goal;
      const dir = V().subVectors(T, S), d = Math.min(dir.length(), (a.l1 + a.l2) * .995); a.miss = at ? dir.length() - d : 0; dir.normalize();
      const k = (a.l1 ** 2 - a.l2 ** 2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a.l1 ** 2 - k * k));
      const hint = V(s * (spec?.out ?? .45), -1, -.45); hint.addScaledVector(dir, -hint.dot(dir)).normalize();
      E = S.clone().addScaledVector(dir, k).addScaledVector(hint, h); W2 = S.clone().addScaledVector(dir, d); a.pole = hint;
      if (!fingers) f = V().subVectors(W2, E).normalize();
    }
    const du = V().subVectors(E, S).normalize(), df = V().subVectors(W2, E).normalize(), hinge = V().crossVectors(V().subVectors(W2, S).normalize(), a.pole).normalize();
    orient(U, turn(a.up, a.hinge, du, hinge));
    const qf = turn(a.fore, a.hinge, df, hinge), qh = turn(a.hand, a.palm, f, palm);
    orient(L, qf);
    // o antebraço absorve metade da torção da mão
    const rel = qf.clone().invert().multiply(qh), tw = 2 * Math.atan2(V(rel.x, rel.y, rel.z).dot(a.fore), rel.w), half = Math.atan2(Math.sin(tw), Math.cos(tw)) * .55;
    L2.quaternion.copy(axis(a.fore, half));
    orient(Wr, qh);
    // on: [ponto, normal] da superfície onde a mão pousa; cada dedo estica até parar em cima dela
    const on = spec?.on && [V(...spec.on[0]).applyMatrix4(inv), vec(spec.on[1])];
    a.fingers.forEach((js, i) => {
      for (let c = curl[i] + Math.sin(alive * 1.9 + i * .8 + s) * .025, k = 0; k < 24; k++, c -= .05) {
        js.forEach(({ b, ax }, j) => b.quaternion.copy(axis(ax, c * (i ? [1.35, 1.6, 1.1] : [.35, .6, .9])[j])));
        if (!on || js.every(j => tipOf(j).sub(on[0]).dot(on[1]) > .011)) break;
      }
    });
  }

  const hips = bone('root'), hips0 = hips.position.clone(), leg = R('upperleg01.L').y - R('foot.L').y; let alive = 0;
  const spine = ['spine05', 'spine04', 'spine03', 'spine02', 'spine01'].map(bone), neck = ['neck01', 'neck02', 'neck03', 'head'].map(bone);
  root.userData = {
    // look: ponto da sala para onde olha (cabeça e olhos acompanham) ; shift: peso para um lado, em metros ; twist: giro do tronco
    // right/left: { at: alvo na sala, palm, fingers: direções na sala, grip }
    pose({ left, right, lean = 0, sway = 0, twist = 0, shift = 0, look, nod = 0, tilt = 0, blink = 0, brow = 0, t = 0 }) {
      root.updateMatrix(); const inv = root.matrix.clone().invert(), rot = root.quaternion.clone().invert();
      alive = t;
      // o quadril desloca e as pernas compensam: os pés não saem do lugar
      const step = Math.asin(shift / leg); hips.position.copy(hips0).x += shift;
      for (const [k, s] of [['L', 1], ['R', -1]]) { bone('upperleg01.' + k).quaternion.copy(axis(V(0, 0, 1), -s * .1 - step)); bone('foot.' + k).quaternion.copy(axis(V(0, 0, 1), s * .1 + step)); }
      spine.forEach(b => b.quaternion.setFromEuler(new THREE.Euler(lean / 5, twist / 5, (sway + shift * .8) / 5, 'YXZ')));
      let yaw = 0, pitch = 0, gaze = [0, 0];
      if (look) {
        const d = V(...look).applyMatrix4(inv).sub(place(bone('head')).add(V(0, .07, .08))).applyQuaternion(world(neck[0].parent).invert());
        const y = Math.atan2(d.x, d.z), x = Math.atan2(-d.y, Math.hypot(d.x, d.z)), c = THREE.MathUtils.clamp;
        yaw = c(y * .8, -1.05, 1.05); pitch = c(x * .74, -.4, .6); gaze = [c(y - yaw, -.4, .4), c(x - pitch, -.3, .3)];
      }
      neck.forEach(b => b.quaternion.setFromEuler(new THREE.Euler((pitch + nod) / 4, yaw / 4, tilt / 4, 'YXZ')));
      for (const k of 'LR') bone('eye.' + k).quaternion.setFromEuler(new THREE.Euler(gaze[1], gaze[0], 0));
      reach(arms[0], right, inv, rot); reach(arms[1], left, inv, rot);
      morph('blink', .1 + .9 * blink); morph('brow', brow);
    },
    miss: i => arms[i].miss, // quanto faltou para a mão chegar ao alvo
    hand: i => arms[i].holder,
  };
  return root;
}
