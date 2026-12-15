"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { SOLUTIONS, wa } from "./data";

export function Solutions() {
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const total = SOLUTIONS.length;

  const mark = (n: number) =>
    setSeen((s) => {
      if (s.has(n)) return s;
      const x = new Set(s);
      x.add(n);
      return x;
    });

  // Marca como "explorado" quando o card aparece bem na tela (vale também no celular, sem hover).
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) mark(Number((e.target as HTMLElement).dataset.n));
        }),
      { threshold: 0.7 },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const done = seen.size === total;

  return (
    <section id="solucoes" className="cm-section bg-cm-muted">
      <div className="cm-container">
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="cm-eyebrow">Soluções</p>
            <h2 className="cm-h2 max-w-[640px]">Escolha por onde começar</h2>
          </div>
          <div className="w-full max-w-[360px]" aria-live="polite">
            <div className="mb-2 flex items-center justify-between text-[14px] font-medium text-cm-dark">
              <span>Categorias exploradas</span>
              <span>
                {seen.size}/{total}
              </span>
            </div>
            <div className="flex gap-1.5" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={seen.size} aria-label="Progresso de exploração">
              {SOLUTIONS.map((s, n) => (
                <span
                  key={s.name}
                  className="h-2 flex-1 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: seen.has(n) ? s.color : "rgba(10,42,42,0.12)" }}
                />
              ))}
            </div>
            <p className="mt-2 min-h-[22px] text-[14px] text-cm-text">
              {done ? (
                <a href={wa("Olá! Vi todas as soluções da Camasso e quero um orçamento.")} className="cm-link !text-[14px]">
                  Você viu tudo! Peça seu orçamento
                </a>
              ) : (
                "Passe o mouse ou role para descobrir cada solução."
              )}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {SOLUTIONS.map((s, n) => {
            const isSeen = seen.has(n);
            return (
              <a
                key={s.name}
                href={s.href}
                data-n={n}
                ref={(el) => {
                  refs.current[n] = el;
                }}
                onPointerEnter={() => mark(n)}
                onFocus={() => mark(n)}
                onPointerMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                }}
                style={{ ["--c" as string]: s.color }}
                className="group relative isolate flex flex-col overflow-hidden rounded-[14px] bg-[radial-gradient(120%_90%_at_100%_0%,#0f6b45_0%,#0a2a2a_48%,#061f1e_100%)] text-white shadow-[0_12px_32px_rgba(6,31,30,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(6,31,30,0.28)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* brilho verde que acompanha o mouse */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--c) 38%, transparent), transparent 62%)",
                  }}
                />
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <ImagePlaceholder src={s.image} alt={s.name} label={`Imagem: ${s.name}`} />
                </div>
                <div className="flex flex-1 flex-col p-7 xl:p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="h-[3px] w-8 rounded-full transition-all duration-500 group-hover:w-16" style={{ backgroundColor: s.color }} />
                    <span
                      className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em]"
                      style={{ borderColor: s.color, color: s.color }}
                    >
                      {isSeen ? <Check size={12} strokeWidth={3} /> : null}
                      {isSeen ? "Explorado" : `Fase ${String(n + 1).padStart(2, "0")}`}
                    </span>
                  </div>
                  <span className="text-[28px] font-semibold leading-none tracking-[-0.03em]">{s.name}</span>
                  <strong className="mt-3 block text-[14px] font-semibold leading-[19px]">{s.tag}</strong>
                  <p className="mt-4 flex-1 text-[15px] leading-[23px] text-white/75">{s.text}</p>
                  <span className="mt-6 inline-flex items-center gap-3 text-[15px] font-semibold">
                    Saiba mais
                    <span
                      className="flex size-8 items-center justify-center rounded-full text-[#061f1e] transition-transform group-hover:translate-x-1"
                      style={{ backgroundColor: s.color }}
                    >
                      <ArrowRight size={14} />
                    </span>
                  </span>
                </div>
                {/* barra de "XP": enche ao passar o mouse e fica cheia depois de explorada */}
                <span className="block h-1.5 w-full bg-white/10" aria-hidden>
                  <span
                    className="block h-full transition-all duration-700 ease-out group-hover:w-full motion-reduce:transition-none"
                    style={{ backgroundColor: s.color, width: isSeen ? "100%" : "12%" }}
                  />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
