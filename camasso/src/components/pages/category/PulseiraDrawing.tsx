"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Move3d } from "lucide-react";
import { DIMC, draw, dimLine, INK, type Label, type Poly, type V3 } from "./drawing3d";

/**
 * Desenho técnico das pulseiras Camasso, copiado dos catálogos (formato da pulseira aberta, padrão do lacre,
 * cotas de largura e altura com as medidas da tabela do catálogo). Em 3D a mesma pulseira se fecha como no pulso.
 */
type Model = {
  key: string;
  label: string;
  slug: string;
  L: number;
  W: number;
  /** comprimento do lacre e largura do lacre (fração da largura) */
  lac: number;
  lw: number;
  shoulder: "step" | "flare" | "none";
  pattern: "zig" | "chev" | "sq" | "sqray" | "none";
  rows?: number;
  r1: number;
  r2: number;
  neo?: boolean;
  specs: [string, string][];
  /** cores do catálogo (página "Cores disponíveis") */
  colors: Cor[];
  /** onde vai a cor, como no catálogo: ends = lacre + metade final (área de impressão fica branca); body = corpo todo; full = pulseira toda */
  paint: "ends" | "body" | "full" | "bears" | "estampa";
  /** modelos de conscientização da folha: estampa do catálogo depois do lacre e do bloco branco do QR */
  estampa?: "autismo" | "girassol";
  /** onde vão os dados: std = depois do lacre até a metade; compact = bloco curto perto do lacre; neo = só na cabeça quadrada;
   *  class = pulseira de classificação: o nome da classificação repetido ao longo da pulseira, como nas fotos do catálogo */
  print: "std" | "compact" | "neo" | "class" | "qr";
};
type Cor = { n: string; c: string };

// Cores tiradas das amostras dos catálogos Camasso
const BASE8: Cor[] = [
  { n: "Branco", c: "#ffffff" }, { n: "Verde", c: "#00d951" }, { n: "Azul", c: "#004aad" }, { n: "Amarelo", c: "#fffc00" },
  { n: "Laranja", c: "#ff751f" }, { n: "Vermelho", c: "#ff3131" }, { n: "Roxo", c: "#8c52ff" }, { n: "Cinza", c: "#a6a6a6" },
];
const BASE7 = BASE8.slice(0, 7);
const FOLHA: Cor[] = [
  { n: "Branco", c: "#ffffff" }, { n: "Amarelo", c: "#ffe61d" }, { n: "Amarelo (flúor)", c: "#e1ff01" }, { n: "Azul Claro", c: "#91d8f8" },
  { n: "Azul", c: "#2957a4" }, { n: "Azul Flúor", c: "#0098db" }, { n: "Azul Escuro", c: "#27395f" }, { n: "Prata", c: "#aaabaf" },
  { n: "Cinza", c: "#606062" }, { n: "Preto", c: "#000000" }, { n: "Dourado", c: "#d2ab67" }, { n: "Marrom", c: "#a78b6b" },
  { n: "Rosa Chiclete", c: "#f16ca7" }, { n: "Pink (flúor)", c: "#eb288f" }, { n: "Verde água", c: "#44b98c" }, { n: "Verde (Flúor)", c: "#64ff01" },
  { n: "Verde", c: "#6cbe50" }, { n: "Verde Bandeira", c: "#1f5438" }, { n: "Verde Esmeralda", c: "#007f62" }, { n: "Laranja Claro", c: "#f58634" },
  { n: "Laranja", c: "#ee4e37" }, { n: "Salmão", c: "#f36c59" }, { n: "Laranja (Flúor)", c: "#ff5a01" }, { n: "Roxo", c: "#523e7d" },
  { n: "Rosa", c: "#f16ca7" }, { n: "Vermelho", c: "#ea0945" }, { n: "Lilás Claro", c: "#8d77b5" }, { n: "Vermelho Flúor", c: "#ea0945" },
  { n: "Cereja", c: "#a0324f" },
];
const SO_FOLHA = ["Rosa Chiclete", "Pink (flúor)", "Lilás Claro", "Vermelho Flúor", "Cereja"];
const ROLO = FOLHA.filter((c) => !SO_FOLHA.includes(c.n));
// classificações e cores, como na foto do catálogo (pulseira de classificação em rolo)
const CLASSES = [
  { t: "RISCO DE QUEDA", cor: "Amarelo" },
  { t: "ALERGIA", cor: "Vermelho" },
  { t: "RESTRIÇÃO DE MEMBRO", cor: "Azul" },
  { t: "ALERTA", cor: "Verde" },
  { t: "RISCO NUTRICIONAL", cor: "Laranja" },
  { t: "NÃO REANIMAR", cor: "Roxo" },
  { t: "RISCO DE FUGA", cor: "Rosa" },
];
const NEO: Cor[] = [{ n: "Branco", c: "#ffffff" }, { n: "Ursinho rosa", c: "#f08db4" }, { n: "Ursinho azul", c: "#6fa8dc" }];

