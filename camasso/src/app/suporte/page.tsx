import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/pages/PageShell";
import { SupportPage } from "@/components/pages/suporte/SupportPage";

export const metadata: Metadata = pageMeta("/suporte/");

export default function Page() {
  return (
    <PageShell>
      <SupportPage />
    </PageShell>
  );
}
