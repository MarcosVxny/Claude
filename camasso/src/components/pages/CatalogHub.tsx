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
          const title = (
            <h2 className="text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark/55 sm:text-[38px] lg:text-[45px]">
              <span className="text-cm-green-dark">{c.name.split(" ")[0]}</span>
              {c.name.includes(" ") ? ` ${c.name.slice(c.name.indexOf(" ") + 1)}` : ""}
            </h2>
          );
          const actions = (align: string) => (
            <div className={`mt-6 flex flex-wrap items-center gap-3 ${align}`}>
              <a href={`/${family}/${c.slug}/`} className="cm-btn cm-btn-primary whitespace-nowrap">
                {n > 0 ? "Ver produtos" : "Saiba mais"}
              </a>
              <a href={wa(`Olá! Quero saber mais sobre ${c.name} da Camasso.`)} className="cm-btn cm-btn-outline whitespace-nowrap bg-white/80">
                Falar com especialista
              </a>
            </div>
          );
          if (c.banner) {
            // Banner de fundo no bloco inteiro (1920×738). Texto no meio ou ao lado, conforme o produto na arte.
            const side = c.bannerText ?? "center";
            const box =
              side === "center"
                ? "items-center justify-center text-center"
                : side === "right"
                  ? "items-center justify-end text-left"
                  : "items-center justify-start text-left";
            return (
              <article key={c.slug} id={c.slug} data-reveal className="relative scroll-mt-24 overflow-hidden bg-white">
                {/* Celular: texto em cima e a arte inteira embaixo */}
                <div className="px-6 pt-10 text-center md:hidden">
                  {title}
                  <p className="mx-auto mt-3 max-w-[640px] text-balance text-[19px] leading-[27px] text-cm-text">{c.headline}</p>
                  {actions("justify-center")}
                </div>
                <img src={c.banner} alt={c.name} loading="lazy" className="mt-6 block aspect-[1920/738] w-full object-cover md:mt-0" />
                <div className={`absolute inset-0 hidden md:flex ${box}`}>
                  <div className={side === "center" ? "max-w-[560px] px-6" : side === "right" ? "mr-[var(--cm-gx)] w-[min(560px,40vw)] shrink-0" : "ml-[var(--cm-gx)] w-[min(560px,40vw)] shrink-0"}>
                    {title}
                    <p className={`mt-3 text-balance text-[19px] leading-[27px] text-cm-text lg:text-[21px] lg:leading-[30px] ${side === "center" ? "mx-auto" : ""}`}>{c.headline}</p>
                    {actions(side === "center" ? "justify-center" : "justify-start")}
                  </div>
                </div>
              </article>
            );
          }
          return (
            <article key={c.slug} id={c.slug} data-reveal className="scroll-mt-24 overflow-hidden bg-white text-center">
              <div className="px-6 pt-10 lg:pt-12">
                {title}
                <p className="mx-auto mt-3 max-w-[640px] text-balance text-[19px] leading-[27px] text-cm-text lg:text-[21px] lg:leading-[30px]">{c.headline}</p>
                {actions("justify-center")}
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
