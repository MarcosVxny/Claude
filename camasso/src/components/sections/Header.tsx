"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ChevronDown } from "lucide-react";
import { LINKS, NAV, WA_DEFAULT } from "./data";

const CONTACT_SUB = [
  { label: "Suporte", href: "/suporte/" },
  { label: "Área do cliente", href: LINKS.areaCliente },
  { label: "Trabalhe conosco", href: LINKS.trabalheConosco },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // No topo: fundo transparente sobre o vídeo, com texto claro. Ao rolar: vidro branco translúcido.
  const light = !scrolled && !open;
  const ink = light ? "text-white" : "text-cm-dark";
  const hh = scrolled ? "h-[60px]" : "h-[76px]";
  return (
    <div className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ${scrolled ? "px-[clamp(15px,4.1vw,78px)] pt-3" : ""}`}>
      <header
        className={`mx-auto transition-[background-color,box-shadow,backdrop-filter,max-width,border-radius] duration-500 ${
          scrolled ? `max-w-[1180px] ${open ? "rounded-[28px]" : "rounded-full"}` : "max-w-full"
        } ${
          light
            ? "bg-transparent"
            : "bg-white/75 shadow-[0_8px_30px_rgba(6,31,30,0.14)] backdrop-blur-xl backdrop-saturate-150"
        } ${open ? "!bg-white" : ""}`}
      >
        <div className={`cm-container flex ${hh} items-center transition-[height] duration-500 ${scrolled ? "!px-6" : ""}`}>
          <a href="/" className="flex shrink-0 items-center" aria-label="Camasso, página inicial">
            <img src="/img/brand/logo-camasso.png" alt="Camasso" className={`h-[34px] w-auto transition-[filter] duration-300 xl:h-[40px] ${light ? "brightness-0 invert" : ""}`} />
          </a>
          <nav className="ml-auto hidden items-center gap-8 xl:flex" aria-label="Principal">
            <ul className="flex gap-7">
              {NAV.map((n) =>
                n.label === "Contato" ? (
                  <li key={n.label} className="group relative">
                    <a
                      href={n.href}
                      className={`flex ${hh} items-center gap-1 border-b-2 border-transparent pt-[2px] text-[15px] font-medium leading-none ${ink} transition-colors group-hover:border-cm-green group-focus-within:border-cm-green`}
                    >
                      {n.label}
                      <ChevronDown size={14} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                    </a>
                    <ul className="invisible absolute right-0 top-full min-w-[220px] translate-y-1 rounded-b-xl border border-black/5 bg-white py-2 opacity-0 shadow-[0_12px_32px_rgba(6,31,30,0.14)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      {CONTACT_SUB.map((s) => (
                        <li key={s.label}>
                          <a href={s.href} className="block px-5 py-2.5 text-[15px] font-medium text-cm-dark transition-colors hover:bg-cm-muted hover:text-cm-green-dark">
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={n.label}>
                    <a
                      href={n.href}
                      className={`flex ${hh} items-center border-b-2 border-transparent pt-[2px] text-[15px] font-medium leading-none ${ink} transition-colors hover:border-cm-green`}
                    >
                      {n.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
            <a href={WA_DEFAULT} className="cm-btn cm-btn-primary !min-h-[44px] !px-[22px] !py-[13px]">
              Falar no WhatsApp
            </a>
          </nav>
          <button
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className={`ml-auto ${ink} xl:hidden`}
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
              <li className="mt-1 border-t border-black/5 pt-2">
                {CONTACT_SUB.map((s) => (
                  <a key={s.label} href={s.href} className="block py-2 pl-4 text-[16px] font-medium text-cm-dark/80">
                    {s.label}
                  </a>
                ))}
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
