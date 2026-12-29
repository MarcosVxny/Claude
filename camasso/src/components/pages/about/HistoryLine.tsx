"use client";

import { useEffect, useRef, useState } from "react";

export type Milestone = { year: string; title: string; text: string; image?: string; alt?: string };

/** Linha do tempo vertical: a linha central se preenche com o scroll e cada marco acende ao passar. */
export function HistoryLine({ items }: { items: Milestone[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setP(Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height)));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div ref={wrap} className="relative mx-auto max-w-[1080px]">
      <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[3px] rounded-full bg-cm-dark/10 md:left-1/2 md:-translate-x-1/2" />
      <span aria-hidden className="absolute left-[19px] top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-cm-green to-cm-green-dark md:left-1/2 md:-translate-x-1/2" style={{ height: `${p * 100}%` }} />
      <ol className="relative space-y-10 md:space-y-16">
        {items.map((m, i) => {
          const left = i % 2 === 0;
          const lit = p * items.length > i + 0.15;
          return (
            <li key={m.year + m.title} className="relative grid items-center gap-5 pl-14 md:grid-cols-2 md:gap-16 md:pl-0">
              <span aria-hidden className={`absolute left-[8px] top-2 flex size-[25px] items-center justify-center rounded-full border-[3px] transition-colors duration-500 md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 ${lit ? "border-cm-green bg-white shadow-[0_0_0_6px_rgba(0,166,81,0.15)]" : "border-cm-dark/15 bg-white"}`}>
                <span className={`size-2 rounded-full transition-colors duration-500 ${lit ? "bg-cm-green-dark" : "bg-cm-dark/15"}`} />
              </span>
              <div data-reveal className={`${left ? "md:col-start-1 md:text-right" : "md:col-start-2"} md:row-start-1`}>
                <p className={`text-[44px] font-semibold leading-none tracking-[-0.03em] transition-colors duration-500 lg:text-[56px] ${lit ? "text-cm-green-dark" : "text-cm-dark/25"}`}>{m.year}</p>
                <h3 className="mt-3 text-[21px] font-semibold text-cm-dark lg:text-[23px]">{m.title}</h3>
                <p className={`mt-2 max-w-[440px] text-[16px] leading-[25px] text-cm-text ${left ? "md:ml-auto" : ""}`}>{m.text}</p>
              </div>
              {m.image && (
                <div data-reveal="card" className={`${left ? "md:col-start-2" : "md:col-start-1"} md:row-start-1`}>
                  <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_16px_40px_rgba(6,31,30,0.12)]">
                    <img src={m.image} alt={m.alt ?? m.title} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.04]" />
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
