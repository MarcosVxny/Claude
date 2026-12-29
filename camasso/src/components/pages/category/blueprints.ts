/**
 * Desenhos técnicos em linha (3D) de cada categoria, montados com primitivas simples.
 * Só formas e nomes de partes: nenhuma medida ou valor técnico (cotas sem números, balões numerados).
 * Eixos: x para a direita, y para cima, z para quem olha.
 */
export type V3 = [number, number, number];
export type Line = { a: V3; b: V3; part: number; dash?: boolean };
export type Cyl = { c0: V3; c1: V3; r: number; u: V3; w: V3; part: number; dash?: boolean; idx: number };
export type Dim = { a: V3; b: V3; off: V3 };
export type Model = { lines: Line[]; cyls: Cyl[]; anchors: Record<number, V3>; dims: Dim[] };

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const norm = (a: V3): V3 => mul(a, 1 / (len(a) || 1));
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const vec = { add, sub, mul, len, norm, cross };

function builder() {
  const m: Model = { lines: [], cyls: [], anchors: {}, dims: [] };
  let part = 0;
  const api = {
    m,
    p(n: number) {
      part = n;
    },
    line(a: V3, b: V3, dash = false) {
      m.lines.push({ a, b, part, dash });
    },
    poly(pts: V3[], closed = true, dash = false) {
      for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) api.line(pts[i], pts[(i + 1) % pts.length], dash);
    },
    /** caixa centrada em c; T transforma cada vértice (ex.: inclinar) */
    box(c: V3, w: number, h: number, d: number, T: (v: V3) => V3 = (v) => v, dash = false) {
      const [x, y, z] = c;
      const P = (i: number, j: number, k: number) => T([x + (i - 0.5) * w, y + (j - 0.5) * h, z + (k - 0.5) * d]);
      const v = [P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0), P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1)];
      const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
      E.forEach(([i, j]) => api.line(v[i], v[j], dash));
    },
    /** prisma: perfil (y,z) extrudado em x de x0 a x1 */
    prism(profile: [number, number][], x0: number, x1: number, dash = false) {
      const A = profile.map(([y, z]) => [x0, y, z] as V3);
      const B = profile.map(([y, z]) => [x1, y, z] as V3);
      api.poly(A, true, dash);
      api.poly(B, true, dash);
      A.forEach((a, i) => api.line(a, B[i], dash));
    },
    circle(c: V3, u: V3, w: V3, r: number, n = 36, dash = false, a0 = 0, a1 = Math.PI * 2) {
      const pts: V3[] = [];
      const full = Math.abs(a1 - a0 - Math.PI * 2) < 1e-6;
      for (let i = 0; i <= n - (full ? 1 : 0); i++) {
        const t = a0 + ((a1 - a0) * i) / n;
        pts.push(add(c, add(mul(u, Math.cos(t) * r), mul(w, Math.sin(t) * r))));
      }
      api.poly(pts, full, dash);
    },
    /** cilindro: círculos nas pontas + silhuetas calculadas a cada quadro */
    cyl(c0: V3, c1: V3, r: number, dash = false, n = 40) {
      const ax = norm(sub(c1, c0));
      const tmp: V3 = Math.abs(ax[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      const u = norm(cross(ax, tmp));
      const w = cross(ax, u);
      api.circle(c0, u, w, r, n, dash);
      api.circle(c1, u, w, r, n, dash);
      m.cyls.push({ c0, c1, r, u, w, part, dash, idx: m.lines.length });
    },
    /** retângulo de cantos arredondados no plano (u,w) */
    rrect(c: V3, u: V3, w: V3, W: number, H: number, r: number, dash = false) {
      const pts: V3[] = [];
      const corners: [number, number, number][] = [
        [W / 2 - r, H / 2 - r, 0],
        [-W / 2 + r, H / 2 - r, Math.PI / 2],
        [-W / 2 + r, -H / 2 + r, Math.PI],
        [W / 2 - r, -H / 2 + r, (3 * Math.PI) / 2],
      ];
      corners.forEach(([cx, cy, a]) => {
        for (let i = 0; i <= 6; i++) {
          const t = a + (Math.PI / 2) * (i / 6);
          pts.push(add(c, add(mul(u, cx + Math.cos(t) * r), mul(w, cy + Math.sin(t) * r))));
        }
      });
      api.poly(pts, true, dash);
    },
    anchor(n: number, v: V3) {
      m.anchors[n] = v;
    },
    dim(a: V3, b: V3, off: V3) {
      m.dims.push({ a, b, off });
    },
  };
  return api;
}

