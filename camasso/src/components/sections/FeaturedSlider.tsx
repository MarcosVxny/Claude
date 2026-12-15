"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCarousel } from "./useCarousel";
import { FEATURED, wa } from "./data";

// Cor de destaque de cada "fase" (mesma paleta dos cards de soluções).
const ACCENTS = ["#0fb34b", "#7dd758", "#14c8a8", "#a3e635"];
const INTERVAL = 8000;

// Textura: grade de pontos + faixas diagonais finas + ruído, sobre o verde.
const TEXTURE = [
  "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1.4px)",
  "repeating-linear-gradient(135deg, rgba(255,255,255,0.035) 0 2px, transparent 2px 14px)",
].join(",");
const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export function FeaturedSlider() {
  const { index, go, next, prev } = useCarousel(FEATURED.length - 1, INTERVAL);
  const [seen, setSeen] = useState<number[]>([0]);
  useEffect(() => {
    setSeen((s) => (s.includes(index) ? s : [...s, index]));
  }, [index]);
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
                  <span aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: TEXTURE, backgroundSize: "22px 22px, auto" }} />
                  <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08] mix-blend-overlay" style={{ backgroundImage: NOISE }} />
                  {/* cor da fase + brilho que acompanha o mouse */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10"
                    style={{
                      background:
                        "radial-gradient(70% 90% at 0% 100%, color-mix(in srgb, var(--c) 30%, transparent), transparent 70%), radial-gradient(360px circle at var(--mx, 70%) var(--my, 20%), color-mix(in srgb, var(--c) 22%, transparent), transparent 65%)",
                    }}
                  />
                  <span aria-hidden className="absolute inset-y-0 left-0 w-[5px]" style={{ backgroundColor: ACCENTS[n] }} />
                  <div className="w-full max-w-[520px]">
                    <div className="mb-4 flex items-center gap-3">
                      <span
                        className="rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em]"
                        style={{ borderColor: ACCENTS[n], color: ACCENTS[n] }}
                      >
                        Fase {String(n + 1).padStart(2, "0")}
                      </span>
                      <div className="flex flex-1 gap-1.5" role="tablist" aria-label="Escolher destaque">
                        {FEATURED.map((f, k) => (
                          <button
                            key={f.title}
                            role="tab"
                            aria-selected={k === index}
                            aria-label={f.title}
                            onClick={() => go(k)}
                            className="relative h-2 flex-1 overflow-hidden rounded-full transition-colors duration-500"
                            style={{ backgroundColor: seen.includes(k) ? ACCENTS[k] : "rgba(255,255,255,0.18)", opacity: k === index ? 1 : 0.55 }}
                          >
                            {k === index && (
                              <span
                                key={index}
                                className="cm-timer absolute inset-y-0 left-0 bg-white/60"
                                style={{ animationDuration: `${INTERVAL}ms` }}
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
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
                  <img src={p.image} alt={p.title} loading="lazy" className="absolute inset-0 size-full object-contain p-6" />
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
