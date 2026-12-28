import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { SegmentsHub } from "@/components/pages/SegmentPage";

export const metadata: Metadata = {
  title: "Para sua empresa | Camasso",
  description: "Soluções de identificação, etiquetas, impressão térmica e autoatendimento para cada segmento: saúde, farmácia, laboratório, logística, indústria, varejo e mais.",
};

export default function Page() {
  return (
    <PageShell>
      <SegmentsHub />
    </PageShell>
  );
}
