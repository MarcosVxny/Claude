import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { SectionTitle } from "./SectionTitle";
import { wa } from "./data";

const POINTS = ["Sem custo de aquisição dos equipamentos", "Manutenção e suporte técnico nacional", "Reposição automática de ribbon"];

export function Outsourcing() {
  return (
    <section id="outsourcing" className="cm-section bg-cm-muted">
      <SectionTitle
        center
        lead="Outsourcing."
        rest="Você usa, a Camasso cuida do resto."
        description="Impressoras, PDVs, totens e telas em comodato, com manutenção, suporte técnico em todo o Brasil e reposição de insumos."
      />
      <div className="cm-container">
        <div className="relative isolate overflow-hidden rounded-[22px] text-white">
          <div className="absolute inset-0 -z-20">
            <ImagePlaceholder alt="" label="Imagem: outsourcing" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061f1e]/90 via-[#061f1e]/60 to-transparent" />
          <div className="flex min-h-[320px] flex-col justify-end p-7 sm:p-10 lg:min-h-[440px] lg:p-14">
            <ul className="space-y-2 text-[16px] text-white/90 sm:text-[17px]">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-cm-green" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={wa("Olá! Quero saber mais sobre o outsourcing da Camasso.")} className="cm-btn !bg-cm-green !text-cm-footer">
                Falar com um especialista
              </a>
              <a href="/servicos-camasso/" className="cm-btn cm-btn-ghost !gap-3">
                Ver serviços <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
