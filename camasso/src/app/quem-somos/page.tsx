import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { AboutPage } from "@/components/pages/about/AboutPage";

export const metadata: Metadata = {
  alternates: { canonical: "/quem-somos/" },
  title: "Quem somos | Camasso",
  description: "Desde 2006, a Camasso resolve um problema que não admite erro: identificar com segurança pessoas, produtos e processos.",
};

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  );
}
