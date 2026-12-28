import { Check, Leaf, Download, Zap, Recycle, Factory, BadgeCheck } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { ProductGallery } from "./ProductGallery";
import { ProductTabs } from "./ProductTabs";
import { SpecTable } from "./SpecTable";
import { wa } from "@/components/sections/data";
import { PRODUCTS, productsOf, segmentBy, type Category, type Family, type Product } from "@/lib/catalog";
import { copyFor } from "@/lib/productCopy";
import { productFaq } from "@/lib/productFaq";

const CATALOGOS: Record<string, string> = {
  pulseiras: "premium-hospitalar",
  etiquetas: "etiquetas-termicas",
  ribbons: "etiquetas-termicas",
  unitarizacao: "unitarizacao",
  "impressoras-termicas": "impressoras-termicas",
  totens: "totem-pro",
  pdvs: "pdvs-ponto-de-venda",
  "telas-interativas": "tela-interativa",
};
const CAT_PRODUTO: Record<string, string> = {
  "pulseira-soft": "pulseira-soft-hospitalar",
  "pulseira-cartucho": "pulseira-cartucho-hospitalar",
  "pulseira-classificacao-em-rolo": "pulseira-classificacao-risco-rolo",
  "pulseira-em-folhas": "pulseira-em-folhas-hospitalar",
  "pulseira-pronto-atendimento": "pulseira-pronto-atendimento",
  "totem-smart": "totem-smart",
};


const H2 = "text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark sm:text-[32px]";
const CARD = "rounded-[18px] border border-black/10 bg-white";

/** Página do produto (modelo Printi + Simpress): galeria que avança sozinha, resumo, aplicações, configurações, ficha, recursos, especificações com FAQ e relacionados. */
export function ProductDetail({ family, category, product }: { family: Family; category: Category; product: Product }) {
  const similar = productsOf(category.slug).filter((p) => p.slug !== product.slug);
  const isEquip = family === "equipamentos";
  const copy = copyFor(category.slug);
  // Rascunho: até chegarem as fotos reais (4 por produto), completa a galeria com imagens da mesma categoria.
  const images = Array.from(new Set([product.image, ...PRODUCTS.filter((p) => p.category === category.slug).map((p) => p.image), category.image]));
  while (images.length < 4) images.push(product.image);
  const gallery = images.slice(0, 4);
  const segs = copy.segments.map((s) => segmentBy(s)).filter((s): s is NonNullable<ReturnType<typeof segmentBy>> => !!s);
  const cta = wa(`Olá! Quero contratar ${isEquip ? "outsourcing d" : ""}${isEquip ? "o equipamento" : "o produto"} ${product.name} da Camasso.`);
  const catalogo = `/catalogos/catalogo-${CAT_PRODUTO[product.slug] ?? CATALOGOS[category.slug]}-camasso.pdf`;

  return (
    <>
      <section className="pt-[100px] lg:pt-[112px]">
        <div className="cm-container grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-stretch lg:gap-12">
          <ProductGallery images={gallery} alt={product.name} />
          <div className="flex flex-col">
            <h1 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-cm-dark sm:text-[38px]">{product.name}</h1>
            <p className="mt-4 text-pretty text-[16px] leading-[26px] text-cm-text">{product.description}</p>
            <a href="#especificacoes" className="mt-2 inline-block text-[14px] font-medium text-cm-dark underline underline-offset-4">
              Exibir mais
            </a>
            <h2 className="mt-9 text-[13px] font-medium text-cm-text">Características</h2>
            <ul className="mt-4 space-y-4">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[15px] leading-[22px] text-cm-dark">
                  <Check size={16} className="mt-[3px] shrink-0 text-cm-dark" />
                  {h}
                </li>
              ))}
            </ul>
            <a href={cta} className="cm-btn cm-btn-primary mt-10 self-start lg:mt-auto">
              {isEquip ? "Quero contratar outsourcing" : "Quero este produto"}
            </a>
          </div>
        </div>
      </section>

      {segs.length > 0 && (
        <section className="pt-[clamp(40px,5vw,72px)]">
          <div className="cm-container">
            <h2 className={H2}>Nichos que este produto atende</h2>
            <p className="mt-2 text-[15px] text-cm-text">Segmentos em que {product.name} opera. Escolha o da sua operação.</p>
            <ul className={`mt-5 grid gap-3 sm:grid-cols-2 ${segs.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {segs.map((s) => (
                <li key={s.slug}>
                  <a href={`/para-sua-empresa/${s.slug}/`} className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] bg-cm-dark">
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
            <a href={catalogo} target="_blank" rel="noopener" className="cm-btn cm-btn-outline mt-4 gap-2">
              <Download size={18} /> Baixar catálogo
            </a>
          </div>
        </div>
      </section>

      <section id="especificacoes" className="scroll-mt-24 pt-[clamp(48px,6vw,88px)]">
        <div className="cm-container">
          <h2 className={H2}>Especificações do produto</h2>
          <div className="mt-6">
            <ProductTabs
              faq={productFaq(product, isEquip)}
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
    </>
  );
}
