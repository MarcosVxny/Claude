"use client";

import { useEffect, useState } from "react";

type Item = { label: string; image: string };

/** Abertura em tela cheia: texto central que troca, com imagens desfocadas ao fundo em fade. */
export function HubHero({ title, description, items }: { title: string; description: string; items: Item[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 3600);
    return () => clearInterval(t);
  }, [items.length]);
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#061f1e] text-center text-white">
      {items.map((it, k) => (
        <img
          key={it.label}
          src={it.image}
          alt=""
          aria-hidden
          className={`absolute inset-0 -z-20 size-full scale-110 object-cover blur-[28px] transition-opacity duration-[1400ms] ease-in-out ${k === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#061f1e]/60" />
      <div className="cm-container">
        <h1 className="text-[22px] font-medium tracking-[-0.01em] text-white/85 sm:text-[26px]">{title}</h1>
        <div className="relative mx-auto mt-4 h-[1.15em] max-w-[1100px] text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[68px] lg:text-[88px]" aria-live="polite">
          {items.map((it, k) => (
            <span
              key={it.label}
              className={`absolute inset-x-0 top-0 flex items-start justify-center transition-[opacity,transform] duration-700 ease-out ${k === i ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
              aria-hidden={k !== i}
            >
              {it.label}
            </span>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-[680px] text-balance text-[17px] leading-[26px] text-white/90 lg:text-[20px] lg:leading-[30px]">{description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="/#contato" className="cm-btn !bg-cm-green !text-cm-footer">
            Solicitar contato
          </a>
          <a href="#categorias" className="cm-btn !border !border-white/60 !bg-transparent !text-white hover:!bg-white/10">
            Ver categorias
          </a>
        </div>
      </div>
    </section>
  );
}
