import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const ITEMS = [
  { name: "Impressoras", text: "Etiqueta, pulseira e cupom em comodato, com manutenção inclusa.", image: "/img/solucoes/impressoras.jpg", href: "/impressoras/", tone: "#e6fbef" },
  { name: "Totens de autoatendimento", short: "Totens Auto", text: "Triagem e check-in sem fila, com suporte técnico em todo o Brasil.", image: "/img/solucoes/totens.jpg", href: "/totens/", tone: "#c9f5dc" },
  { name: "PDVs", text: "Terminais touch com impressora, instalados e mantidos pela Camasso.", image: "/img/solucoes/pdvs.jpg", href: "/pdvs/", tone: "#a6edc6" },
  { name: "Notebooks", text: "Para a operação da sua empresa, em compra ou locação.", image: "/img/solucoes/notebooks.jpg", href: "/notebooks/", tone: "#7be4a9" },
  { name: "Telas interativas", short: "Telas Interativas", text: "4K touch de 43 a 86 polegadas, prontas para uso.", image: "/img/solucoes/telas-interativas.jpg", href: "/telas-interativas/", tone: "#4fd88c" },
];

export function Outsourcing() {
  return (
    <section id="outsourcing" className="cm-section !min-h-0 !justify-start !pb-0">
      <SectionTitle
        center
        lead="Outsourcing"
        description="Você usa, a Camasso cuida do resto. Impressoras, PDVs, totens e telas em comodato, com manutenção e suporte técnico em todo o Brasil."
      />
      <div className="cm-container">
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#c9cfcd] sm:aspect-[21/9] lg:aspect-[3.6/1]">
          <img src="/img/outsourcing/outsourcing.webp" alt="Totem, PDV, impressora térmica e tela interativa" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[#061f1e]/85 via-[#061f1e]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 text-white sm:flex-row sm:items-center sm:gap-5 sm:p-8">
            <a
              href="#contato"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[15px] font-medium text-cm-dark transition-transform hover:scale-[1.03]"
            >
              Saiba mais <ArrowRight size={15} />
            </a>
            <div className="max-w-[820px]">
              <strong className="block text-[17px] font-semibold leading-[22px] sm:text-[19px]">Equipamento, manutenção e suporte em um só contrato</strong>
              <p className="mt-0.5 line-clamp-2 text-[14px] leading-[20px] text-white/85 sm:text-[15px]">
                Instalamos, mantemos e substituímos o equipamento para você focar na operação, sem investir na compra.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cards dos itens em outsourcing: é aqui que começa a faixa em degradê da home. */
export function OutsourcingCards() {
  return (
    <section id="outsourcing-itens" className="pb-[34px] pt-4 lg:pb-[46px] lg:pt-5">
      <div className="cm-container">
        {/* Itens em outsourcing: no desktop o card sob o mouse se expande */}
        <ul data-reveal className="flex flex-col gap-3 lg:h-[380px] lg:flex-row">
          {ITEMS.map((it) => (
            <li
              key={it.name}
              style={{ background: it.tone }}
              className="group relative h-[190px] overflow-hidden rounded-[22px] transition-[flex-grow] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:h-auto lg:flex-1 lg:hover:flex-[5] lg:focus-within:flex-[5]"
            >
              <a href={it.href} className="absolute inset-0 block outline-none">
                <img src={it.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100" />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[#061f1e]/80 to-transparent opacity-100 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100" />
                {/* Fechado: nome na vertical */}
                <span className="absolute inset-0 hidden items-center justify-center transition-opacity duration-300 lg:flex lg:group-hover:opacity-0 lg:group-focus-within:opacity-0">
                  <span className="rotate-180 text-[17px] font-semibold tracking-[-0.01em] text-cm-dark [writing-mode:vertical-rl]">{it.short ?? it.name}</span>
                </span>
                {/* Aberto: título, texto e seta */}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white opacity-100 transition-opacity duration-500 lg:p-7 lg:opacity-0 lg:delay-100 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
                  <span className="min-w-0">
                    <strong className="block text-[20px] font-semibold leading-[24px] lg:text-[24px] lg:leading-[28px]">{it.name}</strong>
                    <span className="mt-1 block text-[14px] leading-[20px] text-white/85 lg:max-w-[420px] lg:text-[15px]">{it.text}</span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-cm-dark">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
