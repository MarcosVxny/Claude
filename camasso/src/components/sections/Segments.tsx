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
            {SEGMENTS.map((s, n) => (
              <li key={s.title} className="flex w-[80vw] shrink-0 sm:w-[calc((100%-24px)/2)] xl:w-[calc((100%-48px)/3)]">
                <a
                  href={s.href}
                  className="group relative flex w-full flex-col overflow-hidden rounded-[14px] border border-black/[0.06] bg-white shadow-[0_6px_24px_rgba(6,31,30,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,31,30,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <div className="size-full transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none">
                      <ImagePlaceholder src={s.image} alt={s.title} label={`Imagem: ${s.title}`} />
                    </div>
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#061f1e]/45 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-[#061f1e]/80 px-3 py-1 text-[12px] font-semibold tracking-[0.08em] text-white backdrop-blur-sm">
                      <span className="text-cm-green">{String(n + 1).padStart(2, "0")}</span>
                      <span className="text-white/50"> / {SEGMENTS.length}</span>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-7 pb-7 pt-6">
                    <span className="mb-4 h-[3px] w-8 rounded-full bg-cm-green transition-all duration-500 group-hover:w-14" />
                    <h3 className="cm-h3">{s.title}</h3>
                    <p className="mt-3 line-clamp-4 text-[15px] leading-[22px] text-cm-text">{s.text}</p>
                    <span className="mt-auto inline-flex items-center gap-3 pt-6 text-[15px] font-semibold text-cm-dark">
                      Saiba mais
                      <span className="flex size-8 items-center justify-center rounded-full bg-cm-green text-[#061f1e] transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </span>
                    </span>
                  </div>
                </a>
              </li>
            ))}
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
