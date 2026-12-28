import type { ReactNode } from "react";

export type Crumb = { label: string; href?: string };

/** Faixa de abertura das páginas internas: verde escuro da Camasso, grid leve e degradê nos cantos. */
export function PageHero({
  title,
  description,
  crumbs,
  image,
  children,
}: {
  title: string;
  description?: string;
  crumbs?: Crumb[];
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="cm-page-hero relative isolate overflow-hidden bg-[#012a27] pb-14 pt-[140px] text-white lg:pb-20 lg:pt-[170px]">
      {image && <img src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover opacity-35" />}
      <div aria-hidden className="cm-page-hero-bg absolute inset-0 -z-10" />
      <div className="cm-container">
        {crumbs && (
          <nav aria-label="Você está em" className="mb-6 text-[14px] text-white/70">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <a href={c.href} className="transition-colors hover:text-white">
                      {c.label}
                    </a>
                  ) : (
                    <span className="text-white/90" aria-current="page">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-[900px] text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[50px] lg:text-[64px]">{title}</h1>
        {description && <p className="mt-5 max-w-[720px] text-pretty text-[17px] leading-[26px] text-white/85 lg:text-[19px] lg:leading-[29px]">{description}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
