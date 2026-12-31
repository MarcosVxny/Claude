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
    let last = "";
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55))).toFixed(3);
      if (p === last) return; // já recolheu: não mexe em nada no resto da página
      last = p;
      sectionRef.current?.style.setProperty("--p", p);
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

  // O vídeo só começa a baixar depois que a página carregou; até lá aparece a foto (o primeiro quadro).
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setSrc(window.innerWidth < 1024 ? HERO.videoSmall : HERO.video);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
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
      if (!src) v.src = HERO.video;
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
      <picture>
        <source media="(max-aspect-ratio: 3/4)" srcSet={HERO.posterSmall} />
        <img src={HERO.poster} alt="" fetchPriority="high" width={1534} height={1080} className="absolute inset-0 -z-20 size-full object-cover" />
      </picture>
      <video
        ref={videoRef}
        className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
        src={src}
        onPlaying={() => setPlaying(true)}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061f1e]/80 via-[#061f1e]/10 to-[#061f1e]/35" />
      <div className="hero-row cm-container flex w-full flex-col gap-6 pb-20 sm:gap-8 sm:pb-24 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end lg:pb-[88px]">
        {/* Canto inferior esquerdo: título e linha de apoio */}
        <div className="hero-cta hero-left min-w-0 max-w-[820px]">
          <h1 className="text-balance text-[34px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[52px] lg:text-[clamp(46px,4.7vw,84px)]">
            Identificação sem margem para erro.
          </h1>
          <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80 sm:mt-4 sm:text-[13px] sm:tracking-[0.14em]">
            Pulseiras, etiquetas, impressoras, PDVs e totens
          </p>
        </div>

        {/* Canto inferior direito: atalhos e botão */}
        <div className="hero-cta hero-right flex flex-col items-start gap-3 sm:gap-4 lg:items-end lg:justify-self-end">
          <ul className="flex flex-wrap gap-1.5 sm:gap-2 lg:justify-end">
            {TAGS.map((t) => (
              <li key={t.label}>
                <a
                  href={t.href}
                  className="block rounded-md border border-cm-green/70 bg-black/35 px-2.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.08em] text-white sm:px-3.5 sm:py-2 sm:text-[12px] sm:tracking-[0.1em] transition-colors hover:bg-cm-green hover:text-cm-footer"
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={HERO.cta.href}
            className="flex w-full items-center justify-between gap-10 rounded-[6px] bg-white py-1.5 pl-4 pr-1.5 text-[15px] font-medium sm:py-2 sm:pl-5 sm:pr-2 sm:text-[17px] text-cm-dark transition-shadow hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] sm:w-[340px]"
          >
            {HERO.cta.label}
            <span className="flex size-9 items-center justify-center rounded-[4px] bg-cm-green text-cm-footer sm:size-10">
              <ArrowUpRight size={20} />
            </span>
          </a>
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Retomar vídeo" : "Pausar vídeo"}
        onClick={toggle}
        className="absolute right-[var(--cm-gx)] top-24 flex size-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white transition-colors hover:bg-white/10"
      >
        {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
      </button>
      </div>
    </section>
  );
}
