import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { PageHero } from "@/components/pages/PageHero";
import { CtaBand } from "@/components/pages/CtaBand";
import { About, AboutValues } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";

export const metadata: Metadata = {
  title: "Quem somos | Camasso",
  description: "Desde 2006, a Camasso resolve um problema que não admite erro: identificar com segurança pessoas, produtos e processos.",
};

export default function Page() {
  return (
    <PageShell>
      <PageHero
        title="Quem somos. Uma história que identifica."
        description="A Camasso nasceu em 2006 para resolver um problema que não admite erro: identificar com segurança pessoas, produtos e processos."
        crumbs={[{ label: "Home", href: "/" }, { label: "Institucional" }, { label: "Quem somos" }]}
      />
      <div className="cm-band">
        <About />
        <div className="cm-grid-region">
          <Timeline />
        </div>
        <AboutValues />
      </div>
      <CtaBand />
    </PageShell>
  );
}
