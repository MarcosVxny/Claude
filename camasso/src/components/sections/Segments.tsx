import { ArrowRight } from "lucide-react";
import { AppleCarousel, CARD_W } from "./AppleCarousel";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { SEGMENTS } from "./data";

export function Segments() {
  return (
    <AppleCarousel id="segmentos" bg="bg-white" lead="Segmentos." rest="Que atendemos.">
      {SEGMENTS.map((s) => (
        <li key={s.title} className={CARD_W}>
          <a
            href={s.href}
            className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-[#c9cfcd] shadow-[0_2px_14px_rgba(6,31,30,0.08)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.22)]"
          >
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none">
              <ImagePlaceholder src={s.image} alt="" label={`Imagem: ${s.title}`} />
            </div>
            <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#061f1e]/90 via-[#061f1e]/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 pr-16 text-white sm:p-7 sm:pr-16">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/70">Segmento</p>
              <h3 className="mt-1 text-[24px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[26px]">{s.title}</h3>
              <p className="mt-2 line-clamp-3 text-[14px] leading-[20px] text-white/80">{s.text}</p>
            </div>
            <span className="absolute bottom-5 right-5 flex size-9 items-center justify-center rounded-full bg-white/90 text-cm-dark backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <ArrowRight size={16} />
              <span className="sr-only">Saiba mais sobre {s.title}</span>
            </span>
          </a>
        </li>
      ))}
    </AppleCarousel>
  );
}
