"use client";

import { useState } from "react";

type Group = { title: string; rows: [string, string][] };

/** Ficha técnica em largura total: informações gerais (primeiras linhas) e "Ver mais" para o restante e as demais tabelas do catálogo. */
export function SpecTable({ specs, groups = [], initial = 8 }: { specs: [string, string][]; groups?: Group[]; initial?: number }) {
  const [all, setAll] = useState(false);
  const more = specs.length > initial || groups.length > 0;
  const Table = ({ title, rows }: Group) => (
    <div>
      {title && <h3 className="mb-3 text-[18px] font-semibold text-cm-dark">{title}</h3>}
      <dl className="overflow-hidden rounded-[18px] border border-black/10 bg-white">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-b border-black/5 px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(220px,0.45fr)_1fr] sm:gap-8">
            <dt className="text-[14.5px] text-cm-text">{k}</dt>
            <dd className="text-[15px] font-semibold text-cm-dark">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
  return (
    <div className="space-y-6">
      <Table title="" rows={all ? specs : specs.slice(0, initial)} />
      {all && groups.map((g) => <Table key={g.title} {...g} />)}
      {more && (
        <button type="button" onClick={() => setAll((v) => !v)} className="text-[15px] font-semibold text-cm-green-dark hover:underline">
          {all ? "Ver menos" : "Ver mais"}
        </button>
      )}
    </div>
  );
}
