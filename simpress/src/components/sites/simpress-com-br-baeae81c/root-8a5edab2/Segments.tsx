"use client";

import { ArrowRightIcon, ChevronIcon } from "../shared/icons";
import { useCarousel } from "../shared/useCarousel";
import { SEGMENTS, S } from "./data";

const PER_VIEW = 3;
const PITCH = 423; // 353px card + 70px gap

export function Segments() {
  const max = SEGMENTS.length - PER_VIEW;
  const { index, go, next, prev } = useCarousel(max, 7000);
  return (
    <section id="segmentos" className="relative bg-white py-[70px]">
      <div className="mx-auto max-w-[1200px] px-5 text-center">
        <div className="text-[20px] font-semibold leading-7 text-sp-navy">Soluções completas para sua empresa, seja qual for a área de atuação</div>
        <h2 className="mb-5 text-[34px] font-semibold leading-[44.2px] text-sp-navy">Segmentos</h2>
      </div>
      <div className="relative mx-auto max-w-[1200px]">
        <div className="my-[5px] mb-[10px] overflow-hidden px-5 py-[15px] xl:px-0">
          <ul
            className="flex gap-[70px] text-left transition-transform duration-500 ease-out max-xl:!translate-x-0 max-xl:overflow-x-auto"
            style={{ transform: `translateX(-${index * PITCH}px)` }}
          >
            {SEGMENTS.map((s) => (
              <li key={s.title} className="flex">
                <div className="sp-card flex w-[353px] max-w-[80vw] shrink-0 flex-col">
                  <img src={`${S}/${s.img}`} alt={s.title} className="h-[60px] object-contain object-left" style={{ width: s.w }} />
                  <h3 className="text-[34px] font-semibold leading-[44.2px] text-sp-navy">{s.title}</h3>
                  <div className="mt-5 text-[16px] leading-6 text-sp-text">{s.text}</div>
                  <div className="mt-auto pt-5">
                    <a href={s.href} className="sp-btn sp-grad gap-3 pl-[25px] pr-[6px] text-white">
                      Saiba mais
                      <span className="flex size-8 items-center justify-center rounded-full bg-[#3478ff] p-[5px]">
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
          className="absolute left-[-61px] top-1/2 hidden h-14 w-[46px] -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#ebebeb] bg-white p-3 text-sp-indigo shadow-[-4px_2px_3px_1px_rgba(51,51,51,0.12)] xl:flex"
        >
          <ChevronIcon dir="left" />
        </button>
        <button
          aria-label="Próximo"
          onClick={next}
          className="absolute right-[-61px] top-1/2 hidden h-14 w-[46px] -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#ebebeb] bg-white p-3 text-sp-indigo shadow-[-4px_2px_3px_1px_rgba(51,51,51,0.12)] xl:flex"
        >
          <ChevronIcon dir="right" />
        </button>
      </div>
      <ul className="hidden h-[18px] items-center justify-center gap-3 pt-0 xl:flex">
        {SEGMENTS.map((s, i) => (
          <li key={s.title}>
            <button
              aria-label={`Slide ${i + 1}`}
              onClick={() => go(i)}
              className={`block rounded-full border ${
                i === index ? "sp-grad size-[18px] border-white" : "size-4 border-[rgba(126,126,126,0.4)] bg-white"
              }`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
