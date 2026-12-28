import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { OutsourcingCards } from "@/components/sections/Outsourcing";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { FAQ, wa } from "@/components/sections/data";

export const metadata: Metadata = {
  title: "Outsourcing | Camasso",
  description: "Impressoras, PDVs, totens e telas em comodato, com manutenção preventiva e corretiva, substituição de peças e suporte técnico em todo o Brasil.",
};

const INCLUDED = [
  { title: "Equipamento", text: "Fornecemos o equipamento sem custo de aquisição: você usa e a Camasso cuida do resto." },
  { title: "Manutenção preventiva e corretiva", text: "Nossa equipe técnica mantém tudo funcionando, no seu local ou à distância." },
  { title: "Substituição de peças", text: "Trocamos peças e equipamentos para a sua operação nunca parar." },
  { title: "Suporte em todo o Brasil", text: "Atendimento e logística nacionais, com a estrutura própria da Camasso." },
];

export default function Page() {
  const faq = FAQ.find((f) => f.q.startsWith("Como funciona a locação"));
  return (
    <PageShell>
      <PageHero
        title="Outsourcing: você usa, a Camasso cuida do resto."
        description="Impressoras, PDVs, totens e telas em comodato, com manutenção e suporte técnico em todo o Brasil."
        crumbs={[{ label: "Home", href: "/" }, { label: "Soluções" }, { label: "Outsourcing" }]}
      >
        <a href={wa("Olá! Quero contratar outsourcing de equipamentos com a Camasso.")} className="cm-btn !bg-cm-green !text-cm-footer">
          Quero contratar outsourcing
        </a>
      </PageHero>
      <section className="cm-section !min-h-0 !justify-start py-[clamp(48px,6vw,96px)]">
        <SectionTitle center lead="Tudo em um" rest="só contrato." description={faq?.a} />
        <ul className="cm-container grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" data-reveal>
          {INCLUDED.map((i) => (
            <li key={i.title} className="rounded-[22px] bg-white p-6 shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
              <h3 className="text-[20px] font-semibold leading-[25px] tracking-[-0.01em] text-cm-dark">{i.title}</h3>
              <p className="mt-3 text-[15px] leading-[23px] text-cm-text">{i.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className="cm-zone-light">
        <OutsourcingCards />
        <HowItWorks />
      </div>
      <CtaBand title="Quer um contrato de outsourcing sob medida?" text="Conte o volume e o tipo de operação e a gente monta a proposta." href={wa("Olá! Quero uma proposta de outsourcing da Camasso.")} />
    </PageShell>
  );
}
