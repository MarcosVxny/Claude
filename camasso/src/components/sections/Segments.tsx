"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { useCarousel } from "./useCarousel";
import { SEGMENTS } from "./data";

const PER_VIEW = 3;
const GAP = 24;

export function Segments() {
  const max = Math.max(0, SEGMENTS.length - PER_VIEW);
  const { index, go, next, prev } = useCarousel(max, 7000);
  return (
    <section id="segmentos" className="cm-section relative bg-white">
      <div className="cm-container text-center">
        <h2 className="cm-h2 mb-10">Segmentos que atendemos</h2>
      </div>
      <div className="cm-container relative">
        <div className="overflow-hidden py-[15px]">
          <ul
            className="flex gap-6 text-left transition-transform duration-500 ease-out max-xl:!translate-x-0 max-xl:overflow-x-auto"
            style={{ transform: `translateX(calc(-1 * ${index} * (100% + ${GAP}px) / ${PER_VIEW}))` }}
          >
            {SEGMENTS.map((s) => {
              return (
                <li key={s.title} className="flex w-[80vw] shrink-0 sm:w-[calc((100%-24px)/2)] xl:w-[calc((100%-48px)/3)]">
                  <div className="cm-card flex w-full flex-col overflow-hidden">
                    <div className="aspect-[16/9] w-full">
                      <ImagePlaceholder src={s.image} alt={s.title} label={`Imagem: ${s.title}`} />
                    </div>
                    <div className="flex flex-1 flex-col p-8">
                    <h3 className="cm-h3">{s.title}</h3>
                    <p className="mt-4 text-[15px] leading-[22px] text-cm-text">{s.text}</p>
                    <ul className="mt-4 space-y-1.5 border-t border-black/5 pt-4 text-[14px] leading-[20px] text-cm-dark">
                      {s.items.map((it) => (
                        <li key={it} className="flex gap-2">
                          <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-cm-green" />
                          {it}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-6">
                      <a href={s.href} className="cm-btn cm-btn-primary !gap-3 !py-[14px] pl-[24px] pr-[8px]">
                        Saiba mais
                        <span className="flex size-8 items-center justify-center rounded-full bg-cm-footer text-white">
                          <ArrowRight size={14} />
                        </span>
                      </a>
                    </div>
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
