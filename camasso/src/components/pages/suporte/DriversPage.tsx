"use client";

import { useState } from "react";
import { Check, Download, ExternalLink, FileCog, FileDown, Folder } from "lucide-react";
import { DRIVE_FOLDER, DRIVERS, GROUPS, PRINTERS, driveUrl, fmtSize, type PrinterKey } from "@/lib/drivers";
import { SupportNav } from "./SupportNav";

/* Drivers e utilitários (v137): filtro por impressora (cards com foto) e a lista de arquivos por grupo.
 * Cada arquivo abre no Google Drive da Camasso, onde a pessoa baixa (o site não hospeda os arquivos). */

const NAME: Record<PrinterKey, string> = Object.fromEntries(PRINTERS.map((p) => [p.key, p.name])) as Record<PrinterKey, string>;

export function DriversPage() {
  const [sel, setSel] = useState<PrinterKey | null>(null);
  const list = sel ? DRIVERS.filter((d) => d.printers.includes(sel)) : DRIVERS;

  return (
    <>
      <section className="pb-[clamp(28px,3.5vw,48px)] pt-[118px] text-center lg:pt-[140px]">
        <div className="cm-container">
          <div data-reveal>
            <SupportNav active="drivers" />
          </div>
          <p data-reveal style={{ ["--d" as string]: "60ms" }} className="mt-10 text-[15px] font-semibold uppercase tracking-[0.18em] text-cm-green-dark lg:mt-14">
            Suporte · Downloads
          </p>
          <h1 data-reveal style={{ ["--d" as string]: "120ms" }} className="mx-auto mt-4 max-w-[900px] text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-cm-dark sm:text-[54px] lg:text-[64px]">
            Drivers e utilitários. <span className="text-cm-green-dark">Escolha a sua impressora.</span>
          </h1>
          <p data-reveal style={{ ["--d" as string]: "180ms" }} className="mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] text-cm-text lg:text-[19px] lg:leading-[30px]">
            Selecione o equipamento e veja só o que ele usa. Os arquivos ficam no Google Drive da Camasso: ao clicar, você abre o arquivo e baixa por lá.
          </p>
        </div>
      </section>

      {/* Filtro: card de cada impressora */}
      <section className="pb-[clamp(32px,4vw,56px)]">
        <div className="cm-container">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {PRINTERS.map((p) => {
              const on = sel === p.key;
              const n = DRIVERS.filter((d) => d.printers.includes(p.key)).length;
              return (
                <button
                  key={p.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSel(on ? null : p.key)}
                  className={`group relative flex flex-col items-center rounded-[22px] border-2 bg-white p-4 text-center shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-[border-color,box-shadow] sm:p-5 ${on ? "border-cm-green-dark shadow-[0_14px_36px_rgba(0,133,66,0.18)]" : "border-transparent hover:border-cm-green-dark/30"}`}
                >
                  {on && (
                    <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-cm-green-dark text-white">
                      <Check size={16} />
                    </span>
                  )}
                  <span className="flex aspect-[4/3] w-full items-center justify-center">
                    <img src={p.image} alt={`${p.kind} ${p.name}`} className="max-h-full max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-[1.04]" loading="lazy" />
                  </span>
                  <span className="mt-3 text-[13px] font-medium text-cm-text sm:text-[14px]">{p.kind}</span>
                  <span className="text-[17px] font-semibold text-cm-dark sm:text-[19px]">{p.name}</span>
                  <span className="mt-1 text-[13px] text-cm-green-dark sm:text-[14px]">
                    {n} {n === 1 ? "arquivo" : "arquivos"}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[15px] text-cm-text">
            {sel ? (
              <>
                <span>
                  Mostrando os arquivos da <strong className="text-cm-dark">{NAME[sel]}</strong>.
                </span>
                <button type="button" onClick={() => setSel(null)} className="font-semibold text-cm-green-dark underline-offset-4 hover:underline">
                  Ver todos
                </button>
              </>
            ) : (
              <span>Mostrando todos os arquivos. Toque numa impressora para filtrar.</span>
            )}
          </div>
        </div>
      </section>

      {/* Lista por grupo */}
      <section className="pb-[clamp(56px,7vw,104px)]">
        <div className="cm-container grid gap-10 lg:gap-14">
          {GROUPS.map((g) => {
            const items = list.filter((d) => d.group === g.key);
            if (!items.length) return null;
            return (
              <div key={g.key}>
                <h2 className="flex items-center gap-2.5 border-b border-cm-green-dark/15 pb-3 text-[22px] font-semibold text-cm-dark lg:text-[26px]">
                  {g.key === "firmware" ? <FileCog size={24} className="text-cm-green-dark" /> : <FileDown size={24} className="text-cm-green-dark" />}
                  {g.title}
                </h2>
                <ul className="mt-5 grid gap-4 lg:grid-cols-2">
                  {items.map((d) => (
                    <li key={d.id}>
                      <a
                        href={driveUrl(d.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex h-full items-start gap-4 rounded-[22px] bg-white p-5 shadow-[0_2px_14px_rgba(6,31,30,0.06)] transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,133,66,0.14)] sm:p-6"
                      >
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-cm-green-dark/[0.08] text-cm-green-dark">
                          <Download size={22} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[18px] font-semibold leading-snug text-cm-dark">{d.name}</span>
                          <span className="mt-0.5 block text-[13px] font-semibold uppercase tracking-[0.06em] text-cm-text/80">
                            {d.type} · {fmtSize(d.bytes)}
                          </span>
                          <span className="mt-2 block text-[15.5px] leading-[24px] text-cm-text">{d.text}</span>
                          <span className="mt-3 flex flex-wrap gap-1.5">
                            {d.printers.map((k) => (
                              <span key={k} className={`rounded-full px-2.5 py-1 text-[12.5px] font-semibold ${sel === k ? "bg-cm-green-dark text-white" : "bg-cm-green-dark/[0.08] text-cm-green-dark"}`}>
                                {NAME[k]}
                              </span>
                            ))}
                          </span>
                        </span>
                        <span className="hidden shrink-0 items-center gap-1.5 self-center rounded-full border border-cm-green-dark/30 px-4 py-2 text-[14px] font-semibold text-cm-green-dark transition-colors group-hover:bg-cm-green-dark group-hover:text-white sm:inline-flex">
                          Baixar <ExternalLink size={15} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          <div className="text-center">
            <a href={DRIVE_FOLDER} target="_blank" rel="noopener noreferrer" className="cm-btn cm-btn-primary inline-flex items-center gap-2">
              <Folder size={18} /> Abrir a pasta completa no Google Drive
            </a>
            <p className="mx-auto mt-4 max-w-[560px] text-[14.5px] text-cm-text">Não achou o arquivo ou precisa de ajuda para instalar? Fale com o suporte pelo formulário abaixo.</p>
          </div>
        </div>
      </section>
    </>
  );
}
