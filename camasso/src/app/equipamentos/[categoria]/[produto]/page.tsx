import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/pages/PageShell";
import { ProductDetail } from "@/components/pages/ProductDetail";
import { PRODUCTS, categoryBy, productBy } from "@/lib/catalog";

export const dynamicParams = false;
export const generateStaticParams = () =>
  PRODUCTS.filter((p) => categoryBy("equipamentos", p.category)).map((p) => ({ categoria: p.category, produto: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ categoria: string; produto: string }> }): Promise<Metadata> {
  const { categoria, produto } = await params;
  const p = productBy(categoria, produto);
  return p ? { title: `${p.name} | Camasso`, description: p.short, alternates: { canonical: `/equipamentos/${categoria}/${p.slug}/` } } : {};
}

export default async function Page({ params }: { params: Promise<{ categoria: string; produto: string }> }) {
  const { categoria, produto } = await params;
  const c = categoryBy("equipamentos", categoria);
  const p = productBy(categoria, produto);
  if (!c || !p) notFound();
  return (
    <PageShell>
      <ProductDetail family="equipamentos" category={c} product={p} />
    </PageShell>
  );
}
