import { ArrowUpRight, Play } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { altOf } from "@/lib/imageAlt";

export function ProductCard({ p, href }: { p: Product; href: string }) {
  return (
    <a href={href} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.14)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-white p-2">
        {p.hasVideo && (
          <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-cm-dark/85 px-2.5 py-1 text-[12px] font-medium text-white">
            <Play size={11} fill="currentColor" /> Vídeo
          </span>
        )}
        <img src={p.image} alt={altOf(p.image, p.name)} loading="lazy" className="size-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[17px] font-semibold leading-[22px] tracking-[-0.01em] text-cm-dark">{p.name}</h3>
        <p className="mt-2 line-clamp-3 text-[14px] leading-[21px] text-cm-text">{p.short}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[14px] font-semibold text-cm-green-dark">
          Saiba mais
          <span className="flex size-8 items-center justify-center rounded-full bg-cm-green-dark text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight size={15} />
          </span>
        </span>
      </div>
    </a>
  );
}
