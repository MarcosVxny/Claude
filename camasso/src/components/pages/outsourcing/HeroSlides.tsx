"use client";

import { useEffect, useState } from "react";

/** Fundo do hero que troca sozinho entre as fotos dos equipamentos, com blur leve e crossfade. */
export function HeroSlides({ images, interval = 5000 }: { images: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % images.length), interval);
    return () => clearInterval(t);
  }, [images.length, interval]);
  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        {images.map((src, k) => (
          <img key={src} src={src} alt="" loading={k === 0 ? "eager" : "lazy"} className={`cm-slide absolute inset-0 size-full object-cover blur-[3px] ${k === i ? "is-on" : ""}`} />
        ))}
      </div>
      <div className="absolute bottom-[238px] left-1/2 z-10 flex -translate-x-1/2 gap-2 lg:bottom-[150px]">
        {images.map((src, k) => (
          <button key={src} type="button" aria-label={`Imagem ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-7 bg-cm-green" : "w-1.5 bg-white/50 hover:bg-white/80"}`} />
        ))}
      </div>
    </>
  );
}
