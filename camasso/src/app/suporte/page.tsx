import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { SupportPage } from "@/components/pages/suporte/SupportPage";

export const metadata: Metadata = {
  alternates: { canonical: "/suporte/" },
  title: "Suporte técnico | Camasso",
  description: "Suporte técnico em todo o estado de São Paulo: a Camasso sai de Barueri e vai até a sua empresa, com manutenção preventiva e corretiva de impressoras, totens, PDVs e telas.",
};

export default function Page() {
  return (
    <PageShell>
      <SupportPage />
    </PageShell>
  );
}
