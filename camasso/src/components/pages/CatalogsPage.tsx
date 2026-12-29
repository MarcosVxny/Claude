"use client";

import { useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { CATALOGS, LINES, type CatalogLine } from "@/lib/catalogs";
import { fmtSize } from "@/lib/drivers";

/* Catálogos (v138): cards com a foto do produto, filtro por linha e o PDF abrindo em nova aba. */
export function CatalogsPage() {
  const [sel, setSel] = useState<CatalogLine | null>(null);
  const list = sel ? CATALOGS.filter((c) => c.line === sel) : CATALOGS;
  const chip = (on: boolean) =>
    `inline-flex min-h-[42px] shrink-0 items-center rounded-full border px-4 text-[14.5px] font-semibold transition-colors ${on ? "border-cm-green-dark bg-cm-green-dark text-white" : "border-black/10 bg-white text-cm-dark hover:border-cm-green-dark/40"}`;

  return (
    <>
      <section className="pb-8 pt-[130px] text-center lg:pb-10 lg:pt-[160px]">
        <div className="cm-container">
          <p data-reveal className="text-[15px] font-semibold uppercase tracking-[0.18em] text-cm-green-dark">Conteúdos · {CATALOGS.length} catálogos</p>
          <h1 data-reveal style={{ ["--d" as string]: "80ms" }} className="mx-auto mt-4 max-w-[900px] text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-cm-dark sm:text-[54px] lg:text-[64px]">
            Catálogos. <span className="text-cm-green-dark">Todos os produtos num lugar só.</span>
          </h1>
          <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] text-cm-text lg:text-[19px] lg:leading-[30px]">
            Escolha a linha, abra o catálogo em PDF e veja a ficha técnica, as medidas e as aplicações de cada produto.
          </p>
        </div>
      </section>

      <section className="pb-[clamp(56px,7vw,104px)]">
        <div className="cm-container">
          <div className="-mx-[var(--cm-gx,0px)] flex gap-2 overflow-x-auto px-[var(--cm-gx,0px)] pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible">
            <button type="button" onClick={() => setSel(null)} aria-pressed={!sel} className={chip(!sel)}>
              Todos
            </button>
            {LINES.map((l) => (
              <button key={l.key} type="button" onClick={() => setSel(sel === l.key ? null : l.key)} aria-pressed={sel === l.key} className={chip(sel === l.key)}>
                {l.label}
              </button>
            ))}
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-10 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((c) => (
              <li key={c.file} className="flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
                <a href={`/catalogos/${c.file}`} target="_blank" rel="noopener noreferrer" className="group flex flex-1 flex-col">
                  <span className="flex aspect-[4/3] items-center justify-center bg-white p-3 sm:p-5">
                    <img src={c.image} alt={c.title} loading="lazy" className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]" />
                  </span>
                  <span className="flex flex-1 flex-col border-t border-black/[0.05] p-3.5 sm:p-5">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-cm-green-dark sm:text-[13px]">
                      {LINES.find((l) => l.key === c.line)?.label}
                      {c.brand ? ` · ${c.brand}` : ""}
                    </span>
                    <span className="mt-1.5 text-[15.5px] font-semibold leading-snug text-cm-dark sm:text-[18px]">{c.title}</span>
                    <span className="mt-1 text-[12.5px] text-cm-text sm:text-[14px]">
                      PDF · {c.pages} {c.pages === 1 ? "página" : "páginas"} · {fmtSize(c.bytes)}
                    </span>
                    <span className="mt-auto pt-4">
                      <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cm-green-dark/30 px-3 text-[13px] sm:px-4 sm:text-[14px] font-semibold text-cm-green-dark transition-colors group-hover:bg-cm-green-dark group-hover:text-white">
                        <FileText size={16} /> Abrir catálogo
                      </span>
                    </span>
                  </span>
                </a>
                {c.href && (
                  <a href={c.href} className="flex min-h-[44px] items-center justify-between border-t border-black/[0.05] px-3.5 py-3 text-[12.5px] sm:px-5 sm:text-[14px] font-semibold text-cm-dark transition-colors hover:text-cm-green-dark">
                    Ver o produto no site <ArrowRight size={16} />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
