import { Check, FileText, Leaf, Download, ShieldCheck, Wrench, Truck } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { ProductGallery } from "./ProductGallery";
import { ProductTabs } from "./ProductTabs";
import { SpecTable } from "./SpecTable";
import { wa } from "@/components/sections/data";
import { PRODUCTS, productsOf, segmentBy, type Category, type Family, type Product } from "@/lib/catalog";
import { copyFor } from "@/lib/productCopy";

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
  const catalogo = wa(`Olá! Gostaria de receber o catálogo da Camasso (${product.name}).`);

  return (
    <>
      <section className="pt-[100px] lg:pt-[112px]">
        <div className="cm-container grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <ProductGallery images={gallery} alt={product.name} />
          <div>
            <h1 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] text-cm-dark sm:text-[38px]">{product.name}</h1>
            <p className="mt-4 text-pretty text-[16px] leading-[26px] text-cm-text">{product.description}</p>
            <a href="#especificacoes" className="mt-2 inline-block text-[14px] font-medium text-cm-dark underline underline-offset-4">
              Exibir mais
            </a>
            <h2 className="mt-7 text-[13px] font-medium text-cm-text">Características</h2>
            <ul className="mt-3 space-y-2.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-[15px] leading-[22px] text-cm-dark">
                  <Check size={16} className="mt-[3px] shrink-0 text-cm-dark" />
                  {h}
                </li>
              ))}
            </ul>
            <div className={`${CARD} mt-8 p-5`}>
              <h2 className="text-[15px] font-semibold text-cm-dark">Resumo</h2>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <a href={cta} className="cm-btn cm-btn-primary flex-1 text-center">
                  {isEquip ? "Quero contratar outsourcing" : "Quero este produto"}
                </a>
                <a href={catalogo} className="cm-btn cm-btn-outline flex-1 gap-2">
                  <FileText size={18} /> Ver catálogo
                </a>
              </div>
              <ul className="mt-5 space-y-3 text-[14px] leading-[20px] text-cm-text">
                <li className="flex gap-3">
                  <Truck size={18} className="mt-0.5 shrink-0 text-cm-dark" />
                  <span><strong className="text-cm-dark">Atendimento nacional.</strong> Entrega e suporte técnico em todo o Brasil.</span>
                </li>
                <li className="flex gap-3">
                  <Wrench size={18} className="mt-0.5 shrink-0 text-cm-dark" />
                  <span><strong className="text-cm-dark">{isEquip ? "Manutenção inclusa." : "Fabricação própria."}</strong> {isEquip ? "Preventiva e corretiva, com troca de peças." : "Medidas e cores sob demanda."}</span>
                </li>
                <li className="flex gap-3">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-cm-dark" />
                  <span><strong className="text-cm-dark">Operação certificada.</strong> ISO 9001, 14001 e 45001.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {segs.length > 0 && (
        <section className="pt-[clamp(40px,5vw,72px)]">
          <div className="cm-container">
            <h2 className={H2}>Seu projeto começa aqui</h2>
            <p className="mt-2 text-[15px] text-cm-text">Veja onde {product.name} é usado e escolha o segmento da sua operação.</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {segs.map((s) => (
                <li key={s.slug}>
                  <a href={`/para-sua-empresa/${s.slug}/`} className={`${CARD} block h-full p-5 transition-shadow hover:shadow-[0_8px_24px_rgba(6,31,30,0.1)]`}>
                    <h3 className="text-[17px] font-semibold leading-[22px] text-cm-dark">{s.title}</h3>
                    <p className="mt-2 line-clamp-3 text-[14px] leading-[21px] text-cm-text">{s.text}</p>
                    <span className="mt-3 inline-block text-[14px] font-medium text-cm-dark underline underline-offset-4">Saiba mais</span>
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
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {copy.config.map((c) => (
              <div key={c.title} className={`${CARD} p-5`}>
                <h3 className="text-[17px] font-semibold text-cm-dark">{c.title}</h3>
                <p className="mt-1 text-[14px] text-cm-text">{c.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.options.map((o) => (
                    <li key={o} className="rounded-[10px] border border-black/10 px-3.5 py-2 text-[14.5px] font-medium text-cm-dark">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <h2 className={H2}>Ficha técnica</h2>
          <div className="mt-5 max-w-[980px]">
            <SpecTable specs={product.specs} />
          </div>
        </div>
      </section>

      <section className="pt-[clamp(40px,5vw,72px)]">
        <div className="cm-container">
          <h2 className={H2}>Recursos</h2>
          <div className={`${CARD} mt-5 max-w-[620px] p-5`}>
            <h3 className="text-[17px] font-semibold text-cm-dark">Catálogo</h3>
            <p className="mt-1 text-[14px] text-cm-text">Peça o catálogo atualizado com as especificações completas de {product.name}.</p>
            <a href={catalogo} className="cm-btn cm-btn-outline mt-4 gap-2">
              <Download size={18} /> Baixar catálogo
            </a>
            <p className="mt-4 rounded-[10px] bg-[#fff3d6] px-4 py-3 text-[13.5px] leading-[20px] text-cm-dark">O catálogo é enviado pelo WhatsApp pela nossa equipe.</p>
          </div>
        </div>
      </section>

      <section id="especificacoes" className="scroll-mt-24 pt-[clamp(48px,6vw,88px)]">
        <div className="cm-container">
          <h2 className={H2}>Especificações do produto</h2>
          <div className="mt-6">
            <ProductTabs
              faq={copy.faq(product.name)}
              description={
                <div className="space-y-5">
                  <p className="text-[16px] leading-[26px] text-cm-text">{product.description}</p>
                  {copy.sections(product.name).map((b) => (
                    <div key={b.h}>
                      <h3 className="mt-8 text-[22px] font-semibold leading-[28px] tracking-[-0.01em] text-cm-dark">{b.h}</h3>
                      {b.p.map((t) => (
                        <p key={t} className="mt-3 text-[16px] leading-[26px] text-cm-text">{t}</p>
                      ))}
                      {b.list && (
                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[16px] leading-[25px] text-cm-text">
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

      {/* Rascunho: texto de sustentabilidade a validar pela Camasso (energia renovável e diretivas citadas pelo Marcos; ISO 14001 consta em /certificacoes/). */}
      <section className="pt-[clamp(48px,6vw,88px)]">
        <div className="cm-container">
          <div className={`${CARD} grid items-start gap-5 p-6 lg:grid-cols-[auto_1fr] lg:gap-8 lg:p-9`}>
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
