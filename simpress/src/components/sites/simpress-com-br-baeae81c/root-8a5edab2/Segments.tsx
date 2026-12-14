"use client";

import { ArrowRightIcon, ChevronIcon } from "../shared/icons";
import { useCarousel } from "../shared/useCarousel";
import { SEGMENTS, S } from "./data";

const PER_VIEW = 3;
const GAP = 24;

export function Segments() {
  const max = SEGMENTS.length - PER_VIEW;
  const { index, go, next, prev } = useCarousel(max, 7000);
  return (
    <section id="segmentos" className="sp-section relative bg-white">
      <div className="sp-container text-center">
        <div className="sp-eyebrow !mb-4 !text-[15px] !normal-case !tracking-normal">Soluções completas para sua empresa, seja qual for a área de atuação</div>
        <h2 className="sp-h2 mb-8 text-sp-dark">Segmentos</h2>
      </div>
      <div className="sp-container relative">
        <div className="my-[5px] mb-[10px] overflow-hidden py-[15px]">
          <ul
            className="flex gap-6 text-left transition-transform duration-500 ease-out max-xl:!translate-x-0 max-xl:overflow-x-auto"
            style={{ transform: `translateX(calc(-1 * ${index} * (100% + ${GAP}px) / ${PER_VIEW}))` }}
          >
            {SEGMENTS.map((s) => (
              <li key={s.title} className="flex w-[80vw] shrink-0 sm:w-[calc((100%-24px)/2)] xl:w-[calc((100%-48px)/3)]">
                <div className="sp-card flex w-full flex-col">
                  <img src={`${S}/${s.img}`} alt={s.title} className="h-[60px] object-contain object-left" style={{ width: s.w }} />
                  <h3 className="sp-h3 mt-4">{s.title}</h3>
                  <div className="mt-4 text-[15px] leading-[22px] text-sp-text">{s.text}</div>
                  <div className="mt-auto pt-5">
                    <a href={s.href} className="sp-btn sp-grad gap-3 pl-[25px] pr-[6px]">
                      Saiba mais
                      <span className="flex size-8 items-center justify-center rounded-full bg-[#061e33] p-[9px] text-white">
                        <ArrowRightIcon />
                      </span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <button
          aria-label="Anterior"
          onClick={prev}
          className="sp-arrow absolute left-[14px] top-1/2 hidden -translate-y-1/2 xl:flex"
        >
          <ChevronIcon dir="left" />
        </button>
        <button
          aria-label="Próximo"
          onClick={next}
          className="sp-arrow absolute right-[14px] top-1/2 hidden -translate-y-1/2 xl:flex"
        >
          <ChevronIcon dir="right" />
        </button>
      </div>
      <ul className="hidden h-[18px] items-center justify-center gap-2 pt-0 xl:flex">
        {SEGMENTS.map((s, i) => (
          <li key={s.title}>
            <button
              aria-label={`Slide ${i + 1}`}
              onClick={() => go(i)}
              className={`block rounded-full border transition-all ${
                i === index ? "h-2 w-6 border-transparent bg-sp-dark/30" : "size-2 border-transparent bg-sp-dark/15"
              }`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
