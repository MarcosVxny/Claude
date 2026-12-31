import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/pages/PageShell";
import { CtaBand } from "@/components/pages/CtaBand";
import { DriversPage } from "@/components/pages/suporte/DriversPage";

export const metadata: Metadata = pageMeta("/suporte/drivers/");

export default function Page() {
  return (
    <PageShell>
      <DriversPage />
      <CtaBand title="Precisa de ajuda com a instalação?" text="Diga qual é a impressora e o que está acontecendo. A nossa equipe técnica retorna o contato." origem="suporte-drivers" />
    </PageShell>
  );
}
