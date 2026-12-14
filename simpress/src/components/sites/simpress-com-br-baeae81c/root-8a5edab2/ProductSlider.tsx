"use client";

import { ArrowRightIcon, ChevronIcon } from "../shared/icons";
import { useCarousel } from "../shared/useCarousel";
import { PRODUCTS, S } from "./data";

export function ProductSlider() {
  const { index, next, prev } = useCarousel(PRODUCTS.length - 1, 7000);
  return (
    <section className="sp-section relative bg-white">
     <div className="sp-container relative">
      <div className="overflow-hidden rounded-[14px]">
      <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {PRODUCTS.map((p) => (
          <div key={p.title} className="grid w-full shrink-0 xl:min-h-[480px] xl:grid-cols-[51.4%_1fr]" style={{ backgroundColor: p.bg }}>
            <div className="flex items-center px-6 py-12 text-white xl:px-0 xl:py-0 xl:pl-[72px] xl:pr-[96px]">
              <div className="w-full max-w-[485px]">
                <img
                  src={`${S}/${p.logo}`}
                  alt={p.title}
                  width={p.logoW}
                  height={p.logoH}
                  className="brightness-0 invert"
                  style={{ width: p.logoW, height: p.logoH }}
                />
                <h2 className="sp-h3 mt-6 !text-white">{p.title}</h2>
                <p className="mb-5 mt-4 text-[18px] leading-[27px] tracking-[-0.2px] text-white/90">{p.text}</p>
                <ul className="mb-8 list-disc pl-[24px] text-[17px] leading-[27px] text-white/90">
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <a href={p.href} className="sp-btn gap-3 border-white/70 pl-[25px] pr-[6px] text-white">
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
      </div>
      <button
        aria-label="Anterior"
        onClick={prev}
        className="sp-arrow absolute left-[calc(clamp(15px,4.1vw,78px)+(100%-2*clamp(15px,4.1vw,78px))*0.514+16px)] top-1/2 hidden -translate-y-1/2 xl:flex"
      >
        <ChevronIcon dir="left" />
      </button>
      <button
        aria-label="Próximo"
        onClick={next}
        className="sp-arrow absolute right-[calc(clamp(15px,4.1vw,78px)+16px)] top-1/2 hidden -translate-y-1/2 xl:flex"
      >
        <ChevronIcon dir="right" />
      </button>
    </div>
    </section>
  );
}
