"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO } from "./data";

export function Hero() {
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Respeita "reduzir movimento": o vídeo começa parado.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      setPaused(true);
    }
  }, []);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }

  return (
    <section className="relative isolate flex min-h-[560px] items-end justify-center overflow-hidden bg-cm-footer text-white xl:min-h-screen">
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
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061f1e]/70 via-[#061f1e]/15 to-[#061f1e]/35" />
      <div className="cm-container flex w-full flex-col items-center gap-6 pb-[72px] text-center">
        <h1 className="sr-only">Camasso: soluções para identificação, impressão e atendimento</h1>
        <a href={HERO.cta.href} className="hero-cta cm-btn !bg-cm-green !text-cm-footer">
          {HERO.cta.label}
          <ArrowRight size={16} />
        </a>
      </div>
      <button
        type="button"
        aria-label={paused ? "Retomar vídeo" : "Pausar vídeo"}
        onClick={toggle}
        className="absolute bottom-6 right-[clamp(15px,4.1vw,78px)] flex size-9 items-center justify-center rounded-full border border-white/40 text-white backdrop-blur-sm transition-colors hover:bg-white/10"
      >
        {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
      </button>
    </section>
  );
}
