import { CtaBand } from "./CtaBand";
import { categoriesOf, productsOf, type Family } from "@/lib/catalog";

/** Página-mãe de Equipamentos ou Insumos: abertura com texto que troca e um bloco grande por categoria (estilo Apple). */
export function CatalogHub({ family }: { family: Family }) {
  const cats = categoriesOf(family);
  return (
    <>
      <section id="categorias" className={`cm-nogrid space-y-3 px-0 pb-3 lg:space-y-3 ${cats[0]?.banner || cats[0]?.photo ? "" : "pt-[84px] lg:pt-[92px]"}`}>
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
              <a href="#contato" className="cm-btn cm-btn-outline whitespace-nowrap bg-white/80">
                Falar com especialista
              </a>
            </div>
          );
          if (c.photo) {
            // Foto no bloco inteiro; lado esquerdo com desfoque suave e clareado. Texto entra em sequência e, no monitor,
            // mostra 3 produtos de verdade da categoria (um de cada linha), em vez de só texto.
            const first = idx === 0;
            const all = productsOf(c.slug);
            const chips = Array.from(new Set(all.map((p) => p.linha).filter(Boolean))) as string[];
            const picks = [...chips.map((l) => all.find((p) => p.linha === l)!), ...all].filter((p, k, arr) => arr.indexOf(p) === k).slice(0, 3);
            const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });
            return (
              <article key={c.slug} id={c.slug} className="group relative scroll-mt-24 overflow-hidden bg-white">
                <img src={c.photo} alt={c.name} loading={first ? "eager" : "lazy"} className={`absolute inset-0 size-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-[1.03] md:object-center ${c.photoPos ?? "object-[72%_center]"}`} />
                {/* desfoque + véu claro: celular de cima para baixo, monitor da esquerda para a direita */}
                <div aria-hidden className="absolute inset-0 backdrop-blur-[6px] [mask-image:linear-gradient(180deg,#000_0%,#000_38%,transparent_62%)] md:[mask-image:linear-gradient(90deg,#000_0%,#000_calc(var(--cm-gx)+30%),transparent_calc(var(--cm-gx)+52%))]" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.92)_0%,rgba(255,255,255,.75)_40%,rgba(255,255,255,0)_66%)] md:bg-[linear-gradient(90deg,rgba(255,255,255,.9)_0%,rgba(255,255,255,.72)_calc(var(--cm-gx)+32%),rgba(255,255,255,0)_calc(var(--cm-gx)+54%))]" />
                <div className={`relative flex items-start md:aspect-[2000/730] md:min-h-0 md:items-center ${first ? "min-h-[175vw] pt-[108px] md:pt-[92px]" : "min-h-[150vw] pt-9 md:pt-0"}`}>
                  <div className="w-full px-5 md:ml-[var(--cm-gx)] md:w-[42%] md:max-w-[600px] md:px-0">
                    <div data-reveal style={d(0)}>{title}</div>
                    <p data-reveal style={d(120)} className="mt-3 text-pretty text-[17px] leading-[25px] text-cm-text lg:text-[20px] lg:leading-[29px]">{c.headline}</p>
                    {picks.length > 0 && (
                      <ul data-reveal style={d(240)} className="mt-5 hidden grid-cols-3 gap-2.5 xl:grid">
                        {picks.map((p) => (
                          <li key={p.slug}>
                            <a href={`/${family}/${c.slug}/${p.slug}/`} className="group/p flex h-full flex-col rounded-[16px] bg-white p-2 shadow-[0_4px_18px_rgba(6,31,30,0.08)] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(6,31,30,0.16)]">
                              <span className="flex h-[78px] items-center justify-center overflow-hidden rounded-[10px] bg-white">
                                <img src={p.image} alt="" loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover/p:scale-[1.06]" />
                              </span>
                              <span className="mt-1.5 line-clamp-2 px-1 pb-0.5 text-[12.5px] font-semibold leading-[16px] text-cm-dark">{p.name}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                    {chips.length > 0 && (
                      <ul data-reveal style={d(240)} className="mt-4 flex flex-wrap gap-2 xl:hidden">
                        {chips.map((t) => (
                          <li key={t} className="rounded-full bg-white px-3 py-1 text-[13px] font-medium text-cm-dark shadow-[0_2px_8px_rgba(6,31,30,0.08)]">{t}</li>
                        ))}
                      </ul>
                    )}
                    <div data-reveal style={d(360)} className="mt-6 flex flex-nowrap items-center gap-2 md:gap-3">
                      <a href={`/${family}/${c.slug}/`} className="cm-btn cm-btn-primary whitespace-nowrap max-md:min-h-[44px] max-md:px-5 max-md:py-3 max-md:text-[14px]">{n > 1 ? `Ver os ${n} produtos` : n === 1 ? "Ver produto" : "Saiba mais"}</a>
                      <a href="#contato" className="cm-btn cm-btn-outline whitespace-nowrap bg-white max-md:min-h-[44px] max-md:px-5 max-md:py-3 max-md:text-[14px]">Falar com especialista</a>
                    </div>
                  </div>
                </div>
              </article>
            );
          }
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
                    <a href="#contato" className={`cm-btn cm-btn-outline whitespace-nowrap bg-white/80 ${btn}`}>Falar com especialista</a>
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
