"use client";

import { useEffect, useState } from "react";
import { BarChart3, Leaf, Recycle, RefreshCw, type LucideIcon } from "lucide-react";

const ITEMS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Leaf, title: "Menos desperdício de insumos", text: "A gestão inteligente repõe só o necessário e evita sobra e descarte." },
  { icon: RefreshCw, title: "Vida útil estendida", text: "Manutenção preventiva e reaproveitamento prolongam a vida dos equipamentos." },
  { icon: BarChart3, title: "Relatórios de impacto", text: "Consumo e impacto medidos por centro de custo." },
  { icon: Recycle, title: "Descarte responsável", text: "Logística reversa e destinação correta de insumos, peças e equipamentos." },
];

/** Ciclo de sustentabilidade: anel com setas girando em loop, símbolo de reciclagem no centro e as 4 etapas
 *  acendendo em sequência (no sentido horário: 1 e 2 em cima, 3 e 4 embaixo). */
export function SustainCycle() {
  const [a, setA] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setA((v) => (v + 1) % ITEMS.length), 2600);
    return () => clearInterval(t);
  }, [hold]);
  const Item = ({ k }: { k: number }) => {
    const it = ITEMS[k];
    const on = k === a;
    return (
      <button
        type="button"
        onMouseEnter={() => (setHold(true), setA(k))}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setA(k)}
        className={`flex w-full items-start gap-4 rounded-[22px] p-5 text-left transition-all duration-500 ${on ? "bg-white shadow-[0_14px_40px_rgba(6,31,30,0.1)]" : "bg-transparent"}`}
      >
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${on ? "bg-cm-green-dark text-white" : "bg-cm-green/10 text-cm-green-dark"}`}>
          <it.icon size={22} />
        </span>
        <span>
          <strong className="block text-[18px] font-semibold text-cm-dark">
            <span className="mr-1.5 text-cm-green-dark">{k + 1}.</span>
            {it.title}
          </strong>
          <span className="mt-1 block text-[15px] leading-[23px] text-cm-text">{it.text}</span>
        </span>
      </button>
    );
  };
  return (
    <div className="cm-container mt-12 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
      <div className="order-2 grid gap-3 lg:order-1">
        <Item k={0} />
        <Item k={3} />
      </div>
      <div className="relative order-1 mx-auto size-[260px] lg:order-2 lg:size-[340px]">
        {/* anel com setas girando */}
        <svg viewBox="0 0 200 200" className="cm-spin-slow absolute inset-0 size-full text-cm-green" aria-hidden>
          <defs>
            <marker id="cm-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
            </marker>
          </defs>
          {[0, 90, 180, 270].map((r) => (
            <path key={r} d="M100 12 A88 88 0 0 1 182 70" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" markerEnd="url(#cm-arrow)" transform={`rotate(${r} 100 100)`} />
          ))}
        </svg>
        <span className="absolute inset-[18%] rounded-full bg-white shadow-[0_20px_60px_rgba(6,31,30,0.12)]" />
        <span className="absolute inset-[18%] flex flex-col items-center justify-center text-center">
          <Recycle size={64} strokeWidth={1.4} className="cm-spin-slow text-cm-green-dark" />
          <span className="mt-3 px-6 text-[13px] font-semibold leading-[17px] text-cm-dark">Ciclo de uso<br />responsável</span>
        </span>
        {/* marcadores das etapas no anel */}
        {[[18.9, 18.9], [81.1, 18.9], [81.1, 81.1], [18.9, 81.1]].map(([x, y], k) => {
          const on = k === a;
          return (
            <span
              key={k}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[14px] font-bold transition-all duration-500 ${on ? "scale-125 bg-cm-green-dark text-white shadow-[0_0_0_6px_rgba(15,179,75,0.2)]" : "bg-white text-cm-green-dark shadow-md"}`}
            >
              {k + 1}
            </span>
          );
        })}
      </div>
      <div className="order-3 grid gap-3">
        <Item k={1} />
        <Item k={2} />
      </div>
    </div>
  );
}
