"use client";

import { useEffect, useRef, useState } from "react";
import { SectionTitle } from "./SectionTitle";

const ITEMS: { year: string; title: string; text: string }[] = [
  { year: "2006", title: "Nascimento da Camasso", text: "Primeiro escritório." },
  { year: "2007", title: "Primeiro escritório", text: "Estruturação do primeiro espaço físico Camasso." },
  { year: "2010", title: "Primeira planta de fábrica", text: "Produção de etiquetas e rótulos." },
  { year: "2014–2015", title: "Expansão fabril", text: "Mudança para uma fábrica maior." },
  { year: "2016–2017", title: "Setor hospitalar e unitarização", text: "Desenvolvimento das pulseiras hospitalares e entrada no segmento de unitarização." },
  { year: "2018", title: "Lançamento e importações", text: "Lançamento oficial das pulseiras no mercado e início das importações." },
  { year: "2019", title: "Plano de canais", text: "Início da rede de revendas e expansão de canais em todo o Brasil." },
  { year: "2022", title: "Mudança para Barueri", text: "Nova sede e estrutura própria para a fábrica." },
  { year: "2025", title: "Feira Hospitalar", text: "Participação no maior evento do setor na América Latina." },
  { year: "2026", title: "Nova planta fabril", text: "Início da fábrica em Serra (ES)." },
];

export function Timeline() {
  const [active, setActive] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [restart, setRestart] = useState(0);
  const section = useRef<HTMLElement>(null);
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(idle.current), []);

  // Detecta quando a seção está na tela.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Automático: ao chegar, começa na primeira data e avança a cada 5s. Parado enquanto o mouse está sobre uma data.
  useEffect(() => {
    if (!inView) {
      clearTimeout(idle.current);
      setActive(null);
      setPaused(false);
      return;
    }
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (active === null) {
      setActive(0);
      return;
    }
    const t = setTimeout(() => setActive((a) => ((a ?? 0) + 1) % ITEMS.length), 5000);
    return () => clearTimeout(t);
  }, [inView, paused, active, restart]);

  const enter = (n: number) => {
    clearTimeout(idle.current);
    setPaused(true);
    setActive(n);
  };
  // Ao tirar o mouse, mantém a data por 5s; depois volta para a primeira e retoma o automático.
  const leave = () => {
    clearTimeout(idle.current);
    idle.current = setTimeout(() => {
      setPaused(false);
      setActive(0);
      setRestart((r) => r + 1);
    }, 5000);
  };
  const x = (n: number) => 6 + (n * 88) / (ITEMS.length - 1);
  const cur = active === null ? null : ITEMS[active];

  return (
    <section ref={section} id="historia" className="cm-section bg-cm-muted">
      <SectionTitle
        lead="Linha do tempo."
        rest="Vinte anos evoluindo."
        center
        description="De 2006 até hoje, cada etapa ampliou o que entregamos: mais produtos, mais tecnologia e mais proximidade com a operação de quem atendemos."
      />

      <div className="cm-container -mt-4 lg:-mt-6" data-reveal>
        <div className="no-scrollbar overflow-x-auto overflow-y-hidden ">
          <div className="relative mx-auto h-[250px] min-w-[860px] max-w-[1300px]">
            {/* Card acima da linha */}
            {cur && active !== null && (
            <div
              key={active}
              aria-live="polite"
              className="tl-card absolute top-0 z-20 w-[300px] -translate-x-1/2 rounded-[16px] bg-white p-4 text-left shadow-[0_18px_44px_rgba(6,31,30,0.18)] ring-1 ring-black/5"
              style={{ left: `clamp(166px, ${x(active)}%, calc(100% - 166px))` }}
            >
              <p className="text-[22px] font-semibold leading-none tracking-[-0.02em] text-cm-green-dark">{cur.year}</p>
              <h3 className="mt-2 text-[16px] font-semibold leading-[21px] text-cm-dark">{cur.title}</h3>
              <p className="mt-1.5 text-[14px] leading-[21px] text-cm-text">{cur.text}</p>
            </div>
            )}

            {/* Linha */}
            <span aria-hidden className="absolute inset-x-[3%] top-[172px] h-[4px] rounded-full bg-gradient-to-r from-cm-green/10 via-cm-green to-cm-green/10 shadow-[0_0_14px_rgba(15,179,75,0.35)]" />
            {active !== null && (
            <span
              aria-hidden
              className="absolute top-[166px] z-10 size-4 -translate-x-1/2 rounded-full bg-cm-green ring-4 ring-cm-green/25 transition-[left] duration-500 ease-out motion-reduce:transition-none"
              style={{ left: `${x(active)}%` }}
            />
            )}

            {/* Anos */}
            {ITEMS.map((i, n) => {
              const on = n === active;
              return (
                <button
                  key={i.year}
                  type="button"
                  onMouseEnter={() => enter(n)}
                  onFocus={() => enter(n)}
                  onMouseLeave={leave}
                  onBlur={leave}
                  onClick={() => enter(n)}
                  aria-pressed={on}
                  className={`absolute -translate-x-1/2 whitespace-nowrap rounded-md px-3 py-1.5 text-[17px] font-medium transition-colors duration-300 ${
                    n % 2 === 0 ? "top-[118px]" : "top-[204px]"
                  } ${on ? "bg-cm-green text-white" : "text-cm-dark/55 hover:text-cm-dark"}`}
                  style={{ left: `${x(n)}%` }}
                >
                  {i.year}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
