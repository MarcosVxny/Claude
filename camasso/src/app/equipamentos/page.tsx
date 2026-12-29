import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { CatalogHub } from "@/components/pages/CatalogHub";
import { FAMILIES } from "@/lib/catalog";

export const metadata: Metadata = {
  alternates: { canonical: "/equipamentos/" },
  title: `${FAMILIES.equipamentos.name} | Camasso`,
  description: FAMILIES.equipamentos.description,
};

export default function Page() {
  return (
    <PageShell>
      <CatalogHub family="equipamentos" />
    </PageShell>
  );
}
