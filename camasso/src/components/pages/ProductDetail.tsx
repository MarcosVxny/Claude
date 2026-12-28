import { Check } from "lucide-react";
import { PageHero } from "./PageHero";
import { ProductCard } from "./ProductCard";
import { CtaBand } from "./CtaBand";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { wa } from "@/components/sections/data";
import { FAMILIES, productsOf, type Category, type Family, type Product } from "@/lib/catalog";

/** Página do produto: imagem, descrição, destaques, ficha, produtos similares (como no Simpress). */
export function ProductDetail({ family, category, product }: { family: Family; category: Category; product: Product }) {
  const similar = productsOf(category.slug).filter((p) => p.slug !== product.slug).slice(0, 3);
  const isEquip = family === "equipamentos";
  return (
    <>
      <PageHero
        title={product.name}
        description={product.short}
        crumbs={[{ label: "Home", href: "/" }, { label: FAMILIES[family].name, href: `/${family}/` }, { label: category.name, href: `/${family}/${category.slug}/` }, { label: product.name }]}
      />
      <section className="cm-section !min-h-0 !justify-start py-[clamp(40px,5vw,80px)]">
        <div className="cm-container grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <div data-reveal className="overflow-hidden rounded-[28px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
            <img src={product.image} alt={product.name} className="aspect-[4/3] size-full object-cover" />
          </div>
          <div data-reveal>
            <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark sm:text-[36px]">Descrição do produto</h2>
            <p className="mt-4 text-pretty text-[17px] leading-[27px] text-cm-text lg:text-[18px] lg:leading-[29px]">{product.description}</p>
            <ul className="mt-6 space-y-3">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[16px] leading-[24px] text-cm-dark">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-cm-green text-cm-footer">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={wa(`Olá! Quero contratar ${isEquip ? "outsourcing d" : ""}${isEquip ? "o equipamento" : "o produto"} ${product.name} da Camasso.`)} className="cm-btn cm-btn-primary">
                {isEquip ? "Quero contratar outsourcing" : "Quero este produto"}
              </a>
              <a href={wa(`Olá! Gostaria de receber o catálogo da Camasso (${product.name}).`)} className="cm-btn cm-btn-outline">
                Ver catálogo
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="cm-section !min-h-0 !justify-start pb-[clamp(40px,5vw,80px)]">
        <SectionTitle lead="Informações" rest="do produto." />
        <div className="cm-container">
          <dl data-reveal className="grid overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] sm:grid-cols-2">
            {product.specs.map(([k, v], i) => (
              <div key={k} className={`flex flex-col gap-1 border-black/5 px-6 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${i % 2 === 0 ? "sm:border-r" : ""} ${i < product.specs.length - (product.specs.length % 2 === 0 ? 2 : 1) ? "border-b" : ""}`}>
                <dt className="text-[14px] font-medium text-cm-text">{k}</dt>
                <dd className="text-[16px] font-semibold text-cm-dark sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {similar.length > 0 && (
        <section className="cm-section !min-h-0 !justify-start pb-[clamp(24px,3vw,48px)]">
          <SectionTitle lead="Produtos" rest="similares." />
          <ul className="cm-container grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" data-reveal>
            {similar.map((p) => (
              <li key={p.slug}>
                <ProductCard p={p} href={`/${family}/${category.slug}/${p.slug}/`} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <CtaBand />
    </>
  );
}
