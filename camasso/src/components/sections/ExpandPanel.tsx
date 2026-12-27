"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Entrada do "Quem somos": um painel verde escuro sobe como card e, com a rolagem, expande até a tela inteira
 *  (cantos arredondados somem); só então o conteúdo aparece. O progresso vem da posição do bloco na tela e é
 *  gravado nas variáveis CSS --k (expansão) e --o (opacidade do conteúdo). */
export function ExpandPanel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const smooth = (x: number) => x * x * (3 - 2 * x);
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    const update = () => {
      raf = 0;
      const p = reduce ? 1 : clamp(-el.getBoundingClientRect().top / (innerHeight * 0.8));
      el.style.setProperty("--k", String(smooth(p)));
      el.style.setProperty("--o", String(reduce ? 1 : smooth(clamp((p - 0.6) / 0.3))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="cm-expand">
      <div className="cm-expand-pin">
        <div className="cm-expand-panel" />
      </div>
      <div className="cm-expand-content">{children}</div>
    </div>
  );
}
