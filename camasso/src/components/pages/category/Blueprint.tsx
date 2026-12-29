"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Move3d } from "lucide-react";
import { getModel, vec, type V3 } from "./blueprints";

const INK = "#0d3b36";
const HL = "#008542";
const DIM = "#7a8f8a";

/**
 * Desenho técnico 3D em linha: gira devagar sozinho, arrastar gira, o traço "se desenha" ao entrar na tela.
 * Balões numerados apontam as partes; passar o mouse na legenda (ou no balão) destaca a parte.
 */
export function Blueprint({ kind, parts, title, green, text }: { kind: string; parts: string[]; title: string; green: string; text: string }) {
  const model = useMemo(() => getModel(kind), [kind]);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const balloons = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;

  useEffect(() => {
    if (!model || !canvas.current || !wrap.current) return;
    const cv = canvas.current;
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

    let yaw = -0.65, pitch = 0.42;
    let drawT = reduce ? 1 : 0;
    let visible = false;
    let last = performance.now();
    let idleUntil = 0;
    let raf = 0;
    const D = 4.2;
    const rot = (p: V3): V3 => {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x = p[0] * cy + p[2] * sy;
      const z1 = -p[0] * sy + p[2] * cy;
      const y = p[1] * cp - z1 * sp;
      const z = p[1] * sp + z1 * cp;
      return [x, y, z];
    };
    const proj = (q: V3): [number, number] => {
      const S = Math.min(W, H) * 0.47;
      const k = (S * D) / (D - q[2]);
      return [W / 2 + q[0] * k, H / 2 - q[1] * k];
    };
    const P = (p: V3) => proj(rot(p));

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce && now > idleUntil) yaw += dt * 0.22;
      if (drawT < 1) drawT = Math.min(1, drawT + dt / 2.4);
      const act = activeRef.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      const N = model.lines.length;
      const shown = drawT * N;
      const stroke = (part: number, dash?: boolean) => {
        const on = act && part === act;
        ctx.strokeStyle = on ? HL : INK;
        ctx.globalAlpha = act && !on ? 0.28 : dash ? 0.55 : 0.9;
        ctx.lineWidth = on ? 2.2 : 1.15;
        ctx.setLineDash(dash ? [5, 5] : []);
      };
      model.lines.forEach((l, i) => {
        if (i >= shown) return;
        const f = Math.min(1, shown - i);
        const a = P(l.a);
        const b = P(vec.add(l.a, vec.mul(vec.sub(l.b, l.a), f)));
        stroke(l.part, l.dash);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      });
      // silhuetas dos cilindros
      model.cyls.forEach((c) => {
        if (c.idx > shown) return;
        const c0 = rot(c.c0), c1 = rot(c.c1);
        const u = rot(c.u), w = rot(c.w);
        const mid = vec.mul(vec.add(c0, c1), 0.5);
        const v = vec.norm(vec.sub([0, 0, D], mid));
        const a = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
        const bb = w[0] * v[0] + w[1] * v[1] + w[2] * v[2];
        const th = Math.atan2(-a, bb);
        stroke(c.part, c.dash);
        [th, th + Math.PI].forEach((t) => {
          const n = vec.add(vec.mul(u, Math.cos(t) * c.r), vec.mul(w, Math.sin(t) * c.r));
          const p0 = proj(vec.add(c0, n)), p1 = proj(vec.add(c1, n));
          ctx.beginPath();
          ctx.moveTo(p0[0], p0[1]);
          ctx.lineTo(p1[0], p1[1]);
          ctx.stroke();
        });
      });
      // cotas (sem números)
      const dimA = Math.max(0, (drawT - 0.75) / 0.25);
      if (dimA > 0) {
        ctx.setLineDash([]);
        ctx.strokeStyle = DIM;
        ctx.lineWidth = 1;
        model.dims.forEach((d) => {
          ctx.globalAlpha = 0.8 * dimA * (act ? 0.4 : 1);
          const a0 = P(d.a), b0 = P(d.b);
          const a1 = P(vec.add(d.a, d.off)), b1 = P(vec.add(d.b, d.off));
          const ae = P(vec.add(d.a, vec.mul(d.off, 1.2))), be = P(vec.add(d.b, vec.mul(d.off, 1.2)));
          ctx.beginPath();
          ctx.moveTo(a0[0], a0[1]);
          ctx.lineTo(ae[0], ae[1]);
          ctx.moveTo(b0[0], b0[1]);
          ctx.lineTo(be[0], be[1]);
          ctx.moveTo(a1[0], a1[1]);
          ctx.lineTo(b1[0], b1[1]);
          ctx.stroke();
          const ang = Math.atan2(b1[1] - a1[1], b1[0] - a1[0]);
          [[a1, ang], [b1, ang + Math.PI]].forEach(([p, g]) => {
            const [x, y] = p as [number, number];
            const t = g as number;
            ctx.beginPath();
            ctx.moveTo(x + Math.cos(t + 0.4) * 8, y + Math.sin(t + 0.4) * 8);
            ctx.lineTo(x, y);
            ctx.lineTo(x + Math.cos(t - 0.4) * 8, y + Math.sin(t - 0.4) * 8);
            ctx.stroke();
          });
        });
      }
      // balões
      const bA = Math.max(0, (drawT - 0.55) / 0.45);
      ctx.setLineDash([]);
      parts.forEach((_, k) => {
        const n = k + 1;
        const anc = model.anchors[n];
        const el = balloons.current[k];
        if (!anc || !el) return;
        const [x, y] = P(anc);
        let dx = x - W / 2, dy = y - H / 2;
        const L = Math.hypot(dx, dy) || 1;
        dx /= L;
        dy /= L;
        const R = Math.min(W, H) < 420 ? 34 : 52;
        const bx = Math.min(W - 18, Math.max(18, x + dx * R)), by = Math.min(H - 18, Math.max(18, y + dy * R));
        const on = act === n;
        ctx.globalAlpha = bA * (act && !on ? 0.35 : 0.9);
        ctx.strokeStyle = on ? HL : INK;
        ctx.lineWidth = on ? 1.6 : 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(bx, by);
        ctx.stroke();
        ctx.fillStyle = on ? HL : INK;
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        el.style.transform = `translate(${bx}px, ${by}px) translate(-50%, -50%)`;
        el.style.opacity = String(bA);
      });
      ctx.globalAlpha = 1;
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
      if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: 0.15 });
    io.observe(cv);

    // arrastar para girar
    let drag: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      cv.setPointerCapture(e.pointerId);
      idleUntil = Infinity;
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      yaw += (e.clientX - drag.x) * 0.01;
      pitch = Math.max(-0.2, Math.min(1.2, pitch + (e.clientY - drag.y) * 0.006));
      drag = { x: e.clientX, y: e.clientY };
      if (!visible) frame(performance.now());
    };
    const up = () => {
      drag = null;
      idleUntil = performance.now() + 3500;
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
  }, [model, parts]);

  if (!model) return null;
  return (
    <section className="py-[clamp(64px,8vw,120px)]">
      <div className="cm-container grid items-center gap-8 lg:grid-cols-[minmax(300px,0.8fr)_1.2fr] lg:gap-12">
        <div data-reveal>
          <h2 className="text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[38px] lg:text-[45px]">
            {title} <span className="text-cm-green-dark">{green}</span>
          </h2>
          <p className="mt-4 text-pretty text-[17px] leading-[27px] text-cm-text">{text}</p>
          <ol className="mt-7 grid gap-2">
            {parts.map((p, k) => (
              <li key={p}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(k + 1)}
                  onMouseLeave={() => setActive(0)}
                  onFocus={() => setActive(k + 1)}
                  onBlur={() => setActive(0)}
                  onClick={() => setActive((a) => (a === k + 1 ? 0 : k + 1))}
                  className={`flex w-full items-center gap-3.5 rounded-[14px] px-3.5 py-2.5 text-left text-[15.5px] transition-colors duration-300 ${active === k + 1 ? "bg-cm-green-dark text-white" : "bg-white text-cm-dark shadow-[0_2px_10px_rgba(6,31,30,0.05)]"}`}
                >
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-[13px] font-semibold ${active === k + 1 ? "border-white/60" : "border-cm-dark/30"}`}>{k + 1}</span>
                  {p}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div ref={wrap} data-reveal className="cm-blueprint relative aspect-square overflow-hidden rounded-[28px] bg-white shadow-[0_14px_50px_rgba(6,31,30,0.08)] sm:aspect-[1.25]">
          <canvas ref={canvas} aria-label={`Desenho técnico: ${title} ${green}`} role="img" className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing" />
          {parts.map((p, k) => (
            <button
              key={p}
              ref={(el) => {
                balloons.current[k] = el;
              }}
              type="button"
              aria-label={p}
              onMouseEnter={() => setActive(k + 1)}
              onMouseLeave={() => setActive(0)}
              onClick={() => setActive((a) => (a === k + 1 ? 0 : k + 1))}
              style={{ opacity: 0 }}
              className={`absolute left-0 top-0 flex size-7 items-center justify-center rounded-full border text-[12.5px] font-semibold transition-colors sm:size-8 sm:text-[13px] ${active === k + 1 ? "border-cm-green-dark bg-cm-green-dark text-white" : "border-cm-dark/50 bg-white text-cm-dark"}`}
            >
              {k + 1}
            </button>
          ))}
          <span className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 text-[12.5px] font-medium text-cm-text">
            <Move3d size={15} /> Arraste para girar
          </span>
          <span className="pointer-events-none absolute bottom-4 right-4 font-mono text-[11px] uppercase tracking-[0.14em] text-cm-text/70">Desenho ilustrativo</span>
        </div>
      </div>
    </section>
  );
}
