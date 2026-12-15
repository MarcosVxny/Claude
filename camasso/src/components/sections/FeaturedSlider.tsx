"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCarousel } from "./useCarousel";
import { FEATURED, wa } from "./data";

// Cor de destaque de cada "fase" (mesma paleta dos cards de soluções).
const ACCENTS = ["#0fb34b", "#7dd758", "#14c8a8", "#34d399", "#a3e635", "#22c55e", "#0fb34b"];
const INTERVAL = 8000;

// Textura: grade de pontos + faixas diagonais finas + ruído, sobre o verde.
// Textura discreta: só uma grade de pontos bem suave sobre o verde.
const TEXTURE = "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1.4px)";

export function FeaturedSlider() {
  const { index, next, prev } = useCarousel(FEATURED.length - 1, INTERVAL);
  return (
    <section className="cm-section relative bg-white">
      <div className="cm-container relative">
        <div className="relative">
        <div className="overflow-hidden rounded-[14px]">
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
            {FEATURED.map((p, n) => (
              <div key={p.title} className="grid w-full shrink-0 xl:min-h-[400px] xl:grid-cols-[51.4%_1fr]" style={{ backgroundColor: p.bg }}>
                <div
                  className="group relative isolate flex items-center overflow-hidden px-6 py-12 text-white xl:px-0 xl:py-8 xl:pl-[72px] xl:pr-[96px]"
                  style={{ ["--c" as string]: ACCENTS[n] }}
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                  }}
                >
                  {/* textura */}
                  <span aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: TEXTURE, backgroundSize: "24px 24px" }} />
                  {/* cor da fase + brilho que acompanha o mouse */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{
                      background:
                        "radial-gradient(70% 90% at 0% 100%, color-mix(in srgb, var(--c) 16%, transparent), transparent 70%), radial-gradient(320px circle at var(--mx, 70%) var(--my, 20%), color-mix(in srgb, var(--c) 10%, transparent), transparent 65%)",
                    }}
                  />
                  <span aria-hidden className="absolute inset-y-0 left-0 w-[3px]" style={{ backgroundColor: ACCENTS[n] }} />
                  <div className="w-full max-w-[520px]">
                    <h3 className="cm-h3 !text-white">{p.title}</h3>
                    <p className="mb-4 mt-3 text-[18px] leading-[27px] text-white/90">{p.text}</p>
                    <ul className="mb-6 list-disc pl-[24px] text-[16px] leading-[27px] text-white/90 marker:text-[var(--c)]">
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
                        className="cm-btn !text-cm-footer"
                        style={{ backgroundColor: ACCENTS[n] }}
                      >
                        Pedir orçamento
                      </a>
                    </div>
                  </div>
                </div>
                <div className="relative h-[280px] bg-[#eef4f6] xl:h-auto">
                  <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 size-full object-cover" />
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
