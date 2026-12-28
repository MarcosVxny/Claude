"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Entrada do "Quem somos": um painel verde escuro sobe como card e, com a rolagem, expande até a tela inteira
 *  (cantos arredondados somem). O título já aparece dentro do card; o resto entra depois, elemento por elemento.
 *  O progresso grava --k só no painel; o listener só trabalha enquanto o bloco está perto da tela. */
export function ExpandPanel({ intro, children }: { intro: ReactNode; children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const pn = panel.current;
    const ti = title.current;
    if (!el || !pn || !ti) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = -1;
    const update = () => {
      raf = 0;
      const t = reduce ? 1 : Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (innerHeight * 0.8)));
      const k = Math.round(t * t * (3 - 2 * t) * 1000) / 1000;
      if (k !== last) {
        last = k;
        pn.style.setProperty("--k", String(k));
        ti.style.setProperty("--k", String(k));
        el.toggleAttribute("data-open", k > 0.9);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    let on = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !on) {
          on = true;
          update();
          addEventListener("scroll", onScroll, { passive: true });
        } else if (!e.isIntersecting && on) {
          on = false;
          update();
          removeEventListener("scroll", onScroll);
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    update();
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} id="sobre" className="cm-expand">
      <div className="cm-expand-pin">
        <div ref={panel} className="cm-expand-panel" />
      </div>
      <div className="cm-expand-content">
        {/* O título já aparece dentro do card, antes de ele expandir, e fica fixo até a expansão terminar */}
        <div className="cm-expand-intro">
          <div ref={title} className="cm-expand-title">{intro}</div>
        </div>
        {children}
      </div>
    </div>
  );
}
