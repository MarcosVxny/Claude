import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { CERTS } from "@/components/sections/data";

export const metadata: Metadata = {
  title: "Certificações | Camasso",
  description: "Operação certificada ISO 9001, ISO 14001 e ISO 45001.",
};

export default function Page() {
  return (
    <PageShell>
      <PageHero
        title="Operação certificada."
        description="Qualidade, meio ambiente e segurança do trabalho com certificação ISO."
        crumbs={[{ label: "Home", href: "/" }, { label: "Institucional" }, { label: "Certificações" }]}
      />
      <section className="cm-section !min-h-0 !justify-start py-[clamp(48px,6vw,96px)]">
        <ul className="cm-container grid gap-4 sm:grid-cols-3 lg:gap-5" data-reveal>
          {CERTS.map((c) => (
            <li key={c.code} className="flex flex-col items-center rounded-[22px] bg-white p-8 text-center shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
              <img src={c.img} alt={c.code} loading="lazy" className="h-[110px] w-auto object-contain" />
              <h2 className="mt-5 text-[22px] font-semibold text-cm-dark">{c.code}</h2>
              <p className="mt-1 text-[15px] text-cm-text">{c.label}</p>
              <a href={c.pdf} target="_blank" rel="noopener noreferrer" className="cm-btn cm-btn-primary mt-6 !min-h-[44px] !px-5 !py-3 !text-[14.5px]">
                Ver certificado (PDF)
              </a>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </PageShell>
  );
}
