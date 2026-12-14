"use client";

import { ArrowRightIcon, ChevronIcon } from "../shared/icons";
import { useCarousel } from "../shared/useCarousel";
import { PRODUCTS, S } from "./data";

export function ProductSlider() {
  const { index, next, prev } = useCarousel(PRODUCTS.length - 1, 7000);
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {PRODUCTS.map((p) => (
          <div key={p.title} className="grid w-full shrink-0 xl:min-h-[500px] xl:grid-cols-[51.4%_1fr]" style={{ backgroundColor: p.bg }}>
            <div className="flex items-center px-5 py-12 text-white xl:py-0 xl:pl-[104px] xl:pr-[144px]">
              <div className="w-full max-w-[485px]">
                <img
                  src={`${S}/${p.logo}`}
                  alt={p.title}
                  width={p.logoW}
                  height={p.logoH}
                  className="brightness-0 invert"
                  style={{ width: p.logoW, height: p.logoH }}
                />
                <h2 className="mt-5 text-[34px] font-semibold leading-[44.2px]">{p.title}</h2>
                <p className="mb-5 text-[20px] leading-[30px]">{p.text}</p>
                <ul className="mb-5 list-disc pl-[30px] text-[20px] leading-[30px]">
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <a href={p.href} className="sp-btn gap-3 border-white pl-[25px] pr-[6px] text-white">
                  Todos os produtos
                  <span className="flex size-8 items-center justify-center rounded-full bg-white p-[5px]" style={{ color: p.bg }}>
                    <ArrowRightIcon />
                  </span>
                </a>
              </div>
            </div>
            <div
              className="h-[300px] bg-cover bg-center bg-no-repeat xl:h-auto"
              style={{ backgroundImage: `url(${S}/${p.image})` }}
              role="img"
              aria-label={p.title}
            />
          </div>
        ))}
      </div>
      <button
        aria-label="Anterior"
        onClick={prev}
        className="absolute left-[15px] top-1/2 hidden h-14 w-[46px] -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#ebebeb] bg-white p-3 text-sp-indigo shadow-[-4px_2px_3px_1px_rgba(51,51,51,0.12)] xl:flex"
      >
        <ChevronIcon dir="left" />
      </button>
      <button
        aria-label="Próximo"
        onClick={next}
        className="absolute right-[15px] top-1/2 hidden h-14 w-[46px] -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#ebebeb] bg-white p-3 text-sp-indigo shadow-[-4px_2px_3px_1px_rgba(51,51,51,0.12)] xl:flex"
      >
        <ChevronIcon dir="right" />
      </button>
    </section>
  );
}
