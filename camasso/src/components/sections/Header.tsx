"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { LINKS, NAV, WA_DEFAULT } from "./data";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 shadow-[0_4px_24px_rgba(6,31,30,0.08)]">
      <header className="bg-white/[0.96] backdrop-blur-[8px]">
        <div className="cm-container flex h-[76px] items-center">
          <a href="/" className="flex shrink-0 items-center" aria-label="Camasso, página inicial">
            <img src="/img/brand/logo-camasso.png" alt="Camasso" className="h-[34px] w-auto xl:h-[40px]" />
          </a>
          <nav className="ml-auto hidden items-center gap-8 xl:flex" aria-label="Principal">
            <ul className="flex gap-7">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="flex h-[76px] items-center border-b-2 border-transparent pt-[2px] text-[15px] font-medium leading-none text-cm-dark transition-colors hover:border-cm-green"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={LINKS.areaCliente}
              className="text-[15px] font-medium text-cm-dark underline decoration-cm-green decoration-2 underline-offset-[6px] transition-opacity hover:opacity-70"
            >
              Área do cliente
            </a>
            <a href={WA_DEFAULT} className="cm-btn cm-btn-primary !min-h-[44px] !px-[22px] !py-[13px]">
              Falar no WhatsApp
            </a>
          </nav>
          <button
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="ml-auto text-cm-dark xl:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {open && (
          <div className="border-t border-black/5 bg-white px-[15px] pb-5 sm:px-[30px] xl:hidden">
            <ul>
              {NAV.map((n) => (
                <li key={n.label}>
                  <a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-[18px] font-medium text-cm-dark">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={LINKS.areaCliente} className="block py-3 text-[18px] font-medium text-cm-dark">
                  Área do cliente
                </a>
              </li>
            </ul>
            <a href={WA_DEFAULT} className="cm-btn cm-btn-primary mt-3 w-full">
              Falar no WhatsApp
            </a>
          </div>
        )}
      </header>
    </div>
  );
}
