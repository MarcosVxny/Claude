import { SectionTitle } from "./SectionTitle";
import { StepsTimeline } from "@/components/pages/outsourcing/StepsTimeline";

/** Como funciona (home): o mesmo passo a passo interativo da página de Outsourcing. */
export function HowItWorks() {
  return (
    <section id="como-funciona" className="cm-section scroll-mt-24">
      <SectionTitle
        center
        lead="Do primeiro contato à"
        rest="operação assistida."
        description="Cinco etapas para você ter tudo funcionando, e a Camasso cuidando do resto."
      />
      <StepsTimeline />
    </section>
  );
}