const MODELS: Model[] = [
  { key: "premium", label: "Premium", slug: "pulseira-premium-adulto", L: 270, W: 24, lac: 25, lw: 0.89, shoulder: "step", pattern: "zig", rows: 5, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Cores", `${BASE8.length} opções`]], colors: BASE8, paint: "ends", print: "std" },
  { key: "infantil", label: "Premium Infantil", slug: "pulseira-premium-infantil", L: 210, W: 20, lac: 25, lw: 0.88, shoulder: "step", pattern: "zig", rows: 5, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "20 x 210 mm"], ["Área de impressão", "20 x 150 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Cor", "Branco"]], colors: [BASE8[0]], paint: "ends", print: "compact" },
  { key: "neonatal", label: "Premium Neonatal", slug: "pulseira-premium-neonatal", L: 204, W: 26, lac: 0, lw: 1, shoulder: "none", pattern: "none", r1: 5, r2: 3, neo: true,
    specs: [["Dimensões", "26 x 204 mm"], ["Área de impressão", "40 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Modelos", "Branco, ursinho rosa e ursinho azul"]], colors: NEO, paint: "bears", print: "neo" },
  { key: "soft", label: "Soft", slug: "pulseira-soft", L: 270, W: 24, lac: 26, lw: 0.81, shoulder: "flare", pattern: "sqray", r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "5 dias"], ["Resistência", "Média"], ["Cores", `${BASE8.length} opções`]], colors: BASE8, paint: "ends", print: "std" },
  { key: "cartucho", label: "Cartucho", slug: "pulseira-cartucho", L: 279, W: 25, lac: 27.5, lw: 0.94, shoulder: "step", pattern: "zig", rows: 5, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "25 x 279 mm (adulto)"], ["Área de impressão", "24 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Transferência térmica"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Compatível com", "ZD510 e HC100"]], colors: BASE7, paint: "ends", print: "std" },
  { key: "rolo", label: "Classificação em rolo", slug: "pulseira-classificacao-em-rolo", L: 270, W: 15, lac: 26, lw: 0.92, shoulder: "step", pattern: "chev", rows: 4, r1: 1.2, r2: 2,
    specs: [["Dimensões", "15 x 270 mm"], ["Área de impressão", "12 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Cores", `${ROLO.length} opções`]], colors: ROLO, paint: "full", print: "class" },
  { key: "folha", label: "Classificação em folha", slug: "pulseira-em-folhas", L: 240, W: 18, lac: 18, lw: 1, shoulder: "none", pattern: "sq", r1: 2.5, r2: 2.5,
    specs: [["Dimensões", "18 x 240 mm"], ["Material", "Similar a Tyvek"], ["Impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Cores", `${FOLHA.length} opções`]], colors: FOLHA, paint: "full", print: "class" },
  { key: "autismo", label: "Folha Autismo", slug: "pulseira-folha-autismo", L: 240, W: 18, lac: 18, lw: 1, shoulder: "none", pattern: "sq", r1: 2.5, r2: 2.5,
    specs: [["Dimensões", "18 x 240 mm"], ["Material", "Similar a Tyvek"], ["Impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Estampa", "Quebra-cabeça colorido"]], colors: [{ n: "Estampa autismo", c: "#ffffff" }], paint: "estampa", estampa: "autismo", print: "qr" },
  { key: "ocultas", label: "Folha Doenças ocultas", slug: "pulseira-folha-doencas-ocultas", L: 240, W: 18, lac: 18, lw: 1, shoulder: "none", pattern: "sq", r1: 2.5, r2: 2.5,
    specs: [["Dimensões", "18 x 240 mm"], ["Material", "Similar a Tyvek"], ["Impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Estampa", "Girassóis sobre fundo verde"]], colors: [{ n: "Estampa girassol", c: "#ffffff" }], paint: "estampa", estampa: "girassol", print: "qr" },
  { key: "dia", label: "DIA (pronto atendimento)", slug: "pulseira-pronto-atendimento", L: 270, W: 24, lac: 28, lw: 0.95, shoulder: "step", pattern: "zig", rows: 4, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Material", "Papel"], ["Impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Cores", `${BASE7.length} opções`]], colors: BASE7, paint: "body", print: "std" },
];

type P2 = [number, number];
/** reta subdividida a cada ~2 mm (para poder curvar a pulseira) */
function seg(out: P2[], b: P2) {
  const a = out[out.length - 1];
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  for (let i = 1; i <= n; i++) out.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
}
function arc(out: P2[], cs: number, ct: number, r: number, a0: number, a1: number) {
  for (let i = 1; i <= 8; i++) {
    const t = a0 + ((a1 - a0) * i) / 8;
    out.push([cs + Math.cos(t) * r, ct + Math.sin(t) * r]);
  }
}
const mirror = (top: P2[]): P2[] => [...top, ...top.slice(1, -1).reverse().map(([s, t]) => [s, -t] as P2)];

/** contorno da pulseira aberta, em mm: s ao longo do comprimento (lacre em s=0), t na largura */
function outline(m: Model): P2[] {
  const hw = m.W / 2;
  if (m.neo) {
    const bw = 6.85, tw = 5.5, L = m.L;
    const top: P2[] = [[0, 0]];
    seg(top, [0, hw - m.r1]);
    arc(top, m.r1, hw - m.r1, m.r1, Math.PI, Math.PI / 2);
    seg(top, [44, hw]);
    for (let i = 1; i <= 12; i++) {
      const u = i / 12;
      top.push([44 + 10 * u, hw - (hw - bw) * (1 - Math.cos(Math.PI * u)) / 2]);
    }
    seg(top, [180, bw]);
    seg(top, [181.5, tw]);
    seg(top, [L - m.r2, tw]);
    arc(top, L - m.r2, tw - m.r2, m.r2, Math.PI / 2, 0);
    seg(top, [L, 0]);
    return mirror(top);
  }
  const hl = (m.W * m.lw) / 2;
  const top: P2[] = [[0, 0]];
  seg(top, [0, hl - m.r1]);
  arc(top, m.r1, hl - m.r1, m.r1, Math.PI, Math.PI / 2);
  if (m.shoulder === "step") {
    seg(top, [m.lac - 1.2, hl]);
    seg(top, [m.lac, hw]);
  } else if (m.shoulder === "flare") {
    seg(top, [m.lac - 2, hl]);
    for (let i = 1; i <= 12; i++) {
      const u = i / 12;
      top.push([m.lac - 2 + 9 * u, hl + ((hw - hl) * (1 - Math.cos(Math.PI * u))) / 2]);
    }
  }
  seg(top, [m.L - m.r2, hw]);
  arc(top, m.L - m.r2, hw - m.r2, m.r2, Math.PI / 2, 0);
  seg(top, [m.L, 0]);
  return mirror(top);
}

/** padrão do lacre (como nos catálogos) */
function pattern(m: Model): P2[][] {
  const out: P2[][] = [];
  const hl = (m.W * m.lw) / 2;
  if (m.neo) {
    const slot: P2[] = [];
    for (let i = 0; i <= 12; i++) {
      const t = -8 + (16 * i) / 12;
      slot.push([45 + 1.4 * (1 - (t / 8) ** 2), t]);
    }
    out.push(slot);
    return out;
  }
  const a = m.lac * 0.16, b = m.lac * 0.8;
  if (m.pattern === "zig" || m.pattern === "chev") {
    const rows = m.rows ?? 5;
    const amp = ((b - a) / rows) * 0.75;
    const peaks = m.pattern === "zig" ? 4 : 3;
    for (let i = 0; i < rows; i++) {
      const s0 = a + (i * (b - a - amp)) / Math.max(1, rows - 1);
      const row: P2[] = [];
      for (let j = 0; j <= peaks * 2; j++) {
        const t = -hl * 0.7 + (j * 1.4 * hl) / (peaks * 2);
        const up = m.pattern === "zig" ? j % 2 === 1 : j % 2 === 0;
        row.push([s0 + (up ? amp : 0), t]);
      }
      out.push(row);
      if (m.pattern === "chev" && i < rows - 1) {
        [-hl * 0.7 + (1.4 * hl) / 3, -hl * 0.7 + (2 * 1.4 * hl) / 3].forEach((t) => out.push([[s0 + amp, t], [s0 + amp + amp * 0.55, t]]));
      }
    }
  }
  if (m.pattern === "sq" || m.pattern === "sqray") {
    const sc = m.pattern === "sqray" ? m.lac * 0.42 : m.lac * 0.5;
    const q = Math.min(m.lac * 0.3, hl * 0.72);
    const g = q * 0.62;
    const sq = (cs: number, ct: number, d: number, open: number): P2[] => {
      const pts: P2[] = [[cs - d, ct - d], [cs + d, ct - d], [cs + d, ct + d], [cs - d, ct + d], [cs - d, ct - d]];
      return open ? pts.slice(0, 4) : pts;
    };
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([i, j]) => {
      out.push(sq(sc + i * g, j * g, q * 0.5, 0));
      out.push(sq(sc + i * g, j * g, q * 0.26, 1));
    });
    out.push([[sc - g * 1.6, 0], [sc - g * 0.3, 0]]);
    out.push([[sc + g * 0.3, 0], [sc + g * 1.6, 0]]);
    out.push([[sc, -g * 1.6], [sc, -g * 0.3]]);
    out.push([[sc, g * 0.3], [sc, g * 1.6]]);
    if (m.pattern === "sqray") {
      const s1 = sc + g * 1.85;
      [-0.6, -0.3, 0, 0.3, 0.6].forEach((k) => out.push([[s1, k * hl], [s1 + 4, k * hl * 0.35]]));
    }
  }
  return out;
}

