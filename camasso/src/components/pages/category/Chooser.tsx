"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ChooserOption } from "@/lib/categoryContent";

/** "Qual escolher?": lista de opções à esquerda e painel com a indicação à direita.
 *  Avança sozinho quando entra na tela (com barra de progresso); passar o mouse ou clicar escolhe e para o avanço. */
export function Chooser({ options, base }: { options: ChooserOption[]; base: string }) {
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setA((v) => (v + 1) % options.length), 4500);
    return () => clearInterval(t);
  }, [auto, seen, options.length]);
  const pick = (k: number) => {
    setAuto(false);
    setA(k);
  };
  const o = options[a];
  return (
    <div ref={ref} className="cm-container mt-12 grid gap-5 lg:grid-cols-[minmax(280px,360px)_1fr] lg:gap-6">
      <ul className="no-scrollbar -mx-[var(--cm-gx)] flex gap-2 overflow-x-auto px-[var(--cm-gx)] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {options.map((op, k) => {
          const on = k === a;
          return (
            <li key={op.label} className="shrink-0">
              <button
                type="button"
                onClick={() => pick(k)}
                onMouseEnter={() => pick(k)}
                aria-pressed={on}
                className={`relative w-full overflow-hidden rounded-[18px] px-5 py-4 text-left transition-all duration-300 ${on ? "bg-cm-green-dark text-white shadow-[0_14px_34px_rgba(0,133,66,0.28)]" : "bg-white text-cm-dark shadow-[0_2px_10px_rgba(6,31,30,0.05)] hover:shadow-[0_8px_24px_rgba(6,31,30,0.1)]"}`}
              >
                <strong className="block whitespace-nowrap text-[16.5px] font-semibold lg:whitespace-normal">{op.label}</strong>
                <span className={`mt-0.5 block whitespace-nowrap text-[13.5px] lg:whitespace-normal ${on ? "text-white/80" : "text-cm-text"}`}>{op.tagline}</span>
                {on && auto && seen && <span key={a} aria-hidden className="cm-progress absolute bottom-0 left-0 h-[3px] bg-[#7df0a8]" />}
              </button>
            </li>
          );
        })}
      </ul>
      <div key={a} className="tl-card-lite flex flex-col rounded-[26px] bg-white p-7 shadow-[0_14px_50px_rgba(6,31,30,0.08)] lg:p-10">
        <p className="text-[14px] font-semibold text-cm-green-dark">{o.tagline}</p>
        <h3 className="mt-1 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark lg:text-[34px]">{o.label}</h3>
        <p className="mt-4 max-w-[680px] text-[16.5px] leading-[26px] text-cm-text">{o.text}</p>
        {o.facts && (
          <dl className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
            {o.facts.map(([k, v]) => (
              <div key={k} className="rounded-[16px] bg-[#eef4f1] p-4">
                <dt className="text-[12.5px] font-medium text-cm-text">{k}</dt>
                <dd className="mt-1 text-[15.5px] font-semibold leading-[20px] text-cm-dark">{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-7 text-[14px] font-semibold text-cm-dark">Indicada para</p>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {o.fit.map((f) => (
            <li key={f} className="rounded-full border border-cm-green/30 bg-cm-green/[0.06] px-3.5 py-1.5 text-[14px] text-cm-dark">{f}</li>
          ))}
        </ul>
        {o.product && (
          <a href={`${base}${o.product}/`} className="mt-8 inline-flex w-fit items-center gap-2 text-[15.5px] font-semibold text-cm-green-dark hover:underline">
            Conhecer este modelo <ArrowRight size={17} />
          </a>
        )}
      </div>
    </div>
  );
}
