"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { SOLUTIONS } from "./data";

export function Solutions() {
  const track = useRef<HTMLUListElement>(null);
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
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id="solucoes" className="cm-section bg-cm-muted !pb-[70px]">
      <div className="cm-container">
        <h2 className="mb-8 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:mb-10 lg:text-[40px]">
          <span className="text-cm-green-dark">Soluções.</span> Escolha por onde começar.
        </h2>
      </div>

      <div className="relative">
        <ul
          ref={track}
          onScroll={update}
          className="cm-container no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 lg:gap-5"
          style={{ scrollPaddingInline: "clamp(15px, 4.1vw, 78px)" }}
        >
          {SOLUTIONS.map((s) => (
            <li key={s.name} className="w-[78vw] shrink-0 snap-start sm:w-[340px] lg:w-[400px] 2xl:w-[calc((100%-3*20px)/4.25)]">
              <a
                href={s.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.16)]"
              >
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div className="relative p-6 text-cm-dark sm:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cm-dark/70">{s.label}</p>
                  <h3 className="mt-1 text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[28px]">{s.name}</h3>
                  <p className="mt-2 text-[15px] leading-[21px] text-cm-dark/80">{s.text}</p>
                </div>
                <span className="absolute bottom-5 right-5 flex size-9 items-center justify-center rounded-full bg-cm-dark/85 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  <ArrowRight size={16} />
                  <span className="sr-only">Saiba mais sobre {s.name}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="cm-container mt-6 hidden justify-end gap-3 lg:flex">
          <button aria-label="Anterior" onClick={() => move(-1)} disabled={edge.start} className="cm-arrow !static !translate-y-0 disabled:opacity-35">
            <ChevronLeft size={18} />
          </button>
          <button aria-label="Próximo" onClick={() => move(1)} disabled={edge.end} className="cm-arrow !static !translate-y-0 disabled:opacity-35">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