/** meia-largura da pulseira em s (pela borda de cima do contorno) */
function widthFn(out: P2[]) {
  const top: P2[] = [];
  for (const p of out) {
    if (top.length && p[0] < top[top.length - 1][0] - 1e-6) break;
    if (p[1] >= 0) top.push(p);
  }
  return (s: number) => {
    for (let i = 1; i < top.length; i++)
      if (top[i][0] >= s) {
        const [s0, t0] = top[i - 1], [s1, t1] = top[i];
        return s1 - s0 < 1e-6 ? Math.max(t0, t1) : t0 + ((t1 - t0) * (s - s0)) / (s1 - s0);
      }
    return 0;
  };
}

/** faixas da pulseira pintadas na cor escolhida, como na página de cores do catálogo */
function paintRanges(m: Model): [number, number][] {
  if (m.paint === "full") return [[0, m.L]];
  if (m.paint === "body") return [[m.lac, m.L]];
  if (m.paint === "ends") return [[0, m.lac], [m.L / 2, m.L]];
  return [];
}

// código de barras e QR de exemplo (fixos, para o desenho não "piscar")
const BARS = [1, 0, 2, 1, 1, 0, 3, 1, 2, 0, 1, 1, 0, 2, 1, 3, 0, 1, 2, 1, 1, 0, 2, 2, 1, 0, 1, 3, 1, 0, 2, 1];
const QR = (() => {
  const n = 9, g: number[][] = [];
  for (let i = 0; i < n; i++) {
    g.push([]);
    for (let j = 0; j < n; j++) {
      const f = (a: number, b: number) => i >= a && i < a + 3 && j >= b && j < b + 3;
      const fin = f(0, 0) || f(0, 6) || f(6, 0);
      g[i].push(fin ? ((i % 6 === 1 && j % 6 === 1) || !(i % 6 === 1 || j % 6 === 1) ? 1 : 0) : (i * 7 + j * 13 + i * j) % 3 === 0 ? 1 : 0);
    }
  }
  return g;
})();

