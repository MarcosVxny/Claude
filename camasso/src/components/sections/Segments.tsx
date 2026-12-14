"use client";

import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Factory, Hospital, Store } from "lucide-react";
import { useCarousel } from "./useCarousel";
import { SEGMENTS } from "./data";

const PER_VIEW = 3;
const GAP = 24;
const ICONS = { hospital: Hospital, factory: Factory, store: Store, calendar: CalendarDays };

export function Segments() {
  const max = Math.max(0, SEGMENTS.length - PER_VIEW);
  const { index, go, next, prev } = useCarousel(max, 7000);
  return (
    <section id="segmentos" className="cm-section relative bg-white">
      <div className="cm-container text-center">
        <p className="cm-eyebrow !mb-4 !normal-case !tracking-normal !text-[15px]">Soluções para a sua área de atuação</p>
        <h2 className="cm-h2 mb-10">Segmentos</h2>
      </div>
      <div className="cm-container relative">
        <div className="overflow-hidden py-[15px]">
          <ul
            className="flex gap-6 text-left transition-transform duration-500 ease-out max-xl:!translate-x-0 max-xl:overflow-x-auto"
            style={{ transform: `translateX(calc(-1 * ${index} * (100% + ${GAP}px) / ${PER_VIEW}))` }}
          >
            {SEGMENTS.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <li key={s.title} className="flex w-[80vw] shrink-0 sm:w-[calc((100%-24px)/2)] xl:w-[calc((100%-48px)/3)]">
                  <div className="cm-card flex w-full flex-col p-8">
                    <span className="flex size-14 items-center justify-center rounded-full bg-cm-muted text-cm-green-dark">
                      <Icon size={28} strokeWidth={1.6} />
                    </span>
                    <h3 className="cm-h3 mt-5">{s.title}</h3>
                    <p className="mt-4 text-[15px] leading-[22px] text-cm-text">{s.text}</p>
                    <div className="mt-auto pt-6">
                      <a href={s.href} className="cm-btn cm-btn-primary !gap-3 !py-[14px] pl-[24px] pr-[8px]">
                        Saiba mais
                        <span className="flex size-8 items-center justify-center rounded-full bg-cm-footer text-white">
                          <ArrowRight size={14} />
                        </span>
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        {max > 0 && (
          <>
            <button aria-label="Anterior" onClick={prev} className="cm-arrow absolute left-[14px] top-1/2 hidden -translate-y-1/2 xl:flex">
              <ChevronLeft size={18} />
            </button>
            <button aria-label="Próximo" onClick={next} className="cm-arrow absolute right-[14px] top-1/2 hidden -translate-y-1/2 xl:flex">
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>
      {max > 0 && (
        <ul className="hidden h-[18px] items-center justify-center gap-2 pt-2 xl:flex">
          {Array.from({ length: max + 1 }).map((_, i) => (
            <li key={i}>
              <button
                aria-label={`Slide ${i + 1}`}
                onClick={() => go(i)}
                className={`block rounded-full transition-all ${i === index ? "h-2 w-6 bg-cm-dark/30" : "size-2 bg-cm-dark/15"}`}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
