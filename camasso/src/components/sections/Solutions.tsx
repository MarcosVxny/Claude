import { ArrowRight } from "lucide-react";
import { AppleCarousel, CARD_W } from "./AppleCarousel";
import { SOLUTIONS } from "./data";

export function Solutions() {
  return (
    <AppleCarousel id="solucoes" bg="bg-cm-muted" lead="Soluções." rest="Escolha por onde começar.">
      {SOLUTIONS.map((s) => (
        <li key={s.name} className={CARD_W} data-reveal="card" style={{ ["--d" as string]: `${SOLUTIONS.indexOf(s) * 70}ms` }}>
          <a
            href={s.href}
            className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.16)]"
          >
            <img
              src={s.image}
              alt={s.name}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08] motion-reduce:transition-none"
            />
            <div className="relative p-6 text-cm-dark sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-cm-dark/70">{s.label}</p>
              <h3 className="mt-1 text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[28px]">{s.name}</h3>
              <p className="mt-2 text-[15px] leading-[21px] text-cm-dark/80">{s.text}</p>
            </div>
            <span className="absolute bottom-5 right-5 flex size-9 items-center justify-center rounded-full bg-cm-dark/85 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <ArrowRight size={16} />
              <span className="sr-only">Saiba mais sobre {s.name}</span>
            </span>
          </a>
        </li>
      ))}
    </AppleCarousel>
  );
}
