"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <section id="historia" className="cm-section bg-cm-muted">
      <SectionTitle lead="Mais de 20 anos" rest="de história." />

      {/* Linha horizontal que segue para a direita: círculos sobre a linha e texto abaixo */}
      <div
        ref={track}
        onScroll={update}
        data-reveal="line"
        className="cm-container no-scrollbar overflow-x-auto overflow-y-hidden scroll-smooth"
        style={{ scrollPaddingInline: "clamp(15px, 4.1vw, 78px)" }}
      >
        <ol className="relative flex w-max snap-x pr-[30vw]">
          <span
            aria-hidden
            className="tl-line absolute inset-x-0 top-[13px] h-[4px] rounded-full bg-gradient-to-r from-cm-green-dark/45 from-85% to-transparent"
          >
            <span className="tl-run" />
          </span>
          {ITEMS.map((i, n) => {
            const last = n === ITEMS.length - 1;
            return (
              <li key={i.year} className="tl-item relative w-[236px] shrink-0 snap-start pr-6 sm:w-[268px]" style={{ ["--d" as string]: `${n * 130}ms` }}>
                <span aria-hidden className={`tl-dot relative z-10 block size-7 rounded-full border-[5px] border-cm-green-dark ${last ? "tl-dot-next bg-cm-green" : "bg-white"}`} />
                <p className="mt-5 text-[22px] font-semibold leading-none tracking-[-0.02em] text-cm-green-dark">{i.year}</p>
                <h3 className="mt-2.5 text-[16px] font-semibold leading-[21px] text-cm-dark">{i.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[21px] text-cm-text">{i.text}</p>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="cm-container mt-2 hidden h-10 justify-end gap-3 lg:-mb-12 lg:flex">
        <button aria-label="Anterior" onClick={() => move(-1)} disabled={edge.start} className="cm-arrow disabled:opacity-35">
          <ChevronLeft size={18} />
        </button>
        <button aria-label="Próximo" onClick={() => move(1)} disabled={edge.end} className="cm-arrow disabled:opacity-35">
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
