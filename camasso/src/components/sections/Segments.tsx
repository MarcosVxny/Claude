"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Factory, FlaskConical, GraduationCap, HeartPulse, Pause, Pill, Play, ShoppingCart, Truck, Utensils } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { SEGMENTS } from "./data";

const AUTOPLAY_MS = 6500;
/** Mesmo slug de `slugify` (catalog.ts): o "Saiba mais" leva para a página do segmento, camasso.com.br/<segmento>/. */
const segSlug = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Versão horizontal da imagem (telas largas); a vertical 4:5 é usada no celular.
const webp = (src: string, suf = "") => src.replace(/\.jpg$/, `${suf}.webp`);
const wide = (src: string) => src.replace("/img/segmentos/", "/img/segmentos-wide/");
const wideSet = (src: string) => `${webp(wide(src), "-1280")} 1280w, ${webp(wide(src))} 2048w`;

/**
 * Segmentos em destaque, no estilo "slides da Apple TV": slide central grande, vizinhos aparecendo
 * nas laterais, texto e botão sobre a imagem, pontos e botão de pausa embaixo.
 */
const DECOR = [HeartPulse, Pill, FlaskConical, Truck, Factory, ShoppingCart, Utensils, GraduationCap];

/** Ícones dos segmentos, apenas decoração ao lado do título. */
function SegmentIcons() {
  return (
    <div aria-hidden className="hidden shrink-0 items-center gap-3 lg:flex">
      {DECOR.map((Icon, i) => (
        <span key={i} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="flex size-[52px] items-center justify-center rounded-full bg-white text-cm-green-dark shadow-[0_2px_14px_rgba(6,31,30,0.07)]">
          <Icon size={22} strokeWidth={1.7} />
        </span>
      ))}
    </div>
  );
}

export function Segments() {
  const max = SEGMENTS.length - 1;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const prevI = useRef(0);
  useEffect(() => {
    prevI.current = i;
  }, [i]);
  // Arrastar com o dedo (celular): o slide acompanha o dedo e troca ao soltar.
  const [dx, setDx] = useState(0);
  const touch = useRef<{ x: number; y: number; h?: boolean } | null>(null);
  const N = SEGMENTS.length;
  const half = Math.floor(N / 2);
  // posição circular de cada slide em relação ao ativo: -5..5 (o carrossel nunca "acaba")
  const rel = (n: number, cur: number) => ((((n - cur + half) % N) + N) % N) - half;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  // Fora da tela o carrossel para (não gasta processamento enquanto a pessoa vê outra parte da página).
  const box = useRef<HTMLUListElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const t = setTimeout(() => setI((v) => (v >= max ? 0 : v + 1)), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [i, paused, inView, max]);

  return (
    <section id="segmentos" className="cm-section overflow-hidden">
      <SectionTitle
        aside={<SegmentIcons />}
        lead="Segmentos."
        rest="Que atendemos."
        description="Do hospital ao varejo, da indústria à educação: levamos identificação, impressão e atendimento para onde a sua operação acontece."
      />

      <ul
        ref={box}
        data-reveal
        onTouchStart={(e) => {
          const t = e.touches[0];
          touch.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchMove={(e) => {
          const s0 = touch.current;
          if (!s0) return;
          const t = e.touches[0];
          const mx = t.clientX - s0.x;
          const my = t.clientY - s0.y;
          if (s0.h === undefined && Math.abs(mx) + Math.abs(my) > 8) s0.h = Math.abs(mx) > Math.abs(my);
          if (s0.h) setDx(mx);
        }}
        onTouchEnd={() => {
          if (dx < -40) setI((v) => (v >= max ? 0 : v + 1));
          else if (dx > 40) setI((v) => (v <= 0 ? max : v - 1));
          touch.current = null;
          setDx(0);
        }}
        onTouchCancel={() => {
          touch.current = null;
          setDx(0);
        }}
        className="relative mx-auto touch-pan-y select-none aspect-[4/5] w-[var(--w)] [--w:84vw] sm:aspect-[1.85] sm:[--w:68vw] 2xl:[--w:64vw]">
        {SEGMENTS.map((s, n) => {
          const o = rel(n, i);
          const active = o === 0;
          // só anima quando o slide anda pouco; ao dar a volta no carrossel ele "salta" fora da tela
          const animate = Math.abs(o - rel(n, prevI.current)) <= 2;
          return (
            <li
              key={s.title}
              aria-hidden={!active}
              onClick={() => !active && setI(n)}
              style={{ transform: `translateX(calc(${o} * (100% + 12px) + ${dx}px))` }}
              className={`absolute inset-0 overflow-hidden rounded-[22px] bg-[#c9cfcd] motion-reduce:transition-none ${
                animate && dx === 0 ? "transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,0.8,0.28,1)]" : ""
              } ${active ? "opacity-100" : Math.abs(o) === 1 ? "cursor-pointer opacity-45 hover:opacity-70" : "pointer-events-none opacity-0"}`}
            >
              <picture>
                <source media="(min-width: 640px)" srcSet={wideSet(s.image)} sizes="(min-width: 1536px) 64vw, 68vw" />
                <img src={webp(s.image)} alt={s.title} loading="lazy" decoding="async" width={900} height={1125} className="absolute inset-0 size-full object-cover" />
              </picture>
              <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#061f1e]/85 via-[#061f1e]/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 text-white sm:flex-row sm:items-center sm:gap-5 sm:p-8">
                <a
                  href={`/${segSlug(s.title)}/`}
                  tabIndex={active ? 0 : -1}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-cm-dark transition-transform hover:scale-[1.03]"
                >
                  Saiba mais <ArrowRight size={15} />
                </a>
                <div className="max-w-[820px]">
                  <strong className="block text-[17px] font-semibold leading-[22px] sm:text-[19px]">{s.title}</strong>
                  <p className="mt-0.5 line-clamp-2 text-[14px] leading-[20px] text-white/85 sm:text-[15px]">{s.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="cm-container relative mt-6 flex h-10 items-center justify-center">
        {/* Área de toque de 24px em cada ponto (o ponto visível continua pequeno) */}
        <ul className="flex items-center pr-11 sm:pr-0" aria-label="Escolher segmento">
          {SEGMENTS.map((s, n) => (
            <li key={s.title}>
              <button
                type="button"
                aria-current={n === i}
                aria-label={s.title}
                onClick={() => setI(n)}
                className={`group flex h-6 items-center justify-center ${n === i ? "w-9" : "w-6"}`}
              >
                <span className={`block h-2 rounded-full transition-all duration-300 ${n === i ? "w-7 bg-cm-dark" : "w-2 bg-cm-dark/25 group-hover:bg-cm-dark/50"}`} />
              </button>
            </li>
          ))}
        </ul>
        <button
          aria-label={paused ? "Retomar rotação" : "Pausar rotação"}
          onClick={() => setPaused((p) => !p)}
          className="absolute right-[var(--cm-gx)] flex size-9 items-center justify-center rounded-full bg-cm-dark/10 text-cm-dark transition-colors hover:bg-cm-dark/20"
        >
          {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
        </button>
      </div>
    </section>
  );
}
