"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { HERO } from "./data";

const TAGS = [
  { label: "Pulseiras", href: "#solucoes" },
  { label: "Etiquetas", href: "#solucoes" },
  { label: "Impressoras", href: "#solucoes" },
  { label: "Outsourcing", href: "#outsourcing" },
];

export function Hero() {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // Ao rolar, o vídeo "encolhe": ganha margens laterais, cantos arredondados e desce abaixo do menu.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55)));
      sectionRef.current?.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Fora da tela o vídeo pausa (libera CPU/GPU para o resto da página), a menos que a pessoa tenha pausado.
  const userPaused = useRef(false);
  useEffect(() => {
    const el = sectionRef.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!userPaused.current) v.play().catch(() => {});
      } else v.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Respeita "reduzir movimento": o vídeo começa parado.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      userPaused.current = true;
      setPaused(true);
    }
  }, []);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      userPaused.current = false;
      setPaused(false);
    } else {
      v.pause();
      userPaused.current = true;
      setPaused(true);
    }
  }

  return (
    <section
      ref={sectionRef}
      className="flex h-[100svh] min-h-[560px] flex-col bg-cm-muted"
      style={{ ["--p" as string]: 0 }}
    >
      <div
        className="hero-clip relative isolate flex min-h-0 flex-1 items-end overflow-hidden bg-cm-footer text-white"
      >
      <video
        ref={videoRef}
        className="hero-video absolute inset-0 -z-20 size-full object-cover"
        src={HERO.video}
        poster={HERO.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061f1e]/80 via-[#061f1e]/10 to-[#061f1e]/35" />
      <div className="cm-container flex w-full flex-col gap-8 pb-24 lg:flex-row lg:items-end lg:justify-between lg:pb-[88px]">
        {/* Canto inferior esquerdo: título e linha de apoio */}
        <div className="hero-cta hero-left max-w-[820px]">
          <h1 className="text-[40px] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[56px] lg:text-[72px] 2xl:text-[88px]">
            Identificação sem margem para erro.
          </h1>
          <p className="mt-4 text-[12px] font-medium uppercase tracking-[0.14em] text-white/80 sm:text-[13px]">
            Pulseiras, etiquetas, impressoras, PDVs e totens
          </p>
        </div>

        {/* Canto inferior direito: atalhos e botão */}
        <div className="hero-cta hero-right flex flex-col items-start gap-4 lg:items-end">
          <ul className="flex flex-wrap gap-2 lg:justify-end">
            {TAGS.map((t) => (
              <li key={t.label}>
                <a
                  href={t.href}
                  className="block rounded-md border border-cm-green/70 bg-black/35 px-3.5 py-2 text-[12px] font-medium uppercase tracking-[0.1em] text-white transition-colors hover:bg-cm-green hover:text-cm-footer"
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={HERO.cta.href}
            className="flex w-full items-center justify-between gap-10 rounded-[6px] bg-white py-2 pl-5 pr-2 text-[17px] font-medium text-cm-dark transition-shadow hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] sm:w-[340px]"
          >
            {HERO.cta.label}
            <span className="flex size-10 items-center justify-center rounded-[4px] bg-cm-green text-cm-footer">
              <ArrowUpRight size={20} />
            </span>
          </a>
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Retomar vídeo" : "Pausar vídeo"}
        onClick={toggle}
        className="absolute right-[clamp(15px,4.1vw,78px)] top-24 flex size-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white transition-colors hover:bg-white/10"
      >
        {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
      </button>
      </div>
    </section>
  );
}
