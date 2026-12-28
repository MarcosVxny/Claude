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
const GRIPS = { relax: [.15, .22, .28, .34, .4], flat: [.1, .06, .05, .07, .1], point: [.55, .04, .8, .9, .95], hold: [.6, .55, .62, .7, .75], shake: [.25, .42, .46, .5, .55], thumb: [-.35, 1, 1, 1, 1], pinch: [.55, .5, .55, .6, .65] };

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
      return { b, ax: (f === 1 ? V().crossVectors(d, across.clone().normalize().addScaledVector(palm, .6)) : V().crossVectors(d, palm)).normalize() };
    }));
    return { s, n, up, fore, hand, palm, hinge, holder, fingers, len: grip.length(), l1: R(n('upperarm01')).distanceTo(R(n('lowerarm01'))), l2: R(n('lowerarm01')).distanceTo(R(n('wrist'))) };
  });

  function reach(a, spec, inv, rot) {
    const { s, n } = a, U = bone(n('upperarm01')), L = bone(n('lowerarm01')), L2 = bone(n('lowerarm02')), Wr = bone(n('wrist'));
    const at = spec?.at && V(...spec.at).applyMatrix4(inv), vec = v => v && V(...v).normalize().applyQuaternion(rot);
    const kind = spec?.grip ?? 'relax', curl = GRIPS[kind], tip = kind === 'point' ? a.len + .085 : a.len * (kind === 'shake' ? .5 : .95);
    const S0 = place(U);
    // ombro acompanha quando a mão sobe
    bone(n('clavicle')).quaternion.copy(axis(V(0, 0, 1), s * (at ? THREE.MathUtils.clamp((at.y - S0.y + .1) * .5, 0, .3) : -.1)));
    const S = place(U), goal = at ?? V(s * .27, S.y - .62, .07);
    let fingers = vec(spec?.fingers) ?? null, palm = vec(spec?.palm) ?? (at ? V(-s * .25, -1, 0).normalize() : V(-s, 0, -.25).normalize());
    let E, W2, f = fingers ?? V().subVectors(goal, S).normalize();
    for (let i = 0; i < 4; i++) {
      const T = at ? goal.clone().addScaledVector(f, -tip) : goal;
      const dir = V().subVectors(T, S), d = Math.min(dir.length(), (a.l1 + a.l2) * .995); a.miss = dir.length() - d; dir.normalize();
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
    a.fingers.forEach((js, i) => js.forEach(({ b, ax }, j) => b.quaternion.copy(axis(ax, curl[i] * (i ? [1.35, 1.6, 1.1] : [.35, .6, .9])[j]))));
  }

  // pernas mais juntas, com os pés apoiados
  for (const [k, s] of [['L', 1], ['R', -1]]) { bone('upperleg01.' + k).quaternion.copy(axis(V(0, 0, 1), -s * .1)); bone('foot.' + k).quaternion.copy(axis(V(0, 0, 1), s * .1)); }

  const spine = ['spine05', 'spine04', 'spine03', 'spine02', 'spine01'].map(bone), neck = ['neck01', 'neck02', 'neck03', 'head'].map(bone);
  root.userData = {
    // right/left: { at: alvo na sala, palm, fingers: direções na sala, grip } ; look: [giro, inclinação]
    pose({ left, right, lean = 0, sway = 0, look = [0, 0], tilt = 0, blink = 0, brow = 0, gaze = [0, 0] }) {
      root.updateMatrix(); const inv = root.matrix.clone().invert(), rot = root.quaternion.clone().invert();
      spine.forEach(b => b.quaternion.setFromEuler(new THREE.Euler(lean / 5, 0, sway / 5)));
      neck.forEach(b => b.quaternion.setFromEuler(new THREE.Euler((look[1] - lean * .3) / 4, look[0] / 4, tilt / 4, 'YXZ')));
      for (const k of 'LR') bone('eye.' + k).quaternion.setFromEuler(new THREE.Euler(gaze[1], gaze[0], 0));
      reach(arms[0], right, inv, rot); reach(arms[1], left, inv, rot);
      morph('blink', blink); morph('brow', brow);
    },
    miss: i => arms[i].miss, // quanto faltou para a mão chegar ao alvo
    hand: i => arms[i].holder,
  };
  return root;
}
