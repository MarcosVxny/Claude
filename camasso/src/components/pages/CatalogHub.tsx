import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { FAMILIES, categoriesOf, productsOf, type Family } from "@/lib/catalog";

/** Página-mãe de uma família (Equipamentos ou Insumos): cards compactos no topo e uma seção por categoria. */
export function CatalogHub({ family }: { family: Family }) {
  const f = FAMILIES[family];
  const cats = categoriesOf(family);
  return (
    <>
      <PageHero title={f.title} description={f.description} crumbs={[{ label: "Home", href: "/" }, { label: f.name }]} />
      <section className="py-[clamp(36px,4vw,64px)]">
        <ul className="cm-container grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4" data-reveal>
          {cats.map((c) => (
            <li key={c.slug}>
              <a href={`#${c.slug}`} className="group flex h-full flex-col items-center rounded-[20px] bg-white p-4 text-center shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-shadow hover:shadow-[0_12px_30px_rgba(6,31,30,0.12)]">
                <img src={c.image} alt="" loading="lazy" className="size-[84px] rounded-[14px] object-cover lg:size-[96px]" />
                <span className="mt-3 text-[15px] font-semibold leading-[20px] text-cm-dark">{c.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      {cats.map((c, i) => {
        const n = productsOf(c.slug).length;
        return (
          <section key={c.slug} id={c.slug} className={`scroll-mt-24 py-[clamp(40px,5vw,80px)] ${i % 2 ? "bg-white" : ""}`}>
            <div className={`cm-container grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div data-reveal className="overflow-hidden rounded-[24px] bg-cm-muted">
                <img src={c.image} alt={c.name} loading="lazy" className="aspect-[16/11] size-full object-cover" />
              </div>
              <div data-reveal>
                <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark sm:text-[36px] lg:text-[40px]">{c.name}</h2>
                <p className="mt-2 text-[20px] font-medium leading-[26px] text-cm-green-dark">{c.headline}</p>
                <p className="mt-4 text-pretty text-[16px] leading-[25px] text-cm-text">{c.intro}</p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {c.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[15px] leading-[22px] text-cm-dark">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cm-green text-cm-footer">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <a href={`/${family}/${c.slug}/`} className="cm-btn cm-btn-primary mt-7 gap-2">
                  {n > 0 ? "Ver produtos" : "Saiba mais"} <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
