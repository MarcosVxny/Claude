"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { COMPANY, wa } from "@/components/sections/data";
import type { Category, Product } from "@/lib/catalog";

type Sibling = { slug: string; name: string };

/** Listagem da categoria: busca, filtros de linha e marca à esquerda, produtos à direita (como no Simpress). */
export function CategoryListing({ family, category, products, siblings }: { family: string; category: Category; products: Product[]; siblings: Sibling[] }) {
  const [q, setQ] = useState("");
  const [linhas, setLinhas] = useState<string[]>([]);
  const [marcas, setMarcas] = useState<string[]>([]);
  const toggle = (set: (f: (v: string[]) => string[]) => void, v: string) => set((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));
  void siblings;

  const shown = useMemo(
    () =>
      products.filter(
        (p) =>
          (!q || p.name.toLowerCase().includes(q.toLowerCase())) &&
          (!linhas.length || (p.linha && linhas.includes(p.linha))) &&
          (!marcas.length || (p.marca && marcas.includes(p.marca))),
      ),
    [products, q, linhas, marcas],
  );

  const Check = ({ label, on, onChange }: { label: string; on: boolean; onChange: () => void }) => (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-[15px] text-cm-dark">
      <input type="checkbox" checked={on} onChange={onChange} className="size-4 accent-[#008542]" />
      {label}
    </label>
  );

  return (
    <section className="cm-section !min-h-0 !justify-start py-[clamp(40px,5vw,80px)]">
      <div className="cm-container grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
        <aside className="h-fit rounded-[22px] bg-white p-6 shadow-[0_2px_14px_rgba(6,31,30,0.06)] lg:sticky lg:top-[92px]">
          <label className="relative block">
            <span className="sr-only">Buscar produto</span>
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cm-text" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar" className="w-full rounded-full bg-cm-muted py-2.5 pl-10 pr-4 text-[15px] outline-none ring-cm-green/40 focus:ring-2" />
          </label>
          <a href={`/${family}/`} className="mt-5 block text-[14px] font-medium text-cm-green-dark hover:underline">
            ← Todos os {family === "equipamentos" ? "equipamentos" : "insumos"}
          </a>
          {category.linhas.length > 0 && (
            <>
              <h2 className="mt-5 text-[16px] font-semibold text-cm-dark">Tipo</h2>
              <ul className="mt-2 space-y-1">
                {["Todos", ...category.linhas].map((l) => {
                  const on = l === "Todos" ? linhas.length === 0 : linhas.includes(l);
                  return (
                    <li key={l}>
                      <button type="button" onClick={() => setLinhas(l === "Todos" ? [] : [l])} className={`block py-1 text-left text-[15px] ${on ? "font-semibold text-cm-green-dark" : "text-cm-dark/80 hover:text-cm-green-dark"}`}>
                        {l}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          {category.marcas.length > 1 && (
            <>
              <h2 className="mt-6 text-[16px] font-semibold text-cm-dark">Marca</h2>
              <div className="mt-2">
                {category.marcas.map((m) => (
                  <Check key={m} label={m} on={marcas.includes(m)} onChange={() => toggle(setMarcas, m)} />
                ))}
              </div>
            </>
          )}
        </aside>
        <div>
          {products.length === 0 ? (
            <div className="rounded-[22px] bg-white p-8 text-center shadow-[0_2px_14px_rgba(6,31,30,0.06)] lg:p-12">
              <p className="mx-auto max-w-[520px] text-[17px] leading-[26px] text-cm-text">
                Estamos atualizando o catálogo de {category.name.toLowerCase()}. Fale com a nossa equipe e receba as opções disponíveis para a sua operação.
              </p>
              <a href={wa(`Olá! Quero saber mais sobre ${category.name} da Camasso.`)} className="cm-btn cm-btn-primary mt-6">
                Falar no WhatsApp
              </a>
              <p className="mt-4 text-[14px] text-cm-text">ou ligue para {COMPANY.phone}</p>
            </div>
          ) : shown.length === 0 ? (
            <p className="rounded-[22px] bg-white p-8 text-center text-[16px] text-cm-text">Nenhum produto encontrado com esses filtros.</p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 lg:gap-4">
              {shown.map((p) => (
                <li key={p.slug}>
                  <ProductCard p={p} href={`/${family}/${category.slug}/${p.slug}/`} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
