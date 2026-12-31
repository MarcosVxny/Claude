import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { guidesFor } from "@/lib/blog";
import { Guides } from "@/components/pages/blog/Guides";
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
  return c ? pageMeta(`/insumos/${c.slug}/`, c.photo ?? c.image) : {};
}

export default async function Page({ params }: { params: Promise<{ categoria: string }> }) {
  const c = categoryBy("insumos", (await params).categoria);
  if (!c) notFound();
  return (
    <PageShell>
      <PageHero image={c.photo ?? c.image} title={c.h1 ?? c.name} description={c.intro} crumbs={[{ label: "Home", href: "/" }, { label: FAMILIES.insumos.name, href: "/insumos/" }, { label: c.name }]} />
      <ModelsHeading category={c} />
      <CategoryListing
        family="insumos"
        category={c}
        products={productsOf(c.slug).map((p) => ({ ...p, hasVideo: videosOf(p.slug).length > 0 }))}
        siblings={categoriesOf("insumos").map((s) => ({ slug: s.slug, name: s.name }))}
      />
      <CategoryInfoTop category={c} />
      <CategoryInfoBottom category={c} />
      <Guides all posts={guidesFor(`/insumos/${c.slug}/`)} title="Guias para escolher e usar." className="pb-[clamp(56px,7vw,110px)]" />
      <CtaBand origem={`categoria-${c.slug}`} tipo="insumos" />
    </PageShell>
  );
}