const X: V3 = [1, 0, 0];
const Y: V3 = [0, 1, 0];
const Z: V3 = [0, 0, 1];
/** gira em torno de um eixo paralelo a x que passa por `piv` */
const rotX = (ang: number, piv: V3) => (v: V3): V3 => {
  const y = v[1] - piv[1], z = v[2] - piv[2];
  return [v[0], piv[1] + y * Math.cos(ang) - z * Math.sin(ang), piv[2] + y * Math.sin(ang) + z * Math.cos(ang)];
};

function impressora() {
  const b = builder();
  b.p(0);
  b.box([0, 0.3, 0], 1.2, 0.6, 1.5); // corpo
  b.line([-0.6, 0.12, 0.75], [0.6, 0.12, 0.75]);
  [[-0.5, -0.6], [0.5, -0.6], [-0.5, 0.6], [0.5, 0.6]].forEach(([x, z]) => b.box([x, -0.03, z], 0.14, 0.06, 0.14));
  b.p(1); // tampa
  b.prism([[0.6, -0.75], [0.86, -0.75], [0.98, -0.2], [0.92, 0.45], [0.6, 0.75]], -0.6, 0.6);
  b.anchor(1, [0.3, 0.96, -0.2]);
  b.p(2); // rolo de mídia (linha oculta)
  b.cyl([-0.48, 0.74, -0.25], [0.48, 0.74, -0.25], 0.2, true);
  b.cyl([-0.48, 0.74, -0.25], [0.48, 0.74, -0.25], 0.07, true);
  b.anchor(2, [-0.48, 0.74, -0.25]);
  b.p(3); // saída
  b.poly([[-0.45, 0.5, 0.76], [0.45, 0.5, 0.76], [0.45, 0.53, 0.76], [-0.45, 0.53, 0.76]]);
  b.poly([[-0.4, 0.515, 0.76], [0.4, 0.515, 0.76], [0.4, 0.32, 1.12], [-0.4, 0.32, 1.12]]);
  [0.86, 0.95, 1.04].forEach((z) => {
    const t = (z - 0.76) / 0.36;
    b.line([-0.3, 0.515 - t * 0.195, z], [0.1, 0.515 - t * 0.195, z]);
  });
  b.anchor(3, [0.4, 0.32, 1.12]);
  b.p(4); // botão e indicador
  b.circle([0.4, 0.3, 0.76], X, Y, 0.07, 24);
  b.poly([[0.2, 0.27, 0.76], [0.27, 0.27, 0.76], [0.27, 0.33, 0.76], [0.2, 0.33, 0.76]]);
  b.anchor(4, [0.4, 0.3, 0.76]);
  b.p(5); // conexões traseiras
  b.poly([[-0.4, 0.25, -0.76], [-0.22, 0.25, -0.76], [-0.22, 0.35, -0.76], [-0.4, 0.35, -0.76]]);
  b.poly([[-0.1, 0.24, -0.76], [0.12, 0.24, -0.76], [0.12, 0.38, -0.76], [-0.1, 0.38, -0.76]]);
  b.circle([0.32, 0.3, -0.76], X, Y, 0.05, 20);
  b.anchor(5, [0.12, 0.31, -0.76]);
  b.dim([-0.6, 0, 0.75], [0.6, 0, 0.75], [0, -0.28, 0.2]);
  b.dim([0.6, 0, -0.75], [0.6, 0, 0.75], [0.3, -0.28, 0]);
  return b.m;
}

