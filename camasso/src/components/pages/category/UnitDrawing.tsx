"use client";

import { useEffect, useRef, useState } from "react";
import { Move3d } from "lucide-react";
import { DIMC, draw, dimLine, INK, type Label, type Poly, type V3 } from "./drawing3d";

/**
 * Medidas das embalagens de unitarização, como no catálogo ("Medidas disponíveis"): 5 tamanhos em escala,
 * o que cabe em cada um, selagem e tarja colorida. Rendimento por bobina e material também do catálogo.
 */
const SIZES = [
  { w: 60, h: 60, what: "Comprimido\nem blister", rend: "Rolos com 10.000 e 15.000 unidades", icon: "blister" },
  { w: 60, h: 100, what: "Ampolas\naté 3 ml", rend: "Rolos com 5.000 e 10.000 unidades", icon: "ampola" },
  { w: 70, h: 130, what: "Ampolas e frascos\naté 10 ml", rend: "Rolos com 5.000 e 7.500 unidades", icon: "frasco" },
  { w: 90, h: 150, what: "Frasco + Ampola", rend: "Rolos com 5.000 unidades", icon: "frascoAmpola" },
  { w: 90, h: 180, what: "Kit de vários\nprodutos", rend: "Rolos com 5.000 unidades", icon: "kit" },
] as const;
const TARJA = ["#e8222b", "#2f5fb3", "#f47b20", "#9bc86a", "#e75aa1"];
const MATERIAL: [string, string][] = [
  ["Material", "Filme BOPP (branco perolado + transparente ou branco frente/verso)"],
  ["Espessura", "30 micras por parede (total ≤ 65 micras)"],
  ["Transparência", "Frente cristal com 95% de transparência"],
  ["Impressão", "Transferência térmica (ribbon)"],
  ["Selagem", "138 °C a 145 °C"],
];

type P2 = [number, number];
const rot = (pts: P2[], a: number, cx: number, cy: number): P2[] =>
  pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
const rr = (cx: number, cy: number, w: number, h: number, r: number): P2[] => {
  const out: P2[] = [];
  const c: [number, number, number][] = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI], [w / 2 - r, -h / 2 + r, (3 * Math.PI) / 2]];
  c.forEach(([x, y, a]) => {
    for (let i = 0; i <= 5; i++) out.push([cx + x + Math.cos(a + (Math.PI / 2) * (i / 5)) * r, cy + y + Math.sin(a + (Math.PI / 2) * (i / 5)) * r]);
  });
  return out;
};
const ampola = (cx: number, cy: number, s: number): P2[] => {
  const w = 6 * s, h = 30 * s;
  return [[cx - w, cy - h], [cx + w, cy - h], [cx + w, cy + h * 0.45], [cx + w * 0.45, cy + h * 0.62], [cx + w * 0.6, cy + h * 0.72], [cx, cy + h * 1.05], [cx - w * 0.6, cy + h * 0.72], [cx - w * 0.45, cy + h * 0.62], [cx - w, cy + h * 0.45], [cx - w, cy - h]];
};
const frasco = (cx: number, cy: number, s: number): P2[][] => {
  const w = 17 * s, h = 22 * s;
  return [
    [[cx - w, cy - h], [cx + w, cy - h], [cx + w, cy + h * 0.55], [cx + w * 0.5, cy + h], [cx - w * 0.5, cy + h], [cx - w, cy + h * 0.55], [cx - w, cy - h]],
    rr(cx, cy + h + 3 * s, w * 1.1, 6 * s, 1.5 * s),
  ];
};
function icon(kind: string, cx: number, cy: number, w: number, h: number): P2[][] {
  if (kind === "blister") return [rr(cx, cy, 26, 18, 2.5), rot(rr(cx, cy, 15, 6.5, 3.2), -1.2, cx, cy)];
  if (kind === "ampola") return [rot(ampola(cx, cy, 1), -0.25, cx, cy)];
  if (kind === "frasco") return frasco(cx, cy, 1.1);
  if (kind === "frascoAmpola") return [...frasco(cx - 12, cy - 12, 0.95), rot(ampola(cx + 22, cy + 12, 0.95), -0.35, cx + 22, cy + 12)];
  // kit: seringa + ampola + gaze
  const sx = cx - 10;
  return [
    rot(rr(cx + 4, cy - 18, 52, 46, 2), 0.35, cx + 4, cy - 18),
    rot([[sx - 5, cy - 55], [sx + 5, cy - 55], [sx + 5, cy + 25], [sx - 5, cy + 25], [sx - 5, cy - 55]], 0.1, sx, cy),
    rot([[sx - 11, cy + 25], [sx + 11, cy + 25]], 0.1, sx, cy),
    rot([[sx, cy + 25], [sx, cy + 42], [sx - 8, cy + 42], [sx + 8, cy + 42]], 0.1, sx, cy),
    rot([[sx, cy - 55], [sx, cy - 68]], 0.1, sx, cy),
    rot(ampola(cx + 26, cy + 18, 0.85), 0.05, cx + 26, cy + 18),
  ];
}

