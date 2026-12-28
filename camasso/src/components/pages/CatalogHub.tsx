import { ArrowUpRight } from "lucide-react";
import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { FAMILIES, categoriesOf, productsOf, type Family } from "@/lib/catalog";

/** Página-mãe de uma família (Equipamentos ou Insumos): todas as categorias. */
export function CatalogHub({ family }: { family: Family }) {
  const f = FAMILIES[family];
  return (
    <>
      <PageHero title={f.title} description={f.description} crumbs={[{ label: "Home", href: "/" }, { label: f.name }]} />
      <section className="cm-section !min-h-0 !justify-start py-[clamp(48px,6vw,96px)]">
        <ul className="cm-container grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5" data-reveal>
          {categoriesOf(family).map((c) => {
            const n = productsOf(c.slug).length;
            return (
              <li key={c.slug}>
                <a href={`/${family}/${c.slug}/`} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(6,31,30,0.14)]">
                  <div className="aspect-[16/10] overflow-hidden bg-cm-muted">
                    <img src={c.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-[24px] font-semibold leading-[28px] tracking-[-0.015em] text-cm-dark">{c.name}</h2>
                    <p className="mt-2 line-clamp-3 text-[15px] leading-[23px] text-cm-text">{c.intro}</p>
                    <span className="mt-auto flex items-center justify-between pt-5 text-[14px] font-semibold text-cm-green-dark">
                      {n > 0 ? `${n} ${n === 1 ? "produto" : "produtos"}` : "Sob consulta"}
                      <span className="flex size-9 items-center justify-center rounded-full bg-cm-green-dark text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={16} />
                      </span>
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