function totem() {
  const b = builder();
  b.p(5);
  b.box([0, 0.04, 0], 0.95, 0.08, 0.75);
  b.anchor(5, [0.47, 0.04, 0.3]);
  b.p(0);
  b.box([0, 1.02, -0.05], 0.6, 1.88, 0.36);
  b.line([-0.3, 0.55, 0.13], [0.3, 0.55, 0.13]);
  b.p(2); // tela
  b.poly([[-0.25, 1.05, 0.135], [0.25, 1.05, 0.135], [0.25, 1.78, 0.135], [-0.25, 1.78, 0.135]]);
  b.poly([[-0.21, 1.09, 0.135], [0.21, 1.09, 0.135], [0.21, 1.74, 0.135], [-0.21, 1.74, 0.135]]);
  b.anchor(2, [0.25, 1.5, 0.135]);
  b.p(1); // webcam
  b.circle([0, 1.86, 0.135], X, Y, 0.03, 18);
  b.circle([0, 1.86, 0.135], X, Y, 0.012, 12);
  b.anchor(1, [0, 1.86, 0.135]);
  b.p(3); // leitor
  b.poly([[-0.14, 0.88, 0.135], [0.14, 0.88, 0.135], [0.14, 0.97, 0.135], [-0.14, 0.97, 0.135]]);
  b.poly([[-0.1, 0.9, 0.135], [0.1, 0.9, 0.135], [0.1, 0.95, 0.135], [-0.1, 0.95, 0.135]]);
  b.anchor(3, [0.14, 0.92, 0.135]);
  b.p(4); // impressora
  b.poly([[-0.16, 0.72, 0.135], [0.16, 0.72, 0.135], [0.16, 0.745, 0.135], [-0.16, 0.745, 0.135]]);
  b.poly([[-0.1, 0.73, 0.135], [0.1, 0.73, 0.135], [0.1, 0.6, 0.26], [-0.1, 0.6, 0.26]]);
  b.box([0, 0.73, -0.02], 0.4, 0.18, 0.24, (v) => v, true);
  b.anchor(4, [0.1, 0.62, 0.25]);
  b.dim([0.3, 0.08, 0.13], [0.3, 1.96, 0.13], [0.3, 0, 0]);
  return b.m;
}

function pdv() {
  const b = builder();
  b.p(0);
  b.box([0, 0.17, 0.1], 1.1, 0.34, 0.8);
  b.p(2); // impressora integrada
  b.box([0.25, 0.43, -0.12], 0.5, 0.18, 0.36);
  b.anchor(2, [0.5, 0.48, -0.12]);
  b.p(3); // saída do cupom
  b.poly([[0.05, 0.52, 0.06], [0.45, 0.52, 0.06], [0.45, 0.52, 0.03], [0.05, 0.52, 0.03]]);
  b.poly([[0.1, 0.52, 0.045], [0.4, 0.52, 0.045], [0.4, 0.78, 0.0], [0.1, 0.78, 0.0]]);
  b.anchor(3, [0.4, 0.78, 0.0]);
  b.p(0); // haste
  b.box([-0.25, 0.48, -0.15], 0.14, 0.3, 0.12);
  b.p(1); // tela inclinada
  const T = rotX(-0.28, [-0.25, 0.95, -0.15]);
  b.box([-0.25, 0.95, -0.15], 0.95, 0.68, 0.06, T);
  b.poly(([[-0.68, 0.66], [0.18, 0.66], [0.18, 1.24], [-0.68, 1.24]] as [number, number][]).map(([x, y]) => T([x, y, -0.115])));
  b.anchor(1, T([0.18, 1.0, -0.115]));
  b.p(4); // conexões
  b.poly([[-0.45, 0.12, -0.301], [-0.3, 0.12, -0.301], [-0.3, 0.2, -0.301], [-0.45, 0.2, -0.301]]);
  b.poly([[-0.2, 0.12, -0.301], [-0.05, 0.12, -0.301], [-0.05, 0.2, -0.301], [-0.2, 0.2, -0.301]]);
  b.poly([[0.05, 0.1, -0.301], [0.28, 0.1, -0.301], [0.28, 0.22, -0.301], [0.05, 0.22, -0.301]]);
  b.anchor(4, [0.28, 0.16, -0.301]);
  b.dim([-0.55, 0, 0.5], [0.55, 0, 0.5], [0, -0.22, 0.15]);
  return b.m;
}

function tela() {
  const b = builder();
  b.p(2); // moldura
  b.box([0, 0, 0], 2.0, 1.2, 0.09);
  b.anchor(2, [1.0, 0.45, 0.045]);
  b.p(1); // área de toque
  b.poly([[-0.92, -0.52, 0.046], [0.92, -0.52, 0.046], [0.92, 0.52, 0.046], [-0.92, 0.52, 0.046]]);
  b.line([-0.6, 0.1, 0.046], [-0.2, 0.25, 0.046], true);
  b.line([-0.2, 0.25, 0.046], [0.25, -0.1, 0.046], true);
  b.circle([0.25, -0.1, 0.046], X, Y, 0.06, 20);
  b.circle([0.25, -0.1, 0.046], X, Y, 0.12, 28, true);
  b.anchor(1, [-0.4, 0.3, 0.046]);
  b.p(3); // conexões laterais
  [-0.35, -0.2, -0.05].forEach((y) => b.poly([[1.001, y, -0.025], [1.001, y + 0.08, -0.025], [1.001, y + 0.08, 0.025], [1.001, y, 0.025]]));
  b.anchor(3, [1.001, -0.15, 0]);
  b.p(0); // suporte de parede (oculto)
  b.box([0, 0, -0.12], 0.9, 0.5, 0.06, (v) => v, true);
  b.dim([-1.0, -0.6, 0.045], [1.0, -0.6, 0.045], [0, -0.22, 0]);
  b.dim([-1.0, -0.6, 0.045], [-1.0, 0.6, 0.045], [-0.22, 0, 0]);
  return b.m;
}

