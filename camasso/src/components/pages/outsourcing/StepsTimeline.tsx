"use client";

import { useEffect, useRef, useState } from "react";
import { Activity, Headset, MessagesSquare, ScrollText, Truck, type LucideIcon } from "lucide-react";

const STEPS: { icon: LucideIcon; title: string; text: string; detail: string }[] = [
  { icon: MessagesSquare, title: "Diagnóstico", text: "Entendemos a sua operação, os pontos de uso e o volume.", detail: "Um especialista conversa com a sua equipe, levanta os pontos de uso, o volume de impressão e atendimento e o que dói hoje na operação." },
  { icon: ScrollText, title: "Proposta sob medida", text: "Equipamentos, insumos e contrato pensados para você.", detail: "Montamos a combinação de equipamentos e insumos e o formato comercial que cabe na sua operação, com custo previsível." },
  { icon: Truck, title: "Instalação", text: "Entregamos, instalamos e configuramos tudo.", detail: "Nossa equipe entrega, instala e configura os equipamentos no seu local, com início imediato da operação." },
  { icon: Activity, title: "Monitoramento", text: "Dispositivos conectados à plataforma NDD.", detail: "Os equipamentos passam a ser acompanhados em tempo real: desempenho, consumo e status, antes de virar problema." },
  { icon: Headset, title: "Reposição e suporte", text: "Insumos repostos e suporte técnico especializado.", detail: "Insumos chegam antes de faltar e o suporte técnico resolve, no local ou à distância, com troca do equipamento quando preciso." },
];

/** Passo a passo do Outsourcing: números ligados por uma linha que se preenche até a etapa ativa.
 *  Avança sozinho quando entra na tela; passar o mouse ou clicar escolhe a etapa (e para o avanço automático). */
export function StepsTimeline() {
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setA((v) => (v + 1) % STEPS.length), 3200);
    return () => clearInterval(t);
  }, [auto, seen]);
  const pick = (k: number) => {
    setAuto(false);
    setA(k);
  };
  const S = STEPS[a];
  return (
    <div ref={ref} className="cm-container mt-12">
      <ol className="relative grid gap-3 lg:grid-cols-5 lg:gap-4">
        {/* linha que liga os números (desktop) */}
        <span aria-hidden className="pointer-events-none absolute left-[10%] right-[10%] top-[38px] hidden h-[3px] rounded-full bg-black/10 lg:block">
          <span className="block h-full rounded-full bg-cm-green transition-[width] duration-700 ease-out" style={{ width: `${(a / (STEPS.length - 1)) * 100}%` }} />
        </span>
        {STEPS.map((s, k) => {
          const on = k === a;
          const done = k < a;
          return (
            <li key={s.title}>
              <button
                type="button"
                onMouseEnter={() => pick(k)}
                onFocus={() => pick(k)}
                onClick={() => pick(k)}
                aria-pressed={on}
                className="group flex w-full items-center gap-4 rounded-[20px] p-3 text-left transition-colors lg:flex-col lg:p-0 lg:text-center"
              >
                <span className={`relative z-10 flex size-[64px] shrink-0 items-center justify-center rounded-full border-[3px] text-[20px] font-bold transition-all duration-500 lg:size-[78px] ${on ? "scale-110 border-cm-green bg-cm-green-dark text-white shadow-[0_12px_30px_rgba(0,133,66,0.35)]" : done ? "border-cm-green bg-white text-cm-green-dark" : "border-black/10 bg-white text-cm-dark/40"}`}>
                  {on ? <s.icon size={28} /> : String(k + 1).padStart(2, "0")}
                  {on && <span aria-hidden className="cm-ring absolute inset-0 rounded-full border-2 border-cm-green" />}
                </span>
                <span className="min-w-0 lg:mt-5">
                  <strong className={`block text-[18px] font-semibold transition-colors ${on ? "text-cm-green-dark" : "text-cm-dark"}`}>{s.title}</strong>
                  <span className="mt-1 block text-[14.5px] leading-[21px] text-cm-text lg:mx-auto lg:max-w-[210px]">{s.text}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div key={a} className="tl-card-lite mx-auto mt-10 flex max-w-[820px] items-start gap-5 rounded-[24px] bg-white p-6 shadow-[0_10px_40px_rgba(6,31,30,0.08)] lg:p-8">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-cm-green/10 text-cm-green-dark">
          <S.icon size={24} />
        </span>
        <div>
          <p className="text-[13px] font-semibold text-cm-green-dark">Etapa {a + 1} de {STEPS.length}</p>
          <h3 className="mt-1 text-[22px] font-semibold text-cm-dark">{S.title}</h3>
          <p className="mt-2 text-[16px] leading-[25px] text-cm-text">{S.detail}</p>
        </div>
      </div>
    </div>
  );
}
