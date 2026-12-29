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
export const generateStaticParams = () => categoriesOf("equipamentos").map((c) => ({ categoria: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ categoria: string }> }): Promise<Metadata> {
  const c = categoryBy("equipamentos", (await params).categoria);
  return c ? { title: `${c.name} | Camasso`, description: c.intro, alternates: { canonical: `/equipamentos/${c.slug}/` } } : {};
}

export default async function Page({ params }: { params: Promise<{ categoria: string }> }) {
  const c = categoryBy("equipamentos", (await params).categoria);
  if (!c) notFound();
  return (
    <PageShell>
      <PageHero image={c.photo ?? c.image} title={c.name} description={c.intro} crumbs={[{ label: "Home", href: "/" }, { label: FAMILIES.equipamentos.name, href: "/equipamentos/" }, { label: c.name }]} />
      <ModelsHeading category={c} />
      <CategoryListing
        family="equipamentos"
        category={c}
        products={productsOf(c.slug).map((p) => ({ ...p, hasVideo: videosOf(p.slug).length > 0 }))}
        siblings={categoriesOf("equipamentos").map((s) => ({ slug: s.slug, name: s.name }))}
      />
      <CategoryInfoTop category={c} />
      <CategoryInfoBottom category={c} />
      <CtaBand origem={`categoria-${c.slug}`} tipo="outsourcing" />
    </PageShell>
  );
}
