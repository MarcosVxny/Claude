import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/pages/PageShell";
import { AboutPage } from "@/components/pages/about/AboutPage";

export const metadata: Metadata = pageMeta("/quem-somos/");

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  );
}
