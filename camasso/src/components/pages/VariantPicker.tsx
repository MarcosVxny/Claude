"use client";

import { useState } from "react";
import type { Product } from "@/lib/catalog";

/** Escolha de versão (ex.: com/sem cutter). Avisa a galeria (evento "cm-variant") para abrir o vídeo da versão, se houver. */
export function VariantPicker({ variants }: { variants: NonNullable<Product["variants"]> }) {
  const [a, setA] = useState(0);
  const pick = (k: number) => {
    setA(k);
    window.dispatchEvent(new CustomEvent("cm-variant", { detail: variants.options[k].label }));
  };
  return (
    <div>
      <h2 className="text-[13px] font-medium text-cm-text">{variants.title}</h2>
      <div className="mt-3 inline-flex rounded-full bg-[#e9efec] p-1" role="radiogroup" aria-label={variants.title}>
        {variants.options.map((o, k) => (
          <button key={o.label} type="button" role="radio" aria-checked={k === a} onClick={() => pick(k)} className={`rounded-full px-5 py-2 text-[15px] font-medium transition-colors ${k === a ? "bg-cm-green-dark text-white shadow-[0_6px_16px_rgba(0,133,66,0.25)]" : "text-cm-dark hover:bg-white/70"}`}>
            {o.label}
          </button>
        ))}
      </div>
      <p key={a} className="tl-card-lite mt-2.5 text-[14.5px] leading-[22px] text-cm-text">{variants.options[a].note}</p>
    </div>
  );
}