/** dados impressos de exemplo: regra Camasso = depois do lacre e nunca passando da metade da pulseira */
function printLayout(m: Model) {
  const hw = m.W / 2;
  if (m.print === "neo") return { s0: 4, s1: 41, lines: ["RN DE MARIA DA SILVA", "Nasc.: 12/05/2025  08:42", "Pront.: 004587  Sexo: F"], size: 2.15, gap: 3.4, t0: hw * 0.42, qr: 8, bars: 0 };
  if (m.print === "compact") return { s0: m.lac + 3, s1: m.lac + 58, lines: ["JOÃO P. DA SILVA", "Nasc.: 03/09/2019", "Pront.: 004587"], size: 2.5, gap: 4, t0: hw * 0.5, qr: 11, bars: 0 };
  const narrow = m.W < 17;
  return {
    s0: m.lac + 3,
    s1: m.L / 2 - 2,
    lines: narrow ? ["MARIA DA SILVA", "Pront.: 004587"] : ["MARIA DA SILVA", "Nasc.: 12/05/1985   Sexo: F", "Mãe: Ana Maria da Silva", "Pront.: 004587"],
    size: narrow ? 2.4 : 2.45,
    gap: narrow ? 4 : 4.1,
    t0: narrow ? hw * 0.34 : hw * 0.62,
    qr: narrow ? 9 : 12,
    bars: narrow ? 22 : 26,
  };
}

const sFlatNow = (W: number, H: number, mob: boolean, m: Model) => (mob ? H * (m.neo ? 0.41 : 0.45) : W * 0.43);

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

