import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { PageShell } from "@/components/pages/PageShell";
import { SegmentPage } from "@/components/pages/SegmentPage";
import { SEGMENT_LIST, segmentBy } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => SEGMENT_LIST.map((s) => ({ segmento: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ segmento: string }> }): Promise<Metadata> {
  const s = segmentBy((await params).segmento);
  return s ? pageMeta(`/${s.slug}/`, s.image) : {};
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
