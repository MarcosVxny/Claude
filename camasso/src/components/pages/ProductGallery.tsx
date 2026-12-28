"use client";

import { useEffect, useState } from "react";

const MS = 4000;

/** Galeria: imagem principal e miniaturas; avança sozinha em loop (cronômetro na miniatura ativa) e aceita clique. */
export function ProductGallery({ images, alt, cover = [] }: { images: string[]; alt: string; cover?: boolean[] }) {
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0); // reinicia o cronômetro a cada troca
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (hover || reduced) return;
    const t = setTimeout(() => setI((v) => (v + 1) % images.length), MS);
    return () => clearTimeout(t);
  }, [i, tick, hover, reduced, images.length]);
  const go = (k: number) => {
    setI(k);
    setTick((v) => v + 1);
  };
  return (
    <div className="lg:sticky lg:top-[96px]" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="relative aspect-[5/4] overflow-hidden rounded-[18px] bg-white">
        {images.map((src, k) => (
          <img key={k} src={src} alt={k === i ? alt : ""} aria-hidden={k !== i} className={`absolute inset-0 size-full ${cover[k] ? "object-cover" : "object-contain"} transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <ul className={`mt-3 grid ${images.length > 4 ? "grid-cols-5 gap-2.5" : "grid-cols-4 gap-3"} ${images.length < 2 ? "hidden" : ""}`}>
        {images.map((src, k) => (
          <li key={k}>
            <button type="button" onClick={() => go(k)} aria-label={`Ver imagem ${k + 1}`} aria-current={k === i} className={`relative block w-full overflow-hidden rounded-[12px] border-2 bg-white transition-colors ${k === i ? "border-cm-dark" : "border-transparent hover:border-black/15"}`}>
              <img src={src} alt="" loading="lazy" className={`aspect-[4/3] size-full ${cover[k] ? "object-cover" : "object-contain"}`} />
              {k === i && !hover && !reduced && (
                <span key={`${i}-${tick}`} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-cm-green" style={{ animation: `cm-gal ${MS}ms linear forwards` }} />
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
