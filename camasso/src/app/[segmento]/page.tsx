import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/pages/PageShell";
import { SegmentPage } from "@/components/pages/SegmentPage";
import { SEGMENT_LIST, segmentBy } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => SEGMENT_LIST.map((s) => ({ segmento: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ segmento: string }> }): Promise<Metadata> {
  const s = segmentBy((await params).segmento);
  return s ? { title: `${s.title} | Camasso`, description: s.text, alternates: { canonical: `/${s.slug}/` } } : {};
}

export default async function Page({ params }: { params: Promise<{ segmento: string }> }) {
  const s = segmentBy((await params).segmento);
  if (!s) notFound();
  return (
    <PageShell>
      <SegmentPage seg={s} />
    </PageShell>
  );
}
