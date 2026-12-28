import { CtaBand } from "./CtaBand";
import { wa } from "@/components/sections/data";
import { categoriesOf, productsOf, type Family } from "@/lib/catalog";

/** Página-mãe de Equipamentos ou Insumos: abertura com texto que troca e um bloco grande por categoria (estilo Apple). */
export function CatalogHub({ family }: { family: Family }) {
  const cats = categoriesOf(family);
  return (
    <>
      <section id="categorias" className="space-y-3 bg-cm-muted px-0 pb-3 pt-[84px] lg:space-y-3 lg:pt-[92px]">
        {cats.map((c) => {
          const n = productsOf(c.slug).length;
          return (
            <article key={c.slug} id={c.slug} data-reveal className="scroll-mt-24 overflow-hidden bg-white text-center">
              <div className="px-6 pt-10 lg:pt-12">
                <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark/55 sm:text-[38px] lg:text-[45px]">
                  <span className="text-cm-green-dark">{c.name.split(" ")[0]}</span>
                  {c.name.includes(" ") ? ` ${c.name.slice(c.name.indexOf(" ") + 1)}` : ""}
                </h2>
                <p className="mx-auto mt-3 max-w-[640px] text-balance text-[19px] leading-[27px] text-cm-text lg:text-[21px] lg:leading-[30px]">{c.headline}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a href={`/${family}/${c.slug}/`} className="cm-btn cm-btn-primary">
                    {n > 0 ? "Ver produtos" : "Saiba mais"}
                  </a>
                  <a href={wa(`Olá! Quero saber mais sobre ${c.name} da Camasso.`)} className="cm-btn cm-btn-outline">
                    Falar com especialista
                  </a>
                </div>
              </div>
              <div className="mt-6 flex h-[clamp(280px,33vw,500px)] items-end justify-center">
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