export function PulseiraDrawing() {
  const [mi, setMi] = useState(0);
  const [mode, setMode] = useState<"auto" | "flat" | "closed">("auto");
  const [ci, setCi] = useState(0);
  const [printOn, setPrintOn] = useState(true);
  const [cls, setCls] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ mi: 0, mode: "auto" as "auto" | "flat" | "closed", restart: 0, ci: 0, printOn: true, cls: 0 });
  state.current.mi = mi;
  state.current.mode = mode;
  state.current.ci = ci;
  state.current.printOn = printOn;
  state.current.cls = cls;
  const m = MODELS[mi];
  const colorIdx = (name: string) => Math.max(0, MODELS[mi].colors.findIndex((c) => c.n === name));
  useEffect(() => {
    state.current.restart++;
    // classificação: começa em "Risco de queda" na cor amarela, como na foto do catálogo
    setCls(0);
    setCi(MODELS[mi].print === "class" ? Math.max(0, MODELS[mi].colors.findIndex((c) => c.n === CLASSES[0].cor)) : 0);
  }, [mi]);
  const pickClass = (i: number) => {
    setCls(i);
    setCi(colorIdx(CLASSES[i].cor));
  };
  const pickColor = (i: number) => {
    setCi(i);
    const k = CLASSES.findIndex((c) => c.cor === m.colors[i].n);
    if (m.print === "class" && k >= 0) setCls(k);
  };

  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const ctx = cv.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width;
      H = r.height;
      cv.width = W * dpr;
      cv.height = H * dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    let k = 0, yaw = 0, pitch = 0, prog = reduce ? 1 : 0, clock = 0, last = performance.now(), seen = -1;
    let visible = false, raf = 0, dragging = false, cache: { key: string; out: P2[]; pat: P2[][]; w: (s: number) => number } | null = null;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const st = state.current;
      if (seen !== st.restart) {
        seen = st.restart;
        prog = reduce ? 1 : 0;
        clock = 0;
        k = 0;
      }
      const model = MODELS[st.mi];
      if (!cache || cache.key !== model.key) {
        const out = outline(model);
        cache = { key: model.key, out, pat: pattern(model), w: widthFn(out) };
      }
      prog = Math.min(1, prog + dt / 2.2);
      if (prog >= 1) clock += dt;
      // automático: aberta 4 s, fecha, gira 6 s, abre de novo
      let target = 0;
      if (st.mode === "closed") target = 1;
      else if (st.mode === "auto" && !reduce) target = clock % 12 > 4 && clock % 12 < 10.5 ? 1 : 0;
      k += Math.sign(target - k) * Math.min(Math.abs(target - k), dt / 1.5);
      const e = ease(k);
      if (!dragging) {
        if (e > 0.02) {
          yaw += dt * 0.5 * e;
          pitch += (0.42 - pitch) * Math.min(1, dt * 2);
        } else {
          const tgt = Math.round(yaw / (Math.PI * 2)) * Math.PI * 2;
          yaw += (tgt - yaw) * Math.min(1, dt * 3);
          pitch += (0 - pitch) * Math.min(1, dt * 3);
        }
      }

      const L = model.L;
      const overlap = model.neo ? 34 : model.lac + 4;
      const C = L - overlap;
      const R = C / (Math.PI * 2);
      const U = L / 2 + 20;
      const F = (s: number, t: number): V3 => {
        let len = s, n = 0;
        if (e > 1e-4) {
          const Rk = R / e;
          const th = s / Rk;
          const r = Rk + (1.8 * e * th) / (Math.PI * 2);
          len = r * Math.sin(th);
          n = Rk - r * Math.cos(th);
        }
        const cx = L / 2 + (0 - L / 2) * e, cn = R * e;
        return [(len - cx) / U, t / U, -(n - cn) / U];
      };
      const flat = (s: number, t: number): V3 => [(s - L / 2) / U, t / U, 0];
      const polys: Poly[] = [];
      const labels: Label[] = [];
      const mob = W < 640;
      const da = Math.max(0, 1 - e * 4);
      // cor escolhida: faixas em pequenos quadriláteros para acompanhar a pulseira quando ela fecha
      const cor = model.colors[Math.min(st.ci, model.colors.length - 1)];
      const wf = cache.w;
      const quad = (a0: number, a1: number, t0: number, t1: number, fill: string, alpha = 0.95) =>
        polys.push({ pts: [F(a0, t0), F(a1, t0), F(a1, t1), F(a0, t1)], fill, under: true, alpha });
      if (cor.c !== "#ffffff")
        for (const [r0, r1] of paintRanges(model))
          for (let q = r0; q < r1; q += 3) {
            const q1 = Math.min(r1, q + 3.2), w = Math.min(wf(q + 0.01), wf(Math.min(q1, model.L - 0.01)));
            quad(q, q1, -w, w, cor.c);
          }
      // folha Autismo / Doenças ocultas: estampa do catálogo depois do lacre e do bloco branco do QR (20 mm)
      if (model.paint === "estampa") {
        const s0 = model.lac + 20, hw = model.W / 2;
        if (model.estampa === "autismo") {
          const PZ = ["#f5e11a", "#e8262c", "#1aa6e0", "#2b3a8f"], cw = 4.5, rows = 3, rh = model.W / rows;
          for (let q = s0, c = 0; q < model.L - 0.01; q += cw, c++)
            for (let r = 0; r < rows; r++) quad(q, Math.min(model.L, q + cw + 0.05), -hw + r * rh, -hw + (r + 1) * rh + 0.05, PZ[(c + r * 2) % 4], 1);
          // encaixes do quebra-cabeça
          for (let q = s0, c = 0; q + cw < model.L - 1.5; q += cw, c++)
            for (let r = 0; r < rows; r++) {
              const cs = q + cw, ct = -hw + (r + 0.5) * rh, col = PZ[(c + r * 2) % 4];
              polys.push({ pts: Array.from({ length: 11 }, (_, k) => F(cs + Math.cos((k / 10) * Math.PI * 2) * 1.05, ct + Math.sin((k / 10) * Math.PI * 2) * 1.05)), fill: col, under: true, alpha: 1 });
            }
        } else {
          for (let q = s0; q < model.L - 0.01; q += 3) quad(q, Math.min(model.L, q + 3.2), -hw, hw, "#5f9f57", 1);
          const circ = (cs: number, cc: number, r: number): V3[] => Array.from({ length: 14 }, (_, k) => F(cs + Math.cos((k / 13) * Math.PI * 2) * r, cc + Math.sin((k / 13) * Math.PI * 2) * r));
          for (let q = s0 + 4, i = 0; q < model.L - 3; q += 6.2, i++) {
            const ct = [3.6, -3.2, 0.4, -4.6, 4.4][i % 5], rr = [2.6, 2, 2.9, 1.8, 2.3][i % 5];
            polys.push({ pts: circ(q, ct, rr), fill: "#f2b21b", under: true, alpha: 1 });
            polys.push({ pts: circ(q, ct, rr * 0.42), fill: "#3a2312", under: true, alpha: 1 });
          }
        }
      }
      // neonatal ursinho: ursinhos no corpo, como no catálogo
      if (model.paint === "bears" && cor.c !== "#ffffff")
        for (let q = 62, i = 0; q < 172; q += 15, i++) {
          const ct = i % 2 ? 1.6 : -1.6, circ = (cs: number, cc: number, r: number): V3[] => Array.from({ length: 13 }, (_, j) => F(cs + Math.cos((j / 12) * Math.PI * 2) * r, cc + Math.sin((j / 12) * Math.PI * 2) * r));
          polys.push({ pts: circ(q, ct, 2.2), fill: cor.c, under: true, alpha: 0.9 });
          polys.push({ pts: circ(q - 1.6, ct + 1.8, 0.85), fill: cor.c, under: true, alpha: 0.9 });
          polys.push({ pts: circ(q + 1.6, ct + 1.8, 0.85), fill: cor.c, under: true, alpha: 0.9 });
        }
      // dados impressos (exemplo): texto, código de barras e QR, só na área de impressão
      if (st.printOn && model.print === "qr") {
        // QR Code no bloco branco logo depois do lacre, como na faixa do catálogo
        const q0 = model.lac + 4, qs = 12, qm = qs / 9;
        QR.forEach((row, i) => row.forEach((b, j) => b && quad(q0 + j * qm, q0 + (j + 1) * qm, qs / 2 - (i + 1) * qm, qs / 2 - i * qm, "#141414", 1)));
      } else if (st.printOn && model.print === "class") {
        // nome da classificação repetido ao longo da pulseira (depois do lacre), como nas fotos do catálogo
        const pxmm = sFlatNow(W, H, mob, model) / U;
        const ta = Math.max(0, 1 - e * 5);
        const tx = CLASSES[st.cls].t, size = model.W * 0.3, len = tx.length * size * 0.66;
        const color = "#141414"; // impressão térmica é sempre preta, como no catálogo
        for (let c = model.lac + 6 + len / 2; c + len / 2 < model.L - 4; c += len + 14)
          labels.push({ p: flat(c, 0), text: tx, align: "center", size: size * pxmm, weight: 800, color, alpha: ta, rot: mob ? (Math.PI / 2) * (1 - e) : 0 });
      } else if (st.printOn) {
        const pl = printLayout(model);
        const pxmm = (sFlatNow(W, H, mob, model) + 0) / U;
        const ta = Math.max(0, 1 - e * 5);
        pl.lines.forEach((tx, i) =>
          labels.push({ p: flat(pl.s0, pl.t0 - i * pl.gap), text: tx, align: "left", size: pl.size * pxmm, weight: i === 0 ? 700 : 500, color: "#141414", alpha: ta, rot: mob ? (Math.PI / 2) * (1 - e) : 0 }),
        );
        const hwp = Math.min(wf(pl.s1 - pl.qr), model.W / 2) * 0.78;
        const qrS = pl.s1 - pl.qr, qm = pl.qr / 9;
        QR.forEach((row, i) => row.forEach((b, j) => b && quad(qrS + j * qm, qrS + (j + 1) * qm, pl.qr / 2 - (i + 1) * qm, pl.qr / 2 - i * qm, "#141414", 1)));
        if (pl.bars) {
          let q = qrS - 3 - pl.bars;
          for (const b of BARS) {
            const bw = 0.32 + b * 0.32;
            if (q + bw > qrS - 3) break;
            quad(q, q + bw, -hwp, hwp, "#141414", 1);
            q += bw + 0.45;
          }
        }
      }
      polys.push({ pts: cache.out.map(([s, t]) => F(s, t)), closed: true, color: INK, width: 1.5 });
      cache.pat.forEach((p) => polys.push({ pts: p.map(([s, t]) => F(s, t)), color: INK, width: 1.1 }));
      if (da > 0) {
        const hw = model.W / 2;
        if (model.neo) polys.push({ pts: [flat(-6, -17), flat(L + 6, -17), flat(L + 6, 17), flat(-6, 17)], closed: true, color: DIMC, width: 1, alpha: da });
        const yb = -hw - (model.neo ? 26 : 16);
        polys.push(...dimLine(flat(0, -hw), flat(L, -hw), [0, (yb + hw) / U, 0], da));
        labels.push({ p: flat(L / 2, yb - (mob ? 15 : 7)), text: mob ? `Altura\n${L} mm` : `Altura ${L} mm`, alpha: da });
        const xr = model.neo ? -16 : L + 14;
        polys.push(...dimLine(flat(model.neo ? 0 : L, -hw), flat(model.neo ? 0 : L, hw), [(xr - (model.neo ? 0 : L)) / U, 0, 0], da));
        labels.push({ p: flat(xr + (model.neo ? (mob ? -6 : -5) : mob ? 12 : 5), 0), text: `Largura\n${model.W} mm`, align: mob ? "center" : model.neo ? "right" : "left", alpha: da });
        if (model.lac) {
          const yt = hw + 12;
          polys.push(...dimLine(flat(0, hw), flat(model.lac, hw), [0, (yt - hw) / U, 0], da));
          labels.push({ p: flat(model.lac / 2, yt + 7), text: "Lacre", alpha: da });
        }
      }
      // celular: aberta fica em pé, como no catálogo (lacre em cima); ao fechar volta a deitar
      const sFlat = sFlatNow(W, H, mob, model);
      const sClosed = (Math.min(W, H) * 0.3) / (R / U);
      const cam = { yaw, pitch, D: 4, scale: sFlat + (sClosed - sFlat) * e, cy: mob && model.neo ? H * 0.05 * (1 - e) : 0, roll: mob ? (Math.PI / 2) * (1 - e) : 0 };
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, W, H, polys, labels, cam, prog);
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: 0.15 });
    io.observe(cv);

    let px = 0, py = 0;
    const down = (ev: PointerEvent) => {
      if (k < 0.5) return;
      dragging = true;
      px = ev.clientX;
      py = ev.clientY;
      cv.setPointerCapture(ev.pointerId);
    };
    const move = (ev: PointerEvent) => {
      if (!dragging) return;
      yaw += (ev.clientX - px) * 0.01;
      pitch = Math.max(-0.3, Math.min(1.3, pitch + (ev.clientY - py) * 0.006));
      px = ev.clientX;
      py = ev.clientY;
    };
    const up = () => (dragging = false);
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    frame(performance.now());
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
    };
  }, []);

  const pill = (on: boolean) => `rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors ${on ? "bg-cm-green-dark text-white" : "text-cm-dark hover:bg-cm-dark/5"}`;
  return (
    <section className="py-[clamp(64px,8vw,120px)]">
      <div className="cm-container" data-reveal>
        <h2 className="max-w-[900px] text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[38px] lg:text-[45px]">
          Desenho técnico das <span className="text-cm-green-dark">nossas pulseiras</span>
        </h2>
        <p className="mt-4 max-w-[720px] text-pretty text-[17px] leading-[27px] text-cm-text">
          Cada modelo como está no catálogo, com as medidas e as cores reais. Escolha a cor, veja onde vão os dados impressos e a pulseira aberta, como sai do rolo, ou fechada, como fica no pulso.
        </p>
      </div>
      <div className="cm-container mt-8 flex flex-wrap gap-2" data-reveal>
        {MODELS.map((x, i) => (
          <button
            key={x.key}
            type="button"
            onClick={() => setMi(i)}
            aria-pressed={i === mi}
            className={`rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${i === mi ? "border-cm-green-dark bg-cm-green-dark text-white" : "border-cm-dark/15 bg-white text-cm-dark hover:border-cm-green-dark/50"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="cm-container mt-6 grid gap-5 lg:grid-cols-[1fr_320px] lg:gap-6">
        <div className="cm-blueprint relative aspect-[0.66] overflow-hidden rounded-[28px] bg-white shadow-[0_14px_50px_rgba(6,31,30,0.08)] sm:aspect-[1.9]" data-reveal>
          <canvas ref={canvas} role="img" aria-label={`Desenho técnico da pulseira ${m.label}`} className="absolute inset-0 size-full touch-pan-y" />
          <div className="absolute right-3 top-3 flex rounded-full bg-white/90 p-1 shadow-[0_2px_10px_rgba(6,31,30,0.08)] backdrop-blur">
            <button type="button" className={pill(mode === "flat")} onClick={() => setMode("flat")}>Aberta</button>
            <button type="button" className={pill(mode === "closed")} onClick={() => setMode("closed")}>Fechada 3D</button>
            <button type="button" className={pill(mode === "auto")} onClick={() => setMode("auto")}>Auto</button>
          </div>
          <span className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 text-[12.5px] font-medium text-cm-text">
            <Move3d size={15} /> <span className="sm:hidden">Arraste</span><span className="hidden sm:inline">Fechada, arraste para girar</span>
          </span>
          <span className="pointer-events-none absolute bottom-4 right-4 hidden font-mono sm:block text-[11px] uppercase tracking-[0.14em] text-cm-text/70">Fonte: catálogo Camasso</span>
        </div>
        <div key={m.key} className="tl-card-lite rounded-[24px] bg-white p-6 shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
          <h3 className="text-[21px] font-semibold text-cm-dark">Pulseira {m.label}</h3>
          {m.estampa ? (
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="text-[13px] font-medium text-cm-text">Estampa</span>
              <span className="text-[13.5px] font-semibold text-cm-dark">{m.estampa === "autismo" ? "Quebra-cabeça colorido" : "Girassóis sobre fundo verde"}</span>
            </div>
          ) : (
          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[13px] font-medium text-cm-text">Cor</span>
              <span className="text-[13.5px] font-semibold text-cm-dark">{m.colors[Math.min(ci, m.colors.length - 1)].n}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Cor da pulseira">
              {m.colors.map((c, i) => (
                <button
                  key={c.n}
                  type="button"
                  role="radio"
                  aria-checked={i === ci}
                  aria-label={c.n}
                  title={c.n}
                  onClick={() => pickColor(i)}
                  className={`size-7 rounded-full border transition-transform hover:scale-110 ${i === ci ? "ring-2 ring-cm-green-dark ring-offset-2" : ""} ${c.c === "#ffffff" ? "border-cm-dark/25" : "border-black/10"}`}
                  style={{ background: c.n.startsWith("Ursinho") ? `radial-gradient(circle at 50% 55%, ${c.c} 0 34%, #fff 36%)` : c.c }}
                />
              ))}
            </div>
          </div>
          )}
          <div className="mt-4 flex items-center justify-between gap-3 rounded-[14px] bg-cm-muted px-3.5 py-2.5">
            <span className="text-[14px] font-medium text-cm-dark">{m.print === "class" ? "Com impressão (classificação)" : m.print === "qr" ? "Com impressão (QR Code)" : "Com impressão (dados do paciente)"}</span>
            <button type="button" role="switch" aria-checked={printOn} aria-label="Com impressão" onClick={() => setPrintOn((v) => !v)} className={`relative h-6 w-11 min-w-11 max-w-11 shrink-0 rounded-full p-0 transition-colors ${printOn ? "bg-cm-green-dark" : "bg-cm-dark/20"}`}>
              <span className={`absolute left-0 top-0.5 size-5 rounded-full bg-white shadow transition-transform ${printOn ? "translate-x-[22px]" : "translate-x-0.5"}`} />
            </button>
          </div>
          {m.print === "class" && printOn && (
            <div className="mt-3">
              <span className="text-[13px] font-medium text-cm-text">Classificação</span>
              <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Classificação impressa">
                {CLASSES.map((c, i) => {
                  const cc = m.colors[colorIdx(c.cor)].c;
                  return (
                    <button
                      key={c.t}
                      type="button"
                      role="radio"
                      aria-checked={i === cls}
                      onClick={() => pickClass(i)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-semibold transition-colors ${i === cls ? "border-cm-green-dark bg-cm-green-dark text-white" : "border-cm-dark/15 bg-white text-cm-dark hover:border-cm-green"}`}
                    >
                      <span aria-hidden className="size-2.5 rounded-full border border-black/10" style={{ background: cc }} />
                      {c.t.charAt(0) + c.t.slice(1).toLowerCase()}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <p className="mt-2 text-[12.5px] leading-[18px] text-cm-text">{m.print === "qr" ? "A estampa é a do catálogo; o QR Code vai no bloco branco, logo depois do lacre." : m.print === "class" ? "A classificação vai impressa ao longo da pulseira, depois do lacre; cada cor tem a sua, como no catálogo." : m.print === "neo" ? "Na Neonatal os dados vão só na parte quadrada." : m.print === "compact" ? "Na Infantil os dados ficam num bloco curto, logo depois do lacre." : "Os dados vão depois do lacre e nunca passam da metade da pulseira."} Dados de exemplo.</p>
          <dl className="mt-3 divide-y divide-cm-dark/10">
            {m.specs.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5 text-[14.5px]">
                <dt className="text-cm-text">{k}</dt>
                <dd className="text-right font-semibold text-cm-dark">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={`/insumos/pulseiras/${m.slug}/`} className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-cm-green-dark hover:underline">
            Ver produto <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
