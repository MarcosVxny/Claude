import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { CtaBand } from "@/components/pages/CtaBand";
import { DriversPage } from "@/components/pages/suporte/DriversPage";

export const metadata: Metadata = {
  alternates: { canonical: "/suporte/drivers/" },
  title: "Drivers e utilitários | Suporte Camasso",
  description: "Drivers, firmware e utilitários das impressoras Camasso (GS-2208D, GA-2408T, GI-2408T e cupom 58 mm dos totens), com filtro por impressora.",
};

export default function Page() {
  return (
    <PageShell>
      <DriversPage />
      <CtaBand title="Precisa de ajuda com a instalação?" text="Diga qual é a impressora e o que está acontecendo. A nossa equipe técnica retorna o contato." origem="suporte-drivers" />
    </PageShell>
  );
}
