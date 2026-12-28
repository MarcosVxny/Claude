import { FileText, Leaf } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { ProductGallery } from "./ProductGallery";
import { SpecTable } from "./SpecTable";
import { wa } from "@/components/sections/data";
import { PRODUCTS, productsOf, type Category, type Family, type Product } from "@/lib/catalog";

const H2 = "text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark sm:text-[34px]";

/** Página do produto no formato marketplace (Simpress): sem banner nem breadcrumb. Galeria à esquerda, descrição e CTAs à direita. */
export function ProductDetail({ family, category, product }: { family: Family; category: Category; product: Product }) {
  const similar = productsOf(category.slug).filter((p) => p.slug !== product.slug);
  const isEquip = family === "equipamentos";
  // Rascunho: até chegarem as fotos reais (4 por produto), completa a galeria com imagens da mesma categoria.
  const images = Array.from(new Set([product.image, ...PRODUCTS.filter((p) => p.category === category.slug).map((p) => p.image), category.image]));
  while (images.length < 4) images.push(product.image);
  const gallery = images.slice(0, 4);

  const camasso = isEquip
    ? [
        "Na Camasso você não precisa comprar o equipamento: ele é fornecido em comodato, dentro do nosso contrato de outsourcing, sem custo de aquisição e com custo previsível.",
        "Nossa equipe técnica faz a manutenção preventiva e corretiva, substitui peças e equipamentos quando necessário e atende em todo o Brasil, para a sua operação não parar.",
        "Além do equipamento, fornecemos os insumos compatíveis (etiquetas, pulseiras e ribbons de fabricação própria), com reposição programada e um único parceiro para toda a identificação.",
      ]
    : [
        "A Camasso fabrica este produto em Barueri (SP), com controle de qualidade em operação certificada ISO 9001, e entrega em todo o Brasil.",
        "Medidas, cores e impressão podem ser definidas sob demanda para a sua operação. Fale com a nossa equipe e receba uma proposta.",
        "Para imprimir, indicamos e fornecemos em comodato o equipamento ideal, com manutenção e suporte técnico, no mesmo contrato.",
      ];

  return (
    <>
      <section className="pt-[104px] lg:pt-[116px]">
        <div className="cm-container grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <ProductGallery images={gallery} alt={product.name} />
          <div>
            <h1 className="text-[32px] font-semibold leading-[1.05] tracking-[-0.025em] text-cm-dark sm:text-[42px]">{product.name}</h1>
            <h2 className="mt-7 text-[20px] font-semibold text-cm-dark">Descrição do produto</h2>
            <div className="mt-3 space-y-4 text-pretty text-[16px] leading-[26px] text-cm-text lg:text-[17px] lg:leading-[28px]">
              <p>{product.description}</p>
              {camasso.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[15px] leading-[22px] text-cm-dark">
                  <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-cm-green-dark" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={wa(`Olá! Quero contratar ${isEquip ? "outsourcing d" : ""}${isEquip ? "o equipamento" : "o produto"} ${product.name} da Camasso.`)} className="cm-btn cm-btn-primary">
                {isEquip ? "Quero contratar outsourcing" : "Quero este produto"}
              </a>
              <a href={wa(`Olá! Gostaria de receber o catálogo da Camasso (${product.name}).`)} className="cm-btn cm-btn-outline gap-2">
                <FileText size={18} /> Ver catálogo
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <h2 className={H2}>Informações do produto</h2>
          <div className="mt-6 max-w-[980px]">
            <SpecTable specs={product.specs} />
          </div>
        </div>
      </section>

      {/* Rascunho: texto de sustentabilidade a validar pela Camasso (energia renovável e diretivas citadas pelo Marcos; ISO 14001 consta em /certificacoes/). */}
      <section className="pb-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <div className="grid items-start gap-5 rounded-[22px] bg-white p-6 lg:grid-cols-[auto_1fr] lg:gap-8 lg:p-9">
            <span className="flex size-14 items-center justify-center rounded-full bg-cm-green text-cm-footer">
              <Leaf size={26} />
            </span>
            <div>
              <h2 className={H2}>Sustentabilidade</h2>
              <p className="mt-3 max-w-[900px] text-[16px] leading-[26px] text-cm-text">
                Nossos produtos seguem as diretivas e certificações ambientais aplicáveis, com foco em reduzir o consumo de energia e o impacto no meio ambiente. A operação da Camasso é certificada ISO 14001 e funciona com 100% de energia renovável.
                {isEquip && " No outsourcing, o equipamento retorna para a Camasso ao fim do contrato e é reaproveitado ou destinado corretamente."}
              </p>
              <a href="/certificacoes/" className="mt-4 inline-block text-[15px] font-semibold text-cm-green-dark hover:underline">
                Ver certificações →
              </a>
            </div>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="pb-[clamp(48px,6vw,96px)]">
          <div className="cm-container">
            <h2 className={H2}>Produtos similares</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {similar.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <ProductCard p={p} href={`/${family}/${category.slug}/${p.slug}/`} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
