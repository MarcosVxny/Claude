"use client";

import { useState } from "react";

/** Ficha técnica: mostra as primeiras linhas e "Ver mais" para o resto. */
export function SpecTable({ specs, initial = 8 }: { specs: [string, string][]; initial?: number }) {
  const [all, setAll] = useState(false);
  const rows = all ? specs : specs.slice(0, initial);
  return (
    <div>
      <dl className="overflow-hidden rounded-[18px] border border-black/5 bg-white">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-b border-black/5 px-5 py-3.5 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-6">
            <dt className="text-[14.5px] text-cm-text">{k}</dt>
            <dd className="text-[15px] font-semibold text-cm-dark">{v}</dd>
          </div>
        ))}
      </dl>
      {specs.length > initial && (
        <button type="button" onClick={() => setAll((v) => !v)} className="mt-4 text-[15px] font-semibold text-cm-green-dark hover:underline">
          {all ? "Ver menos" : "Ver mais"}
        </button>
      )}
    </div>
  );
}
