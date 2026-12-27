"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/** Vídeo do YouTube sob demanda: mostra a miniatura e só carrega o player (pesado) quando a pessoa clica. */
export function YouTubeFacade({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 size-full border-0"
      />
    );
  }
  return (
    <button type="button" onClick={() => setOn(true)} aria-label={`Reproduzir vídeo: ${title}`} className="group absolute inset-0 size-full">
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span aria-hidden className="absolute inset-0 bg-[#061f1e]/30" />
      <span className="absolute left-1/2 top-1/2 flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-cm-dark shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110">
        <Play size={26} fill="currentColor" className="ml-1" />
      </span>
    </button>
  );
}
