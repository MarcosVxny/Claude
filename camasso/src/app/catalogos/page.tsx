import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/pages/PageShell";
import { CtaBand } from "@/components/pages/CtaBand";
import { CatalogsPage } from "@/components/pages/CatalogsPage";

export const metadata: Metadata = pageMeta("/catalogos/");

export default function Page() {
  return (
    <PageShell>
      <CatalogsPage />
      <CtaBand origem="catalogos" />
    </PageShell>
  );
}