function notebook() {
  const b = builder();
  b.p(0);
  b.box([0, 0.03, 0.2], 1.4, 0.06, 0.95);
  b.p(2); // teclado
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 12; c++) {
      const x = -0.6 + c * 0.1, z = -0.17 + r * 0.09;
      b.poly([[x, 0.061, z], [x + 0.08, 0.061, z], [x + 0.08, 0.061, z + 0.07], [x, 0.061, z + 0.07]]);
    }
  b.anchor(2, [0.55, 0.061, -0.05]);
  b.p(3); // touchpad
  b.rrect([0, 0.061, 0.47], X, Z, 0.42, 0.24, 0.03);
  b.anchor(3, [0.21, 0.061, 0.47]);
  b.p(1); // tela aberta
  const T = rotX(-0.32, [0, 0.06, -0.27]);
  b.box([0, 0.51, -0.29], 1.4, 0.9, 0.04, T);
  b.poly(([[-0.64, 0.12], [0.64, 0.12], [0.64, 0.92], [-0.64, 0.92]] as [number, number][]).map(([x, y]) => T([x, y, -0.268])));
  b.anchor(1, T([0.64, 0.6, -0.268]));
  b.p(4); // conexões
  [0.0, 0.14, 0.28].forEach((z) => b.poly([[0.701, 0.015, z], [0.701, 0.045, z], [0.701, 0.045, z + 0.09], [0.701, 0.015, z + 0.09]]));
  b.anchor(4, [0.701, 0.03, 0.19]);
  b.dim([-0.7, 0, 0.675], [0.7, 0, 0.675], [0, -0.2, 0.15]);
  return b.m;
}

function pulseira() {
  const b = builder();
  const RX = 0.8, RZ = 0.6, H = 0.24;
  const P = (t: number, y: number): V3 => [Math.sin(t) * RX, y, Math.cos(t) * RZ];
  const t0 = -2.55, t1 = 2.75;
  const n = 80;
  b.p(0);
  const top: V3[] = [], bot: V3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    top.push(P(t, H / 2));
    bot.push(P(t, -H / 2));
  }
  b.poly(top, false);
  b.poly(bot, false);
  b.line(top[0], bot[0]);
  b.line(top[n], bot[n]);
  b.p(1); // área de impressão
  const a0 = -0.45, a1 = 0.35;
  b.line(P(a0, H / 2 - 0.03), P(a0, -H / 2 + 0.03));
  b.line(P(a1, H / 2 - 0.03), P(a1, -H / 2 + 0.03));
  [0.05, 0, -0.05].forEach((y, k) => {
    const pts: V3[] = [];
    for (let i = 0; i <= 12; i++) pts.push(P(a0 + 0.08 + ((a1 - a0 - 0.2 - k * 0.12) * i) / 12, y));
    b.poly(pts.map((p) => [p[0] * 1.004, p[1], p[2] * 1.004] as V3), false);
  });
  b.anchor(1, P(-0.05, H / 2));
  b.p(2); // código de barras
  const bars = [0, 0.02, 0.035, 0.06, 0.07, 0.095, 0.12, 0.13, 0.155, 0.17, 0.2, 0.215, 0.24, 0.26, 0.275, 0.3];
  bars.forEach((d) => b.line(P(0.5 + d, 0.07), P(0.5 + d, -0.07)));
  b.anchor(2, P(0.65, -H / 2));
  b.p(3); // fechamento adesivo
  const c = P(-2.45, 0);
  b.rrect([c[0] * 1.02, 0, c[2] * 1.02], norm([Math.cos(-2.45) * RX, 0, -Math.sin(-2.45) * RZ]), Y, 0.16, 0.18, 0.04);
  b.circle([c[0] * 1.025, 0, c[2] * 1.025], norm([Math.cos(-2.45) * RX, 0, -Math.sin(-2.45) * RZ]), Y, 0.035, 16);
  b.anchor(3, [c[0] * 1.02, 0.09, c[2] * 1.02]);
  b.p(4); // ponta de ajuste (sobra)
  const e = P(t1, 0);
  const tan = norm([Math.cos(t1) * RX, 0, -Math.sin(t1) * RZ]);
  const f = add(e, mul(tan, 0.55));
  b.poly([add(top[n], [0, 0, 0]), add(f, [0, H / 2, 0]), add(f, [0, -H / 2, 0]), bot[n]], false);
  b.line(add(f, [0, H / 2, 0]), add(f, [0, -H / 2, 0]));
  b.anchor(4, add(f, [0, 0, 0]));
  return b.m;
}

