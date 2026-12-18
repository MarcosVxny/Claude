import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { SectionTitle } from "./SectionTitle";
import { wa } from "./data";

const POINTS = ["Sem custo de aquisição dos equipamentos", "Manutenção e suporte técnico nacional", "Reposição automática de ribbon"];

export function Outsourcing() {
  return (
    <section id="outsourcing" className="cm-section bg-cm-muted">
      <SectionTitle lead="Outsourcing." rest="Você usa, a Camasso cuida do resto." />
      <div className="cm-container">
        <div className="grid overflow-hidden rounded-[22px] bg-[radial-gradient(120%_90%_at_100%_0%,#0f6b45_0%,#0a2a2a_50%,#061f1e_100%)] text-white lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="max-w-[560px] text-[18px] leading-[27px] text-white/85 sm:text-[20px] sm:leading-[30px]">

              Impressoras, PDVs, totens e telas em comodato, com manutenção, suporte técnico em todo o Brasil e reposição de insumos.
            </p>
            <ul className="mt-6 space-y-2 text-[16px] text-white/90">
              {POINTS.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-cm-green" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={wa("Olá! Quero saber mais sobre o outsourcing da Camasso.")} className="cm-btn !bg-cm-green !text-cm-footer">
                Falar com um especialista
              </a>
              <a href="/servicos-camasso/" className="cm-btn cm-btn-ghost !gap-3">
                Ver serviços <ArrowRight size={15} />
              </a>
            </div>
          </div>
          <div className="min-h-[260px] lg:min-h-[420px]">
            <ImagePlaceholder alt="" label="Imagem: outsourcing" />
          </div>
        </div>
      </div>
    </section>
  );
}
