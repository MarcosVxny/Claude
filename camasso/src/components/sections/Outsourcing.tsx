import { ArrowRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

export function Outsourcing() {
  return (
    <section id="outsourcing" className="cm-section bg-cm-muted">
      <SectionTitle
        center
        big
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
