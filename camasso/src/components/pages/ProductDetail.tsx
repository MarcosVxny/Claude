import { Check, Leaf } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { wa } from "@/components/sections/data";
import { FAMILIES, productsOf, type Category, type Family, type Product } from "@/lib/catalog";

/** Página do produto no formato marketplace (como Simpress): sem banner, título e descrição direto, ficha, sustentabilidade e similares. */
export function ProductDetail({ family, category, product }: { family: Family; category: Category; product: Product }) {
  const similar = productsOf(category.slug).filter((p) => p.slug !== product.slug).slice(0, 4);
  const isEquip = family === "equipamentos";
  const crumbs = [{ label: "Home", href: "/" }, { label: FAMILIES[family].name, href: `/${family}/` }, { label: category.name, href: `/${family}/${category.slug}/` }, { label: product.name }];
  return (
    <>
      <section className="pt-[104px] lg:pt-[120px]">
        <div className="cm-container">
          <nav aria-label="Você está em" className="text-[14px] text-cm-text">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? <a href={c.href} className="hover:text-cm-green-dark">{c.label}</a> : <span className="text-cm-dark" aria-current="page">{c.label}</span>}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
              <img src={product.image} alt={product.name} className="aspect-[4/3] size-full object-cover" />
            </div>
            <div>
              <h1 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] text-cm-dark sm:text-[44px]">{product.name}</h1>
              <h2 className="mt-6 text-[20px] font-semibold text-cm-dark">Descrição do produto</h2>
              <p className="mt-2 text-pretty text-[16px] leading-[26px] text-cm-text lg:text-[17px]">{product.description}</p>
              <ul className="mt-5 space-y-2.5">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[15.5px] leading-[23px] text-cm-dark">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cm-green text-cm-footer">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={wa(`Olá! Quero contratar ${isEquip ? "outsourcing d" : ""}${isEquip ? "o equipamento" : "o produto"} ${product.name} da Camasso.`)} className="cm-btn cm-btn-primary">
                  {isEquip ? "Quero contratar outsourcing" : "Quero este produto"}
                </a>
                <a href={wa(`Olá! Gostaria de receber o catálogo da Camasso (${product.name}).`)} className="cm-btn cm-btn-outline">
                  Ver catálogo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-[clamp(40px,5vw,72px)]">
        <SectionTitle lead="Informações" rest="do produto." />
        <div className="cm-container">
          <dl data-reveal className="grid overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] sm:grid-cols-2">
            {product.specs.map(([k, v], i) => (
              <div key={k} className={`flex flex-col gap-1 border-black/5 px-6 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 ${i % 2 === 0 ? "sm:border-r" : ""} ${i < product.specs.length - (product.specs.length % 2 === 0 ? 2 : 1) ? "border-b" : ""}`}>
                <dt className="text-[14px] font-medium text-cm-text">{k}</dt>
                <dd className="text-[15.5px] font-semibold text-cm-dark sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {/* Rascunho: texto de sustentabilidade a validar pela Camasso (a ISO 14001 é real, ver /certificacoes/). */}
      <section className="pb-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <div data-reveal className="grid items-center gap-6 rounded-[28px] bg-[#012a27] p-8 text-white lg:grid-cols-[auto_1fr] lg:gap-10 lg:p-12">
            <span className="flex size-16 items-center justify-center rounded-full bg-cm-green text-cm-footer">
              <Leaf size={30} />
            </span>
            <div>
              <h2 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[34px]">Sustentabilidade</h2>
              <p className="mt-3 max-w-[820px] text-[16px] leading-[25px] text-white/85">
                {isEquip
                  ? "No outsourcing, o equipamento volta para a Camasso ao fim do contrato e é reaproveitado ou destinado corretamente, reduzindo descarte. Nossa operação é certificada ISO 14001."
                  : "Produzimos em Barueri (SP) com gestão ambiental certificada ISO 14001, com atenção ao consumo de material e à destinação correta dos resíduos."}
              </p>
              <a href="/certificacoes/" className="mt-5 inline-block text-[15px] font-semibold text-cm-green hover:underline">
                Ver certificações →
              </a>
            </div>
          </div>
        </div>
      </section>
      {similar.length > 0 && (
        <section className="pb-[clamp(48px,6vw,96px)]">
          <SectionTitle lead="Produtos" rest="similares." />
          <ul className="cm-container grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {similar.map((p) => (
              <li key={p.slug}>
                <ProductCard p={p} href={`/${family}/${category.slug}/${p.slug}/`} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
