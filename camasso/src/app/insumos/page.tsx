import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { CatalogHub } from "@/components/pages/CatalogHub";
import { FAMILIES } from "@/lib/catalog";

export const metadata: Metadata = {
  alternates: { canonical: "/insumos/" },
  title: `${FAMILIES.insumos.name} | Camasso`,
  description: FAMILIES.insumos.description,
};

export default function Page() {
  return (
    <PageShell>
      <CatalogHub family="insumos" />
    </PageShell>
  );
}