function etiquetas() {
  const b = builder();
  const cz = -0.6, cy = 0.62, hw = 0.38;
  b.p(1); // rolo
  b.cyl([-hw, cy, cz], [hw, cy, cz], 0.62);
  b.circle([hw, cy, cz], Z, Y, 0.45, 36, true);
  b.anchor(2, [hw, cy + 0.5, cz]);
  b.p(2); // tubete
  b.cyl([-hw - 0.02, cy, cz], [hw + 0.02, cy, cz], 0.22);
  b.cyl([-hw - 0.02, cy, cz], [hw + 0.02, cy, cz], 0.17);
  b.anchor(1, [hw + 0.02, cy - 0.2, cz]);
  b.p(3); // liner
  b.poly([[-hw, 0, cz], [hw, 0, cz], [hw, 0, 1.55], [-hw, 0, 1.55]]);
  b.anchor(3, [-hw, 0, 1.4]);
  b.p(4); // etiquetas em formatos diferentes
  const yy = 0.004;
  b.rrect([0, yy, -0.25], X, Z, 0.6, 0.36, 0.02);
  b.rrect([0, yy, 0.18], X, Z, 0.6, 0.36, 0.12);
  b.circle([0, yy, 0.6], X, Z, 0.19, 40);
  b.circle([0, yy, 0.6], X, Z, 0.02, 10);
  const ov: V3[] = [];
  for (let i = 0; i < 40; i++) {
    const t = (i / 40) * Math.PI * 2;
    ov.push([Math.cos(t) * 0.29, yy, 1.0 + Math.sin(t) * 0.15]);
  }
  b.poly(ov);
  b.poly([[-0.28, yy, 1.24], [0.2, yy, 1.24], [0.29, yy, 1.32], [0.29, yy, 1.44], [0.2, yy, 1.52], [-0.28, yy, 1.52]]);
  b.circle([0.19, yy, 1.38], X, Z, 0.035, 14);
  b.anchor(4, [0.29, yy, 1.0]);
  b.dim([-hw, 0, 0.36], [-hw, 0, -0.07], [-0.2, 0, 0]);
  b.dim([-hw, 0, 1.55], [hw, 0, 1.55], [0, 0, 0.2]);
  return b.m;
}

function ribbons() {
  const b = builder();
  const hw = 0.55;
  b.p(1); // rolo de ribbon
  b.cyl([-hw, 0.55, -0.65], [hw, 0.55, -0.65], 0.42);
  b.anchor(1, [hw, 0.85, -0.65]);
  b.p(2); // tubete
  b.cyl([-hw - 0.04, 0.55, -0.65], [hw + 0.04, 0.55, -0.65], 0.14);
  b.anchor(2, [hw + 0.04, 0.55, -0.65]);
  b.p(4); // rolo recolhedor
  b.cyl([-hw - 0.04, 0.55, 0.75], [hw + 0.04, 0.55, 0.75], 0.16);
  b.cyl([-hw, 0.55, 0.75], [hw, 0.55, 0.75], 0.24);
  b.anchor(4, [hw, 0.79, 0.75]);
  b.p(3); // filme
  const A: V3 = [0, 0.13, -0.65], B: V3 = [0, -0.05, 0.05], C: V3 = [0, 0.31, 0.75];
  [-hw, hw].forEach((x) => {
    b.line([x, A[1], A[2]], [x, B[1], B[2]]);
    b.line([x, B[1], B[2]], [x, C[1], C[2]]);
  });
  b.line([-hw, B[1], B[2]], [hw, B[1], B[2]]);
  b.anchor(3, [hw, 0.05, -0.3]);
  b.p(0); // cabeça de impressão (oculta) e etiqueta
  b.box([0, 0.1, 0.05], 1.3, 0.12, 0.2, (v) => v, true);
  b.poly([[-0.4, -0.08, -0.4], [0.4, -0.08, -0.4], [0.4, -0.08, 0.5], [-0.4, -0.08, 0.5]], true, true);
  return b.m;
}

