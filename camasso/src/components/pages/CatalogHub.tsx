import { CtaBand } from "./CtaBand";
import { HubHero } from "./HubHero";
import { wa } from "@/components/sections/data";
import { FAMILIES, categoriesOf, productsOf, type Family } from "@/lib/catalog";

/** Página-mãe de Equipamentos ou Insumos: abertura com texto que troca e um bloco grande por categoria (estilo Apple). */
export function CatalogHub({ family }: { family: Family }) {
  const f = FAMILIES[family];
  const cats = categoriesOf(family);
  return (
    <>
      <HubHero title={f.name} description={f.description} items={cats.map((c) => ({ label: c.name, image: c.image }))} />
      <section id="categorias" className="scroll-mt-4 space-y-3 bg-cm-muted p-3 lg:space-y-4 lg:p-4">
        {cats.map((c) => {
          const n = productsOf(c.slug).length;
          return (
            <article key={c.slug} id={c.slug} data-reveal className="scroll-mt-24 overflow-hidden rounded-[28px] bg-white text-center">
              <div className="px-6 pt-10 lg:pt-12">
                <h2 className="text-[34px] font-semibold leading-[1.05] tracking-[-0.025em] text-cm-dark sm:text-[46px] lg:text-[48px]">{c.name}</h2>
                <p className="mx-auto mt-3 max-w-[640px] text-balance text-[19px] leading-[27px] text-cm-dark/85 lg:text-[23px] lg:leading-[31px]">{c.headline}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a href={`/${family}/${c.slug}/`} className="cm-btn cm-btn-primary">
                    {n > 0 ? "Ver produtos" : "Saiba mais"}
                  </a>
                  <a href={wa(`Olá! Quero saber mais sobre ${c.name} da Camasso.`)} className="cm-btn cm-btn-outline">
                    Falar com especialista
                  </a>
                </div>
              </div>
              <div className="mt-6 flex h-[clamp(240px,27vw,400px)] items-end justify-center">
                <img src={c.image} alt={c.name} loading="lazy" className="max-h-full w-auto max-w-[92%] object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_62%_62%_at_50%_50%,#000_55%,transparent_100%)]" />
              </div>
            </article>
          );
        })}
      </section>
      <CtaBand />
    </>
  );
}
