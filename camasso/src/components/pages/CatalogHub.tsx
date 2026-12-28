import { CtaBand } from "./CtaBand";
import { wa } from "@/components/sections/data";
import { categoriesOf, productsOf, type Family } from "@/lib/catalog";

/** Página-mãe de Equipamentos ou Insumos: abertura com texto que troca e um bloco grande por categoria (estilo Apple). */
export function CatalogHub({ family }: { family: Family }) {
  const cats = categoriesOf(family);
  return (
    <>
      <section id="categorias" className={`space-y-3 bg-cm-muted px-0 pb-3 lg:space-y-3 ${cats[0]?.banner ? "" : "pt-[84px] lg:pt-[92px]"}`}>
        {cats.map((c, idx) => {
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
                  ? "items-center justify-start text-left"
                  : "items-center justify-start text-left";
            // O primeiro bloco passa por trás do menu fixo (arte 1920×860 / 390×665); os demais 1920×738 / 390×581.
            const first = idx === 0;
            const btn = "max-md:min-h-[44px] max-md:px-5 max-md:py-3 max-md:text-[14px]";
            return (
              <article key={c.slug} id={c.slug} data-reveal className={`relative scroll-mt-24 overflow-hidden bg-white ${c.bannerMobile ? "" : "max-md:flex max-md:flex-col"}`}>
                <picture className={c.bannerMobile ? "" : "block max-md:order-last"}>
                  {c.bannerMobile && <source media="(max-width: 767px)" srcSet={c.bannerMobile} />}
                  <img
                    src={c.banner}
                    alt={c.name}
                    loading={first ? "eager" : "lazy"}
                    className={`${c.bannerMobile ? "absolute inset-0 size-full object-cover object-bottom md:static md:h-auto" : "block w-full"} md:block ${first ? "aspect-[1920/860]" : "aspect-[1920/738]"} ${c.bannerMobile ? "max-md:aspect-auto" : ""}`}
                  />
                </picture>
                {/* Celular: texto no topo da arte, produtos embaixo */}
                <div className={`relative px-5 text-center md:hidden ${c.bannerMobile ? (first ? "min-h-[170.5vw] pt-[108px]" : "min-h-[149vw] pt-8") : first ? "pt-[108px] pb-6" : "pt-8 pb-6"}`}>
                  {title}
                  <p className="mx-auto mt-2 max-w-[340px] text-balance text-[17px] leading-[24px] text-cm-text">{c.headline}</p>
                  <div className="mt-5 flex flex-nowrap items-center justify-center gap-2">
                    <a href={`/${family}/${c.slug}/`} className={`cm-btn cm-btn-primary whitespace-nowrap ${btn}`}>{n > 0 ? "Ver produtos" : "Saiba mais"}</a>
                    <a href={wa(`Olá! Quero saber mais sobre ${c.name} da Camasso.`)} className={`cm-btn cm-btn-outline whitespace-nowrap bg-white/80 ${btn}`}>Falar com especialista</a>
                  </div>
                </div>
                <div className={`absolute inset-0 hidden md:flex ${box} ${first ? "pt-[92px]" : ""}`}>
                  <div className={side === "center" ? "max-w-[560px] px-6" : side === "right" ? "ml-[62%] w-[34%] max-w-[520px] shrink-0" : "ml-[6%] w-[34%] max-w-[520px] shrink-0"}>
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
