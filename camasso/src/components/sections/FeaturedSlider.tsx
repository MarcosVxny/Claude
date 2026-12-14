"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCarousel } from "./useCarousel";
import { FEATURED, wa } from "./data";

export function FeaturedSlider() {
  const { index, next, prev } = useCarousel(FEATURED.length - 1, 8000);
  return (
    <section className="cm-section relative bg-white">
      <div className="cm-container relative">
        <div className="mb-10 lg:mb-14">
          <p className="cm-eyebrow">Destaques</p>
          <h2 className="cm-h2">Tecnologia e inovação para a sua operação</h2>
        </div>
        <div className="relative">
        <div className="overflow-hidden rounded-[14px]">
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
            {FEATURED.map((p) => (
              <div key={p.title} className="grid w-full shrink-0 xl:min-h-[480px] xl:grid-cols-[51.4%_1fr]" style={{ backgroundColor: p.bg }}>
                <div className="flex items-center px-6 py-12 text-white xl:px-0 xl:py-0 xl:pl-[72px] xl:pr-[96px]">
                  <div className="w-full max-w-[520px]">
                    <h3 className="cm-h3 !text-white">{p.title}</h3>
                    <p className="mb-5 mt-4 text-[18px] leading-[27px] text-white/90">{p.text}</p>
                    <ul className="mb-8 list-disc pl-[24px] text-[17px] leading-[27px] text-white/90">
                      {p.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-3">
                      <a href={p.href} className="cm-btn cm-btn-ghost !gap-3 !py-[14px] pl-[24px] pr-[8px]">
                        {p.cta}
                        <span className="flex size-8 items-center justify-center rounded-full bg-white" style={{ color: p.bg }}>
                          <ArrowRight size={14} />
                        </span>
                      </a>
                      <a
                        href={wa(`Olá! Quero saber mais sobre ${p.wa}.`)}
                        className="cm-btn !bg-cm-green !text-cm-footer"
                      >
                        Pedir orçamento
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex h-[320px] items-center justify-center bg-[#eef4f6] xl:h-auto">
                  <img src={p.image} alt={p.title} loading="lazy" className="size-full object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <button
          aria-label="Anterior"
          onClick={prev}
          className="cm-arrow absolute top-1/2 hidden -translate-y-1/2 xl:flex"
          style={{ left: "calc(51.4% + 16px)" }}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          aria-label="Próximo"
          onClick={next}
          className="cm-arrow absolute top-1/2 hidden -translate-y-1/2 xl:flex"
          style={{ right: 16 }}
        >
          <ChevronRight size={18} />
        </button>
        </div>
      </div>
    </section>
  );
}
