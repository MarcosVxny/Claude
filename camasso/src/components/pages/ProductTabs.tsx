"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** "Especificações do produto": abas Descrição completa e FAQ. */
export function ProductTabs({ description, faq }: { description: ReactNode; faq: { q: string; a: string }[] }) {
  const [tab, setTab] = useState<"d" | "f">("d");
  const [open, setOpen] = useState<number | null>(0);
  const T = (id: "d" | "f", label: string) => (
    <button type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`border-b-2 pb-2 text-[16px] font-medium transition-colors ${tab === id ? "border-cm-dark text-cm-dark" : "border-transparent text-cm-text hover:text-cm-dark"}`}>
      {label}
    </button>
  );
  return (
    <div>
      <div role="tablist" className="flex gap-6 border-b border-black/10">
        {T("d", "Descrição completa")}
        {T("f", "FAQ")}
      </div>
      {tab === "d" ? (
        <div className="mt-8 max-w-[980px]">{description}</div>
      ) : (
        <ul className="mt-6 max-w-[980px] divide-y divide-black/10 rounded-[18px] bg-white">
          {faq.map((f, k) => (
            <li key={f.q}>
              <button type="button" aria-expanded={open === k} onClick={() => setOpen(open === k ? null : k)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-semibold text-cm-dark">
                {f.q}
                <ChevronDown size={18} className={`shrink-0 transition-transform ${open === k ? "rotate-180" : ""}`} />
              </button>
              {open === k && <p className="px-5 pb-5 text-[15.5px] leading-[24px] text-cm-text">{f.a}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
