"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { HERO } from "./data";

const INTERVAL = 6000;

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) v.pause();
    else v.play().catch(() => {});
  }, [reduced]);

  useEffect(() => {
    if (paused || reduced) return;
    const id = setTimeout(() => setI((n) => (n + 1) % HERO.messages.length), INTERVAL);
    return () => clearTimeout(id);
  }, [i, paused, reduced]);

  const m = HERO.messages[i];

  return (
    <section className="relative isolate flex min-h-[600px] items-center justify-center overflow-hidden bg-cm-footer text-white xl:min-h-[calc(100vh-112px)]">
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 size-full object-cover"
        src={HERO.video}
        poster={HERO.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_80%_at_50%_50%,rgba(6,31,30,0.62)_0%,rgba(6,31,30,0.86)_100%)]"
      />
      <div className="cm-container w-full py-[80px] text-center">
        <p className="cm-eyebrow cm-eyebrow--light justify-center">{HERO.eyebrow}</p>
        <div className="mx-auto flex min-h-[260px] max-w-[980px] flex-col items-center justify-center sm:min-h-[240px]" aria-live="off">
          <p key={`p${i}`} className="cm-fade mb-5 text-[17px] italic text-white/70 xl:text-[19px]">
            {m.pain}
          </p>
          <h1 key={`h${i}`} className="cm-h1 cm-fade !text-[clamp(30px,22px+2.6vw,60px)] !leading-[1.05]">
            {m.benefit}
          </h1>
        </div>
        <p className="mx-auto mt-6 max-w-[640px] text-[17px] leading-[27px] text-white/85 xl:text-[19px]">{HERO.text}</p>
        <a href={HERO.cta.href} className="cm-btn !bg-cm-green !text-cm-footer mt-9">
          {HERO.cta.label}
          <ArrowRight size={16} />
        </a>
        <div className="mt-10 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label={paused ? "Retomar rotação das mensagens" : "Pausar rotação das mensagens"}
            onClick={() => setPaused((p) => !p)}
            className="flex size-8 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10"
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
          <ul className="flex items-center gap-2">
            {HERO.messages.map((_, n) => (
              <li key={n}>
                <button
                  type="button"
                  aria-label={`Mensagem ${n + 1} de ${HERO.messages.length}`}
                  aria-current={n === i}
                  onClick={() => setI(n)}
                  className={`block h-2 rounded-full transition-all ${n === i ? "w-7 bg-cm-green" : "w-2 bg-white/40 hover:bg-white/70"}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
