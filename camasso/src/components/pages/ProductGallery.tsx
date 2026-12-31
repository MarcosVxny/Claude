"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { ProductVideo } from "@/lib/productVideos";

const MS = 4000;
type Item = { kind: "img"; src: string; alt: string; cover: boolean; tag?: string } | { kind: "video"; v: ProductVideo };

/**
 * Galeria: imagem principal e miniaturas; avança sozinha em loop (cronômetro na miniatura ativa) e aceita clique.
 * Vídeos do produto entram como mais um card (miniatura com ▶). Vídeo ativo não avança sozinho.
 * Vídeo 9:16 fica centralizado, sem cortar. A variação escolhida (evento "cm-variant") abre o vídeo com o mesmo rótulo.
 */
export function ProductGallery({ images, alt, alts = [], cover = [], videos = [], imageVariant = [], defaultVariant }: { images: string[]; alt: string; alts?: string[]; cover?: boolean[]; videos?: ProductVideo[]; imageVariant?: (string | undefined)[]; defaultVariant?: string }) {
  // versão escolhida (ex.: com/sem cutter): fotos e vídeos de outra versão somem da galeria
  const [variant, setVariant] = useState(defaultVariant);
  const ok = (tag?: string) => !variant || !tag || tag === variant;
  const imgs: Item[] = images.map((src, k) => ({ kind: "img" as const, src, alt: alts[k] ?? alt, cover: !!cover[k], tag: imageVariant[k] })).filter((it) => ok(it.tag));
  const vs: Item[] = videos.filter((v) => ok(v.label)).map((v) => ({ kind: "video" as const, v }));
  // vídeos logo depois da foto principal, para a miniatura ficar sempre na primeira linha
  const items: Item[] = [...imgs.slice(0, 1), ...vs, ...imgs.slice(1)];
  const [i, setI] = useState(0);
  const [tick, setTick] = useState(0);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const isVideo = items[i]?.kind === "video";
  useEffect(() => {
    if (hover || reduced || isVideo) return;
    const t = setTimeout(() => setI((v) => (v + 1) % items.length), MS);
    return () => clearTimeout(t);
  }, [i, tick, hover, reduced, isVideo, items.length]);
  // toca só o vídeo ativo
  useEffect(() => {
    vids.current.forEach((el, k) => {
      if (!el) return;
      if (k === i) el.play().catch(() => {});
      else el.pause();
    });
  }, [i, variant]);
  useEffect(() => {
    const on = (e: Event) => {
      const label = (e as CustomEvent<string>).detail;
      setVariant(label);
      // na lista nova (já filtrada pela versão), abre o vídeo da versão; sem vídeo, volta para a 1ª foto
      const nImgs = images.filter((_, k) => !imageVariant[k] || imageVariant[k] === label).length;
      const nVid = videos.filter((v) => !v.label || v.label === label);
      const kv = nVid.findIndex((v) => v.label === label);
      setI(kv >= 0 ? Math.min(1, nImgs) + kv : 0);
      setTick((v) => v + 1);
    };
    window.addEventListener("cm-variant", on);
    return () => window.removeEventListener("cm-variant", on);
  });
  const go = (k: number) => {
    setI(k);
    setTick((v) => v + 1);
  };
  return (
    <div className="lg:sticky lg:top-[96px]" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="relative aspect-[5/4] overflow-hidden rounded-[18px] bg-white">
        {items.map((it, k) =>
          it.kind === "img" ? (
            <img key={it.src} src={it.src} alt={it.alt} aria-hidden={k !== i} className={`absolute inset-0 size-full ${it.cover ? "object-cover" : "object-contain"} transition-opacity duration-700 ${k === i ? "z-[1] opacity-100" : "pointer-events-none opacity-0"}`} />
          ) : (
            <video
              key={it.v.src}
              ref={(el) => {
                vids.current[k] = el;
              }}
              src={it.v.src}
              poster={it.v.poster}
              muted
              loop
              playsInline
              preload="metadata"
              controls={k === i}
              aria-label={`Vídeo: ${alt}${it.v.label ? ` (${it.v.label})` : ""}`}
              className={`absolute inset-0 size-full bg-white object-contain transition-opacity duration-700 ${k === i ? "z-[2] opacity-100" : "pointer-events-none opacity-0"}`}
            />
          ),
        )}
        {isVideo && items[i].kind === "video" && items[i].v.label && (
          <span className="pointer-events-none absolute left-3 top-3 z-[3] rounded-full bg-cm-dark/80 px-3 py-1 text-[12.5px] font-medium text-white">{items[i].v.label}</span>
        )}
      </div>
      <ul className={`mt-3 grid ${items.length > 4 ? "grid-cols-5 gap-2.5" : "grid-cols-4 gap-3"} ${items.length < 2 ? "hidden" : ""}`}>
        {items.map((it, k) => (
          <li key={it.kind === "img" ? it.src : it.v.src}>
            <button type="button" onClick={() => go(k)} aria-label={it.kind === "video" ? `Ver vídeo${it.v.label ? ` ${it.v.label}` : ""}` : `Ver imagem ${k + 1}`} aria-current={k === i} className={`relative block w-full overflow-hidden rounded-[12px] border-2 bg-white transition-colors ${k === i ? "border-cm-dark" : "border-transparent hover:border-black/15"}`}>
              {it.kind === "img" ? (
                <img src={it.src} alt="" loading="lazy" className={`aspect-[4/3] size-full ${it.cover ? "object-cover" : "object-contain"}`} />
              ) : (
                <span className="relative block aspect-[4/3] bg-cm-dark">
                  {it.v.poster ? <img src={it.v.poster} alt="" loading="lazy" className="size-full object-cover opacity-80" /> : <video src={`${it.v.src}#t=0.5`} muted playsInline preload="metadata" className="size-full object-cover opacity-80" />}
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-white">
                    <span className="flex size-8 items-center justify-center rounded-full bg-cm-green text-cm-footer"><Play size={14} fill="currentColor" /></span>
                    <span className="text-[11px] font-semibold">{it.v.label ?? "Vídeo"}</span>
                  </span>
                </span>
              )}
              {k === i && !hover && !reduced && it.kind === "img" && (
                <span key={`${i}-${tick}`} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-cm-green" style={{ animation: `cm-gal ${MS}ms linear forwards` }} />
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
