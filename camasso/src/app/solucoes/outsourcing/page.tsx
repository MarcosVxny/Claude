import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/pages/PageShell";
import { OutsourcingPage } from "@/components/pages/OutsourcingPage";

export const metadata: Metadata = pageMeta("/solucoes/outsourcing/");

export default function Page() {
  return (
    <PageShell>
      <OutsourcingPage />
    </PageShell>
  );
}
