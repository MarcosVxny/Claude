"use client";

import { useState } from "react";

/** Galeria do produto: imagem principal e miniaturas clicáveis. */
export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="lg:sticky lg:top-[96px]">
      <div className="overflow-hidden rounded-[18px] border border-black/5 bg-white">
        <img src={images[i]} alt={alt} className="aspect-square size-full object-cover" />
      </div>
      <ul className="mt-3 grid grid-cols-4 gap-3">
        {images.map((src, k) => (
          <li key={k}>
            <button
              type="button"
              onClick={() => setI(k)}
              aria-label={`Ver imagem ${k + 1}`}
              aria-current={k === i}
              className={`block w-full overflow-hidden rounded-[12px] border-2 bg-white transition-colors ${k === i ? "border-cm-green-dark" : "border-transparent hover:border-black/15"}`}
            >
              <img src={src} alt="" loading="lazy" className="aspect-square size-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
