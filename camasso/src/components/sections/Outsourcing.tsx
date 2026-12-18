import { ImagePlaceholder } from "./ImagePlaceholder";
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
        <div data-reveal className="aspect-[16/9] overflow-hidden rounded-[22px] sm:aspect-[21/9] lg:aspect-[3.6/1]">
          <ImagePlaceholder alt="" label="Imagem: outsourcing" />
        </div>
      </div>
    </section>
  );
}
