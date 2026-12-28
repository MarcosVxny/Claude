import { Check, Leaf, Download, Zap, Recycle, Factory, BadgeCheck } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { ProductGallery } from "./ProductGallery";
import { COVER } from "@/lib/productImages";
import { ProductTabs } from "./ProductTabs";
import { SpecTable } from "./SpecTable";
import { ContactForm } from "@/components/sections/ContactForm";
import { PRODUCTS, productsOf, segmentBy, type Category, type Family, type Product } from "@/lib/catalog";
import { copyFor } from "@/lib/productCopy";
import { productFaq } from "@/lib/productFaq";

const H2 = "text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark sm:text-[32px]";
const CARD = "rounded-[18px] border border-black/10 bg-white";

/** Página do produto (modelo Printi + Simpress): galeria que avança sozinha, resumo, aplicações, configurações, ficha, recursos, especificações com FAQ e relacionados. */
export function ProductDetail({ family, category, product }: { family: Family; category: Category; product: Product }) {
  const similar = productsOf(category.slug).filter((p) => p.slug !== product.slug);
  const isEquip = family === "equipamentos";
  const copy = copyFor(category.slug);
  // Nunca misturar fotos de outros produtos: sem galeria própria, mostra só a foto do próprio produto.
  const gallery = product.gallery ?? [product.image];
  const segs = (product.segmentos ?? copy.segments).map((s) => segmentBy(s)).filter((s): s is NonNullable<ReturnType<typeof segmentBy>> => !!s);
  const cta = "#contato";
  const catalogos = product.catalogos ?? [];
  const faq = productFaq(product, isEquip);
  const base = "https://www.camasso.com.br";
  const url = `${base}/${family}/${category.slug}/${product.slug}/`;
  // Dados estruturados (AEO/SEO). Regra: equipamentos nunca levam fabricante/marca Camasso.
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.description,
      url,
      image: `${base}${product.image}`,
      category: category.name,
      ...(isEquip ? {} : { brand: { "@type": "Brand", name: "Camasso" }, manufacturer: { "@type": "Organization", name: "Camasso" } }),
    },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${base}/` },
        { "@type": "ListItem", position: 2, name: family === "equipamentos" ? "Equipamentos" : "Insumos", item: `${base}/${family}/` },
        { "@type": "ListItem", position: 3, name: category.name, item: `${base}/${family}/${category.slug}/` },
        { "@type": "ListItem", position: 4, name: product.name, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="pt-[100px] lg:pt-[112px]">
        <div className="cm-container grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-stretch lg:gap-12">
          <ProductGallery images={gallery} alt={product.name} cover={gallery.map((g) => COVER.has(g))} />
          <div className="flex flex-col justify-between gap-8">
            <div>
            <h1 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-cm-dark sm:text-[38px]">{product.name}</h1>
            <p className="mt-6 text-pretty text-[16px] leading-[27px] text-cm-text">{product.description}</p>
            <a href="#especificacoes" className="mt-2 inline-block text-[14px] font-medium text-cm-dark underline underline-offset-4">
              Exibir mais
            </a>
            </div>
            <div>
            <h2 className="text-[13px] font-medium text-cm-text">Características</h2>
            <ul className="mt-4 space-y-4">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[15px] leading-[22px] text-cm-dark">
                  <Check size={16} className="mt-[3px] shrink-0 text-cm-dark" />
                  {h}
                </li>
              ))}
            </ul>
            </div>
            <a href={cta} className="cm-btn cm-btn-primary self-start">
              {isEquip ? "Quero contratar outsourcing" : "Quero este produto"}
            </a>
          </div>
        </div>
      </section>

      {segs.length > 0 && (
        <section className="pt-[clamp(40px,5vw,72px)]">
          <div className="cm-container">
            <h2 className={H2}>Nichos que este produto atende</h2>
            <p className="mt-2 text-[15px] text-cm-text">{product.mercados?.length ? `Mercados atendidos: ${product.mercados.join(", ")}.` : `Segmentos em que ${product.name} opera.`}</p>
            <ul className={`mt-5 grid gap-3 sm:grid-cols-2 ${segs.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {segs.map((s) => (
                <li key={s.slug}>
                  <a href={`/${s.slug}/`} className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-cm-dark">
                    <img src={s.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.05] motion-reduce:transition-none" />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#061f1e]/90 via-[#061f1e]/25 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="block text-[20px] font-semibold leading-[24px]">{s.title}</span>
                      <span className="mt-1.5 line-clamp-2 block text-[14px] leading-[20px] text-white/80">{s.text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Rascunho: opções por categoria (productCopy.ts), a confirmar com o catálogo. */}
      <section className="pt-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <h2 className={H2}>Configuração</h2>
          <dl className={`${CARD} mt-5 divide-y divide-black/5 px-6`}>
            {(product.config ?? copy.config).map((c) => (
              <div key={c.title} className="grid gap-1 py-5 sm:grid-cols-[minmax(220px,0.45fr)_1fr] sm:gap-8">
                <dt>
                  <span className="block text-[17px] font-semibold text-cm-dark">{c.title}</span>
                  <span className="mt-0.5 block text-[14px] text-cm-text">{c.desc}</span>
                </dt>
                <dd className="self-center text-[16px] font-medium leading-[26px] text-cm-dark">{c.options.join("  ·  ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pt-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <h2 className={H2}>Ficha técnica</h2>
          <div className="mt-5">
            <SpecTable specs={product.specs} groups={product.groups} />
          </div>
        </div>
      </section>

      <section className="pt-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <h2 className={H2}>Recursos</h2>
          <div className={`${CARD} mt-5 max-w-[620px] p-5`}>
            <h3 className="text-[17px] font-semibold text-cm-dark">Catálogo</h3>
            <p className="mt-1 text-[14px] text-cm-text">Catálogo em PDF com as especificações completas de {product.name}.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {catalogos.map((c) => (
                <a key={c.file} href={`/catalogos/${c.file}`} target="_blank" rel="noopener" className="cm-btn cm-btn-outline gap-2">
                  <Download size={18} /> {c.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="especificacoes" className="scroll-mt-24 pt-[clamp(48px,6vw,88px)]">
        <div className="cm-container">
          <h2 className={H2}>Especificações do produto</h2>
          <div className="mt-6">
            <ProductTabs
              faq={faq}
              description={
                <div className="space-y-5">
                  <p className="text-[17px] leading-[28px] text-cm-text">{product.description}</p>
                  {copy.sections(product.name).map((b) => (
                    <div key={b.h}>
                      <h3 className="mt-8 text-[22px] font-semibold leading-[28px] tracking-[-0.01em] text-cm-dark">{b.h}</h3>
                      {b.p.map((t) => (
                        <p key={t} className="mt-3 text-[17px] leading-[28px] text-cm-text">{t}</p>
                      ))}
                      {b.list && (
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[17px] leading-[28px] text-cm-text">
                          {b.list.map((l) => (
                            <li key={l}>{l}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              }
            />
          </div>
        </div>
      </section>

      <section className="pt-[clamp(48px,6vw,88px)]">
        <div className="cm-container">
          <div className="rounded-[22px] bg-[#012a27] p-6 text-white lg:p-10">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-cm-green text-cm-footer">
                <Leaf size={24} />
              </span>
              <h2 className="text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[32px]">Sustentabilidade</h2>
            </div>
            <p className="mt-5 max-w-[1000px] text-[17px] leading-[28px] text-white/85">
              A Camasso trata sustentabilidade como parte do produto e da operação: o que fabricamos e fornecemos é pensado para durar mais, consumir menos e ter destino correto no fim da vida útil.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { i: BadgeCheck, t: "Gestão ambiental certificada", d: "Operação certificada ISO 14001, além de ISO 9001 e ISO 45001." },
                { i: Zap, t: "Energia renovável", d: "Nossa operação funciona com 100% de energia renovável." },
                { i: Recycle, t: isEquip ? "Logística reversa" : "Uso consciente de material", d: isEquip ? "No outsourcing, o equipamento volta para a Camasso ao fim do contrato e é reaproveitado ou destinado corretamente." : "Impressão térmica dispensa tinta e toner, e a fabricação sob demanda reduz sobras e desperdício." },
                { i: Factory, t: isEquip && category.slug === "impressoras-termicas" ? "Diretivas ambientais" : "Menos consumo, mais vida útil", d: isEquip && category.slug === "impressoras-termicas" ? "Impressoras em conformidade com RoHS (restrição de substâncias perigosas), REACH (registro de substâncias químicas) e WEEE (descarte de eletroeletrônicos)." : isEquip ? "Manutenção preventiva e corretiva e troca de peças prolongam a vida útil do equipamento e reduzem descarte." : "Fabricação própria em Barueri (SP), com controle de qualidade e menos transporte entre elos da cadeia." },
              ].map((x) => (
                <li key={x.t} className="rounded-[16px] bg-white/[0.07] p-5">
                  <x.i size={22} className="text-cm-green" />
                  <h3 className="mt-3 text-[17px] font-semibold leading-[22px]">{x.t}</h3>
                  <p className="mt-2 text-[14.5px] leading-[22px] text-white/75">{x.d}</p>
                </li>
              ))}
            </ul>
            <a href="/certificacoes/" className="mt-6 inline-block text-[15px] font-semibold text-cm-green hover:underline">
              Ver certificações →
            </a>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="py-[clamp(48px,6vw,96px)]">
          <div className="cm-container">
            <h2 className={H2}>Produtos relacionados</h2>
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
      <ContactForm
        heading={isEquip ? `Quer ${product.name} na sua operação?` : `Quer receber ${product.name}?`}
        intro={isEquip ? "Conte como é a sua operação e um especialista monta uma proposta de outsourcing. Outsourcing atendido no estado de São Paulo." : "Conte o que você precisa e um especialista envia a proposta. Entregamos em todo o Brasil."}
        origem={`produto-${product.slug}`}
        defaultTipo={isEquip ? "outsourcing" : "insumos"}
      />
    </>
  );
}
