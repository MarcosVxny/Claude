// BYD Dolphin Mini com a adesivagem da Camasso. Frente aponta para -z, medidas em metros.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import logoUrl from './marca/logo-camasso.png';

const lerp = THREE.MathUtils.lerp;
// interpola uma tabela [z, ...valores]
function at(table, z) {
  let i = 0; while (i < table.length - 2 && z > table[i + 1][0]) i++;
  const a = table[i], b = table[i + 1], t = THREE.MathUtils.clamp((z - a[0]) / (b[0] - a[0]), 0, 1);
  return a.map((v, k) => lerp(v, b[k], t));
}
// superfície "lofted": seções arredondadas ao longo do comprimento
function loft(table, taper, expo) {
  const NZ = 140, NA = 72, z0 = table[0][0], z1 = table[table.length - 1][0], pos = [], idx = [];
  for (let i = 0; i <= NZ; i++) {
    const z = z0 + (z1 - z0) * i / NZ, [, w, yb, yt] = at(table, z);
    for (let j = 0; j < NA; j++) {
      const a = j / NA * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const fx = Math.sign(c) * Math.abs(c) ** (2 / expo), fy = Math.sign(s) * Math.abs(s) ** (2 / expo);
      const h = (fy + 1) / 2;
      pos.push(fx * (w - taper * h), yb + h * (yt - yb), z);
    }
  }
  for (let i = 0; i < NZ; i++) for (let j = 0; j < NA; j++) {
    const a = i * NA + j, b = i * NA + (j + 1) % NA, c = a + NA, d = b + NA;
    idx.push(a, b, c, b, d, c);
  }
  for (const [ring, flip] of [[0, false], [NZ, true]]) {
    const [, , yb, yt] = at(table, ring ? z1 : z0), center = pos.length / 3;
    pos.push(0, (yb + yt) / 2, ring ? z1 : z0);
    const base = pos.length / 3;
    for (let j = 0; j < NA; j++) pos.push(...pos.slice((ring * NA + j) * 3, (ring * NA + j) * 3 + 3));
    for (let j = 0; j < NA; j++) flip ? idx.push(center, base + j, base + (j + 1) % NA) : idx.push(center, base + (j + 1) % NA, base + j);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// pintura calculada no shader a partir da posição no carro
function paint(env, body) {
  const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .28, metalness: .15, envMap: env, envMapIntensity: .55 });
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vP; varying vec3 vN;\n' + sh.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; vN = normal;');
    sh.fragmentShader = 'varying vec3 vP; varying vec3 vN;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 n = normalize(vN);
      vec3 black = vec3(.006,.008,.010), green = vec3(.0,.36,.07), silver = vec3(.36,.39,.41),
           white = vec3(.82), plastic = vec3(.018,.021,.024), glass = vec3(.028,.045,.058);
      #define BAND(v,a,b) ((v) >= (a) && (v) < (b))
      vec3 c = black;
      ${body ? `
      if (n.z > .55 && vP.z > 1.6) {            // traseira
        float u = abs(vP.x) - .12*(vP.y-.6);
        if (u > .40) c = green;
        if (BAND(u,.40,.45)) c = white;
        if (BAND(u,.57,.68)) c = silver;
      } else if (abs(n.x) > .55) {             // laterais
        float s = vP.z - .62*vP.y;
        if (s >= .02) c = green;
        if (BAND(s,.24,.33)) c = white;
        if (BAND(s,.55,.67)) c = silver;
      } else if (vP.x < .05 && vP.z < -.85) {   // capô e para-choque, lado do motorista
        float u = vP.x + .52*(vP.z+1.9);
        if (BAND(u,-.56,-.11)) c = green;
        if (BAND(u,-.17,-.09)) c = silver;
        if (BAND(u,-.34,-.29)) c = white;
        if (vP.y < .68) { c = black; if (BAND(u,-.40,-.30)) c = silver; if (BAND(u,-.55,-.47)) c = white; }
      }
      float wheel = min(distance(vP.zy, vec2(-1.24,.31)), distance(vP.zy, vec2(1.24,.31)));
      if (wheel < .45 && abs(vP.x) > .55) c = plastic;
      if (vP.y < .34) c = plastic;
      ` : `
      bool roof = n.y > .9 && vP.z > -.12 && vP.z < 1.45;
      bool pillar = abs(n.x) > .5 && (BAND(vP.z,.22,.34) || vP.z > 1.22);
      bool rail = abs(vP.x) > .56 && n.y > .45;
      c = (roof || pillar || rail) ? black : glass;
      if (abs(n.x) > .5 && vP.z > 1.22 && vP.z - .62*vP.y > .62 && vP.y < 1.34) c = silver;
      `}
      diffuseColor.rgb = c;`);
  };
  m.customProgramCacheKey = () => body ? 'body' : 'cabin';
  return m;
}

function textTexture(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  draw(c.getContext('2d'), c, t);
  return t;
}

export function makeCar(renderer) {
  const env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  const std = (color, rough = .5, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, envMap: env, envMapIntensity: .5, ...extra });
  const black = std('#0b0e11', .25), plastic = std('#24282d', .7), rim = std('#59616a', .35, { metalness: .7 }),
    lamp = std('#e9f4ff', .2, { emissive: '#bcd8ff', emissiveIntensity: .7 }), red = std('#7a1016', .2, { emissive: '#c0101c', emissiveIntensity: .7 }),
    amber = std('#ffab2e', .3, { emissive: '#ff8c00', emissiveIntensity: .5 });
  const car = new THREE.Group();
  const add = (geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; car.add(m); return m;
  };
  const box = (w, h, d, x, y, z, mat) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z);

  add(loft([[-1.89, .50, .36, .60], [-1.83, .70, .27, .72], [-1.60, .82, .22, .83], [-1.15, .857, .20, .92], [-.60, .857, .20, .98],
    [.40, .857, .20, 1.02], [1.30, .857, .20, 1.07], [1.70, .84, .25, 1.09], [1.84, .78, .30, 1.05], [1.89, .66, .42, .96]], .05, 5.5), paint(env, true));
  add(loft([[-1.08, .76, .84, .93], [-.62, .79, .86, 1.30], [-.22, .80, .88, 1.50], [.20, .80, .90, 1.575], [.80, .80, .92, 1.58],
    [1.35, .79, .94, 1.53], [1.70, .74, .96, 1.36], [1.82, .66, .97, 1.08]], .17, 4.5), paint(env, false));

  // rodas
  const wheels = [];
  for (const s of [-1, 1]) for (const z of [-1.24, 1.24]) {
    const w = new THREE.Group(); w.position.set(s * .755, .315, z); car.add(w);
    const cylX = (r, len, mat, x) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 36), mat); m.rotation.z = Math.PI / 2; m.position.x = x; m.castShadow = true; w.add(m); };
    cylX(.315, .22, plastic, 0); cylX(.22, .02, black, s * .112); cylX(.06, .04, rim, s * .125);
    for (let k = 0; k < 5; k++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(.02, .19, .065), rim), a = k / 5 * Math.PI * 2;
      spoke.position.set(s * .125, Math.cos(a) * .11, Math.sin(a) * .11); spoke.rotation.x = a; w.add(spoke);
    }
    wheels.push(w);
  }

  for (const s of [-1, 1]) {
    box(.2, .06, .08, s * .87, .98, -.72, black);
    add(new THREE.SphereGeometry(.1, 16, 12), black, s * 1, 1.02, -.72).scale.set(1.1, .75, .8);
    box(.26, .045, .14, s * .5, .715, -1.775, lamp).rotation.set(.3, s * -.45, s * .12);
    box(.14, .05, .03, s * .5, .47, -1.895, amber);
    box(.012, .045, .17, s * .862, .84, -.06, plastic); box(.012, .045, .17, s * .862, .87, .88, plastic);
    box(.012, .55, .012, s * .858, .65, .28, black);
  }
  box(1.26, .07, .05, 0, .98, 1.865, red);          // lanterna traseira
  box(.9, .13, .03, 0, .42, -1.89, plastic);         // grade
  box(.38, .11, .02, 0, .53, -1.902, std('#e8ecef', .5));
  box(.38, .11, .02, 0, .53, 1.9, std('#e8ecef', .5));
  box(1.08, .05, .26, 0, 1.53, 1.5, black).rotation.x = .12;   // aerofólio

  const decal = (tex, w, h) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: .4, polygonOffset: true, polygonOffsetFactor: -2 }));
  // logo na porta dianteira: letras cinza viram brancas, como no adesivo
  const logo = textTexture(978, 314, (g, c, t) => {
    const img = new Image();
    img.onload = () => {
      g.drawImage(img, 0, 0, c.width, c.height);
      const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
      for (let i = 0; i < p.length; i += 4) if (Math.max(p[i], p[i + 1], p[i + 2]) - Math.min(p[i], p[i + 1], p[i + 2]) < 40) p[i] = p[i + 1] = p[i + 2] = 245;
      g.putImageData(d, 0, 0); t.needsUpdate = true; car.userData.onLogo?.();
    };
    img.src = logoUrl;
  });
  for (const s of [-1, 1]) {
    const m = decal(logo, .82, .263); m.position.set(s * .857, .66, -.36); m.rotation.y = s * Math.PI / 2; car.add(m);
  }
  const label = (text, size) => textTexture(1024, 128, g => {
    g.fillStyle = '#fff'; g.font = `700 ${size}px Inter, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 512, 64);
  });
  const slogan = decal(label('SOLUÇÕES PARA IDENTIFICAÇÕES', 56), .76, .095); slogan.position.set(0, .8, 1.897); car.add(slogan);
  const byd = decal(label('B Y D', 90), .5, .062); byd.position.set(0, .655, -1.897); byd.rotation.y = Math.PI; car.add(byd);

  car.userData.wheels = wheels;
  return car;
}
