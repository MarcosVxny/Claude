"use client";

import { useState, type ReactNode } from "react";
import { FaqList } from "./FaqList";

/** "Especificações do produto": abas Descrição completa e FAQ. */
export function ProductTabs({ description, faq }: { description: ReactNode; faq: { q: string; a: string }[] }) {
  const [tab, setTab] = useState<"d" | "f">("d");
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
      {/* as duas abas ficam no HTML (o Google lê), só uma aparece */}
      <div className="mt-8" hidden={tab !== "d"}>{description}</div>
      <div className="mt-6" hidden={tab !== "f"}><FaqList items={faq} /></div>
    </div>
  );
}
