import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/pages/PageShell";
import { CatalogHub } from "@/components/pages/CatalogHub";

export const metadata: Metadata = pageMeta("/equipamentos/");

export default function Page() {
  return (
    <PageShell>
      <CatalogHub family="equipamentos" />
    </PageShell>
  );
}
