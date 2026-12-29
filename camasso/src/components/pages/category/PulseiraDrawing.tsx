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
};

const MODELS: Model[] = [
  { key: "premium", label: "Premium", slug: "pulseira-premium-adulto", L: 270, W: 24, lac: 25, lw: 0.89, shoulder: "step", pattern: "zig", rows: 5, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Cores", "7 opções"]] },
  { key: "infantil", label: "Premium Infantil", slug: "pulseira-premium-infantil", L: 210, W: 20, lac: 25, lw: 0.88, shoulder: "step", pattern: "zig", rows: 5, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "20 x 210 mm"], ["Área de impressão", "20 x 150 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Cor", "Branco"]] },
  { key: "neonatal", label: "Premium Neonatal", slug: "pulseira-premium-neonatal", L: 204, W: 26, lac: 0, lw: 1, shoulder: "none", pattern: "none", r1: 5, r2: 3, neo: true,
    specs: [["Dimensões", "26 x 204 mm"], ["Área de impressão", "40 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Modelos", "Branco, ursinho rosa e ursinho azul"]] },
  { key: "soft", label: "Soft", slug: "pulseira-soft", L: 270, W: 24, lac: 26, lw: 0.81, shoulder: "flare", pattern: "sqray", r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "5 dias"], ["Resistência", "Média"], ["Cores", "7 opções"]] },
  { key: "cartucho", label: "Cartucho", slug: "pulseira-cartucho", L: 279, W: 25, lac: 27.5, lw: 0.94, shoulder: "step", pattern: "zig", rows: 5, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "25 x 279 mm (adulto)"], ["Área de impressão", "24 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Transferência térmica"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Compatível com", "ZD510 e HC100"]] },
  { key: "rolo", label: "Classificação em rolo", slug: "pulseira-classificacao-em-rolo", L: 270, W: 15, lac: 26, lw: 0.92, shoulder: "step", pattern: "chev", rows: 4, r1: 1.2, r2: 2,
    specs: [["Dimensões", "15 x 270 mm"], ["Área de impressão", "12 x 110 mm"], ["Material", "BOPP"], ["Impressão", "Térmica direta"], ["Duração mínima", "10 dias"], ["Resistência", "Alta"], ["Cores", "Mais de 20 cores"]] },
  { key: "folha", label: "Classificação em folha", slug: "pulseira-em-folhas", L: 240, W: 18, lac: 18, lw: 1, shoulder: "none", pattern: "sq", r1: 2.5, r2: 2.5,
    specs: [["Dimensões", "18 x 240 mm"], ["Material", "Similar a Tyvek"], ["Impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Cores", "29 opções"]] },
  { key: "dia", label: "DIA (pronto atendimento)", slug: "pulseira-pronto-atendimento", L: 270, W: 24, lac: 28, lw: 0.95, shoulder: "step", pattern: "zig", rows: 4, r1: 1.5, r2: 2.5,
    specs: [["Dimensões", "24 x 270 mm"], ["Área de impressão", "24 x 110 mm"], ["Material", "Papel"], ["Impressão", "Transferência térmica"], ["Duração mínima", "1 dia"], ["Resistência", "Baixa"], ["Cores", "7 opções"]] },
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

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);

export function PulseiraDrawing() {
  const [mi, setMi] = useState(0);
  const [mode, setMode] = useState<"auto" | "flat" | "closed">("auto");
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ mi: 0, mode: "auto" as "auto" | "flat" | "closed", restart: 0 });
  state.current.mi = mi;
  state.current.mode = mode;
  useEffect(() => {
    state.current.restart++;
  }, [mi]);
  const m = MODELS[mi];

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
    let visible = false, raf = 0, dragging = false, cache: { key: string; out: P2[]; pat: P2[][] } | null = null;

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
      if (!cache || cache.key !== model.key) cache = { key: model.key, out: outline(model), pat: pattern(model) };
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
      const polys: Poly[] = [{ pts: cache.out.map(([s, t]) => F(s, t)), closed: true, color: INK, width: 1.5 }];
      cache.pat.forEach((p) => polys.push({ pts: p.map(([s, t]) => F(s, t)), color: INK, width: 1.1 }));
      const mob = W < 640;
      const da = Math.max(0, 1 - e * 4);
      const labels: Label[] = [];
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
      const sFlat = mob ? H * (model.neo ? 0.41 : 0.45) : W * 0.43;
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
          Cada modelo como está no catálogo, com as medidas reais. Veja a pulseira aberta, como sai do rolo, e fechada, como fica no pulso.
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
          <dl className="mt-4 divide-y divide-cm-dark/10">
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
