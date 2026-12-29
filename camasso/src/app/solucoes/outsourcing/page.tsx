import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { OutsourcingPage } from "@/components/pages/OutsourcingPage";

export const metadata: Metadata = {
  alternates: { canonical: "/solucoes/outsourcing/" },
  title: "Outsourcing de equipamentos | Camasso",
  description:
    "Equipamento, insumo e suporte num contrato só: impressoras térmicas, totens, PDVs, telas interativas e notebooks em outsourcing, com manutenção preventiva e corretiva, reposição de insumos, plataforma NDD e atendimento em todo o Brasil.",
};

export default function Page() {
  return (
    <PageShell>
      <OutsourcingPage />
    </PageShell>
  );
}