function unitarizacao() {
  const b = builder();
  const W = 0.62, H = 0.9;
  for (let k = 0; k < 3; k++) {
    const x = (k - 1) * (W + 0.02);
    const z = 0;
    b.p(4); // selagem (borda)
    b.poly([[x - W / 2, -H / 2, z], [x + W / 2, -H / 2, z], [x + W / 2, H / 2, z], [x - W / 2, H / 2, z]]);
    b.poly([[x - W / 2 + 0.05, -H / 2 + 0.05, z + 0.01], [x + W / 2 - 0.05, -H / 2 + 0.05, z + 0.01], [x + W / 2 - 0.05, H / 2 - 0.05, z + 0.01], [x - W / 2 + 0.05, H / 2 - 0.05, z + 0.01]], true, true);
    b.p(1); // tarja colorida
    b.poly([[x - W / 2 + 0.05, H / 2 - 0.2, z + 0.012], [x + W / 2 - 0.05, H / 2 - 0.2, z + 0.012], [x + W / 2 - 0.05, H / 2 - 0.08, z + 0.012], [x - W / 2 + 0.05, H / 2 - 0.08, z + 0.012]]);
    for (let s = 0; s < 6; s++) b.line([x - W / 2 + 0.07 + s * 0.09, H / 2 - 0.2, z + 0.012], [x - W / 2 + 0.13 + s * 0.09, H / 2 - 0.08, z + 0.012]);
    b.p(3); // dados variáveis
    [0.12, 0.06, 0.0].forEach((y, i) => b.line([x - W / 2 + 0.1, y + 0.1, z + 0.012], [x + W / 2 - 0.1 - i * 0.08, y + 0.1, z + 0.012]));
    b.p(2); // abre-fácil (entalhe)
    b.poly([[x + W / 2, H / 2 - 0.32, z], [x + W / 2 - 0.05, H / 2 - 0.35, z], [x + W / 2, H / 2 - 0.38, z]], false);
    b.p(5); // dose (comprimido, oculto)
    b.rrect([x, -0.2, z - 0.02], X, Y, 0.22, 0.12, 0.06, true);
    if (k === 1) {
      b.anchor(1, [x, H / 2 - 0.14, z]);
      b.anchor(3, [x + W / 2 - 0.1, 0.22, z]);
      b.anchor(5, [x, -0.2, z]);
    }
    if (k === 2) {
      b.anchor(2, [x + W / 2, H / 2 - 0.35, z]);
      b.anchor(4, [x + W / 2, -H / 2, z]);
    }
  }
  // perfuração entre embalagens
  b.p(0);
  [-0.5, 0.5].forEach((s) => b.line([s * (W + 0.02), -H / 2, 0], [s * (W + 0.02), H / 2, 0], true));
  b.dim([-1.5 * W - 0.02, -H / 2, 0], [-0.5 * W - 0.02, -H / 2, 0], [0, -0.2, 0]);
  return b.m;
}

const BUILD: Record<string, () => Model> = {
  "impressoras-termicas": impressora,
  totens: totem,
  pdvs: pdv,
  "telas-interativas": tela,
  notebooks: notebook,
  pulseiras: pulseira,
  etiquetas,
  ribbons,
  unitarizacao,
};

/** Modelo centrado e escalado para caber numa esfera de raio 1. */
export function getModel(kind: string): Model | null {
  const f = BUILD[kind];
  if (!f) return null;
  const m = f();
  const pts: V3[] = [...m.lines.flatMap((l) => [l.a, l.b])];
  const min = [0, 1, 2].map((i) => Math.min(...pts.map((p) => p[i])));
  const max = [0, 1, 2].map((i) => Math.max(...pts.map((p) => p[i])));
  const c: V3 = [(min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2];
  const k = 1 / Math.max(...pts.map((p) => len(sub(p, c))));
  const T = (p: V3) => mul(sub(p, c), k);
  return {
    lines: m.lines.map((l) => ({ ...l, a: T(l.a), b: T(l.b) })),
    cyls: m.cyls.map((y) => ({ ...y, c0: T(y.c0), c1: T(y.c1), r: y.r * k })),
    anchors: Object.fromEntries(Object.entries(m.anchors).map(([n, v]) => [n, T(v)])),
    dims: m.dims.map((d) => ({ a: T(d.a), b: T(d.b), off: mul(d.off, k) })),
  };
}