export function UnitDrawing() {
  const [hl, setHl] = useState(0);
  const hlRef = useRef(0);
  hlRef.current = hl;
  const canvas = useRef<HTMLCanvasElement>(null);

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

    // geometria em mm, centrada. Celular: duas linhas (3 + 2) para caber sem encolher demais.
    const GAP = 18;
    let polys: Poly[] = [];
    let labels: Label[] = [];
    let U = 1, layout = "", ex = 1, ey = 1;
    const build = (mob: boolean) => {
      polys = [];
      labels = [];
      const rows = mob ? [[0, 1, 2], [3, 4]] : [[0, 1, 2, 3, 4]];
      const rowW = (r: number[]) => r.reduce((n, i) => n + SIZES[i].w, 0) + GAP * (r.length - 1);
      const rowH = (r: number[]) => Math.max(...r.map((i) => SIZES[i].h)) + 62;
      const totalW = Math.max(...rows.map(rowW));
      const totalH = rows.reduce((n, r) => n + rowH(r), 0);
      U = Math.max(totalW / 2 + 12, totalH / 2 + 8);
      ex = (totalW / 2 + 14) / U;
      ey = (totalH / 2 + 10) / U;
      const V = (x: number, y: number, z = 0): V3 => [x / U, y / U, z / U];
      let top = totalH / 2;
      rows.forEach((r) => {
        const yb = top - rowH(r) + 30;
        let x0 = -rowW(r) / 2;
        r.forEach((i) => {
          const s = SIZES[i];
          const g = i + 1;
          const x1 = x0 + s.w, yt = yb + s.h, inset = 6;
          polys.push({ pts: [V(x0, yb), V(x1, yb), V(x1, yt), V(x0, yt)], closed: true, color: INK, width: 1.5, group: g });
          polys.push({ pts: [V(x0 + inset, yb + inset), V(x1 - inset, yb + inset), V(x1 - inset, yt - inset), V(x0 + inset, yt - inset)], closed: true, color: INK, width: 0.9, dash: [4, 4], alpha: 0.7, group: g });
          const tx = x0 + s.w * 0.14, tw = s.w * 0.1;
          polys.push({ pts: [V(tx, yb), V(tx + tw, yb), V(tx + tw, yt), V(tx, yt)], closed: true, fill: TARJA[i], width: 0, alpha: 0.85, group: g });
          [yb + inset, yt - inset].forEach((y) => polys.push({ pts: [V(tx - 1, y), V(tx + tw + 1, y)], color: "#ffffff", width: 2, group: g }));
          const icx = x0 + s.w * 0.58, icy = yb + s.h / 2;
          const sc = Math.min(1, (s.w - 22) / 50, (s.h - 16) / 60);
          icon(s.icon, 0, 0, s.w, s.h).forEach((p) => polys.push({ pts: p.map(([x, y]) => V(icx + x * sc, icy + y * sc)), color: INK, width: 1.1, group: g }));
          polys.push(...dimLine(V(x0, yb), V(x1, yb), [0, -10 / U, 0], 1).map((p) => ({ ...p, group: g })));
          labels.push({ p: V((x0 + x1) / 2, yb - 19), text: `${s.w} x ${s.h} mm`, size: mob ? 11.5 : 13, weight: 600, color: "#0d3b36", group: g });
          labels.push({ p: V((x0 + x1) / 2, yt + 13), text: s.what, size: mob ? 10.5 : 12, group: g });
          x0 = x1 + GAP;
        });
        top -= rowH(r);
      });
    };

    let yaw = 0, pitch = 0, prog = reduce ? 1 : 0, t = 0, last = performance.now(), visible = false, raf = 0, drag = false, idle = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      prog = Math.min(1, prog + dt / 2.2);
      if (!reduce && !drag && now > idle) {
        t += dt;
        yaw += (Math.sin(t * 0.5) * 0.38 - yaw) * Math.min(1, dt * 2);
        pitch += (0.18 + Math.sin(t * 0.35) * 0.1 - pitch) * Math.min(1, dt * 2);
      }
      const mob = W < 640;
      if (layout !== String(mob)) {
        layout = String(mob);
        build(mob);
      }
      const scale = Math.min((W / 2) * 0.9 / ex, (H / 2) * 0.8 / ey);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, W, H, polys, labels, { yaw, pitch, scale, D: 4, cy: 0 }, prog, hlRef.current);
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
    const down = (e: PointerEvent) => {
      drag = true;
      px = e.clientX;
      py = e.clientY;
      cv.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      yaw = Math.max(-1.1, Math.min(1.1, yaw + (e.clientX - px) * 0.008));
      pitch = Math.max(-0.6, Math.min(0.9, pitch + (e.clientY - py) * 0.006));
      px = e.clientX;
      py = e.clientY;
    };
    const up = () => {
      drag = false;
      idle = performance.now() + 3000;
    };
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

  return (
    <section className="py-[clamp(64px,8vw,120px)]">
      <div className="cm-container" data-reveal>
        <h2 className="max-w-[900px] text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[38px] lg:text-[45px]">
          Medidas das <span className="text-cm-green-dark">embalagens unitárias</span>
        </h2>
        <p className="mt-4 max-w-[720px] text-pretty text-[17px] leading-[27px] text-cm-text">
          Cinco tamanhos, do comprimido em blister ao kit de vários produtos, com tarja colorida para separar os tipos de medicamento.
        </p>
      </div>
      <div className="cm-container mt-8 grid gap-5 lg:grid-cols-[1fr_340px] lg:gap-6">
        <div className="cm-blueprint relative aspect-[0.62] overflow-hidden rounded-[28px] bg-white shadow-[0_14px_50px_rgba(6,31,30,0.08)] sm:aspect-[1.9]" data-reveal>
          <canvas ref={canvas} role="img" aria-label="Desenho técnico das 5 medidas de embalagem de unitarização" className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing" />
          <span className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 text-[12.5px] font-medium text-cm-text">
            <Move3d size={15} /> Arraste para girar
          </span>
          <span className="pointer-events-none absolute bottom-4 right-4 hidden font-mono sm:block text-[11px] uppercase tracking-[0.14em] text-cm-text/70">Fonte: catálogo Camasso</span>
        </div>
        <div className="rounded-[24px] bg-white p-5 shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
          <h3 className="px-1 text-[17px] font-semibold text-cm-dark">Rendimento por bobina</h3>
          <ul className="mt-3 grid gap-1.5">
            {SIZES.map((s, i) => (
              <li key={s.w + "x" + s.h}>
                <button
                  type="button"
                  onMouseEnter={() => setHl(i + 1)}
                  onMouseLeave={() => setHl(0)}
                  onFocus={() => setHl(i + 1)}
                  onBlur={() => setHl(0)}
                  className={`w-full rounded-[14px] px-3.5 py-2.5 text-left transition-colors ${hl === i + 1 ? "bg-cm-green-dark text-white" : "hover:bg-cm-dark/5"}`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="h-4 w-1.5 shrink-0 rounded-full" style={{ background: TARJA[i] }} />
                    <strong className="text-[15px] font-semibold">{s.w} x {s.h} mm</strong>
                  </span>
                  <span className={`mt-0.5 block pl-4 text-[13.5px] ${hl === i + 1 ? "text-white/85" : "text-cm-text"}`}>{s.rend}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dl className="cm-container mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" data-reveal>
        {MATERIAL.map(([k, v]) => (
          <div key={k} className="rounded-[18px] bg-white p-4 shadow-[0_2px_10px_rgba(6,31,30,0.05)]">
            <dt className="text-[12.5px] font-medium text-cm-text">{k}</dt>
            <dd className="mt-1 text-[14.5px] font-semibold leading-[20px] text-cm-dark">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
