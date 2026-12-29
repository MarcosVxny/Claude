import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/pages/PageShell";
import { PageHero } from "@/components/pages/PageHero";
import { CategoryListing } from "@/components/pages/CategoryListing";
import { videosOf } from "@/lib/productVideos";
import { CtaBand } from "@/components/pages/CtaBand";
import { CategoryInfoBottom, CategoryInfoTop, ModelsHeading } from "@/components/pages/category/CategoryInfo";
import { FAMILIES, categoriesOf, categoryBy, productsOf } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () => categoriesOf("insumos").map((c) => ({ categoria: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const c = categoryBy("insumos", (await params).categoria);
  return c ? { title: `${c.name} | Camasso`, description: c.intro, alternates: { canonical: `/insumos/${c.slug}/` } } : {};
}

export default async function Page({ params }: { params: Promise<{ categoria: string }> }) {
  const c = categoryBy("insumos", (await params).categoria);
  if (!c) notFound();
  return (
    <PageShell>
      <PageHero image={c.photo ?? c.image} title={c.name} description={c.intro} crumbs={[{ label: "Home", href: "/" }, { label: FAMILIES.insumos.name, href: "/insumos/" }, { label: c.name }]} />
      <ModelsHeading category={c} />
      <CategoryListing
        family="insumos"
        category={c}
        products={productsOf(c.slug).map((p) => ({ ...p, hasVideo: videosOf(p.slug).length > 0 }))}
        siblings={categoriesOf("insumos").map((s) => ({ slug: s.slug, name: s.name }))}
      />
      <CategoryInfoTop category={c} />
      <CategoryInfoBottom category={c} />
      <CtaBand origem={`categoria-${c.slug}`} tipo="insumos" />
    </PageShell>
  );
}
