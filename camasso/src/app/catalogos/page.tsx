import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { CtaBand } from "@/components/pages/CtaBand";
import { CatalogsPage } from "@/components/pages/CatalogsPage";

export const metadata: Metadata = {
  alternates: { canonical: "/catalogos/" },
  title: "Catálogos | Camasso",
  description: "Catálogos em PDF de pulseiras, etiquetas, ribbons, unitarização, esterilização, impressoras térmicas, totens, PDVs e telas interativas.",
};

export default function Page() {
  return (
    <PageShell>
      <CatalogsPage />
      <CtaBand origem="catalogos" />
    </PageShell>
  );
}
