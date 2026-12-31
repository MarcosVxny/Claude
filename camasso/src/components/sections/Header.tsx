"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { LINKS } from "./data";
import { MENU, type MenuLink } from "@/lib/catalog";

const CONTACT_SUB: MenuLink[] = [
  { label: "Suporte", href: LINKS.suporte },
  { label: "Área do cliente", href: LINKS.areaCliente, external: true },
  { label: "Entrar em contato", href: "#contato" },
];

const ext = (l: MenuLink) => (l.external ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Header() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const home = usePathname() === "/";
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // Links "#contato" levam ao formulário da página; se a página não tiver formulário, abrem o da home.
  useEffect(() => {
    const go = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href="#contato"]');
      if (a && !document.getElementById("contato")) {
        e.preventDefault();
        location.href = "/#contato";
      }
    };
    document.addEventListener("click", go);
    return () => document.removeEventListener("click", go);
  }, []);
  // Na home, no topo: transparente sobre o vídeo (texto claro). Ao rolar, e nas outras páginas: pílula de vidro branco.
  const compact = scrolled || !home;
  const light = home && !scrolled && !open;
  const ink = light ? "text-white" : "text-cm-dark";
  const hh = compact ? "h-[60px]" : "h-[76px]";
  const itemCls = `flex ${hh} items-center gap-1 border-b-2 border-transparent pt-[2px] text-[14.5px] font-medium leading-none ${ink} transition-colors group-hover:border-cm-green group-focus-within:border-cm-green`;
  const panelCls =
    "invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-1 rounded-[20px] border border-black/5 bg-white p-3 opacity-0 shadow-[0_18px_48px_rgba(6,31,30,0.18)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100";
  const linkCls = "flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-[14.5px] font-medium text-cm-dark transition-colors hover:bg-cm-muted hover:text-cm-green-dark";

  return (
    <div className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ${compact ? "px-[clamp(15px,4.1vw,78px)] pt-3" : ""}`}>
      <header
        className={`mx-auto transition-[background-color,box-shadow,backdrop-filter,max-width,border-radius] duration-500 ${
          compact ? `max-w-[1180px] ${open ? "rounded-[28px]" : "rounded-full"}` : "max-w-full"
        } ${light ? "bg-transparent" : "bg-white/80 shadow-[0_8px_30px_rgba(6,31,30,0.14)] backdrop-blur-md"} ${open ? "!bg-white" : ""}`}
      >
        <div className={`cm-container flex ${hh} items-center transition-[height] duration-500 ${compact ? "!px-6" : ""}`}>
          <a href="/" className="flex shrink-0 items-center" aria-label="Camasso, página inicial">
            <img src="/img/brand/logo-camasso.png" alt="Camasso" width={409} height={157} className={`h-[34px] w-auto transition-[filter] duration-300 xl:h-[38px] ${light ? "brightness-0 invert" : ""}`} />
          </a>
          <nav className="ml-auto hidden items-center gap-5 xl:flex" aria-label="Principal">
            <ul className="flex gap-[22px]">
              {MENU.map((g) => (
                <li key={g.label} className="group relative">
                  {g.href ? (
                    <a href={g.href} className={itemCls}>
                      {g.label}
                      <ChevronDown size={13} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                    </a>
                  ) : (
                    <button type="button" aria-haspopup="true" className={itemCls}>
                      {g.label}
                      <ChevronDown size={13} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                    </button>
                  )}
                  <div className={`${panelCls} ${g.cols.length > 1 ? "w-[520px]" : "w-[300px]"}`}>
                    <div className={`grid gap-x-2 ${g.cols.length > 1 ? "grid-cols-2" : ""}`}>
                      {g.cols.map((c, i) => (
                        <ul key={i}>
                          {c.links.map((l) => (
                            <li key={l.label}>
                              <a href={l.href} {...ext(l)} className={linkCls}>
                                                                <span>
                                  {l.label}
                                  {l.text && <span className="mt-0.5 block text-[13px] font-normal leading-[18px] text-cm-text">{l.text}</span>}
                                </span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                    {g.footer && (
                      <a href={g.footer.href} className="mt-2 block rounded-[12px] bg-cm-muted px-3 py-2.5 text-[14px] font-semibold text-cm-green-dark hover:bg-[#e8f1ed]">
                        {g.footer.label} →
                      </a>
                    )}
                  </div>
                </li>
              ))}
              <li className="group relative">
                <a href="/#contato" className={itemCls}>
                  Contato
                  <ChevronDown size={13} className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </a>
                <div className={`${panelCls} !left-auto right-0 w-[240px] !translate-x-0`}>
                  <ul>
                    {CONTACT_SUB.map((s) => (
                      <li key={s.label}>
                        <a href={s.href} {...ext(s)} className={linkCls}>
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
            <a href="#contato" className="cm-btn cm-btn-primary !min-h-[44px] !px-[20px] !py-[13px] !text-[14.5px]">
              Entrar em contato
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
          <div className="max-h-[calc(100svh-90px)] overflow-y-auto border-t border-black/5 bg-white px-[15px] pb-5 sm:px-[30px] xl:hidden">
            <ul>
              {[...MENU, { label: "Contato", href: "/#contato", cols: [{ links: CONTACT_SUB }] }].map((g) => (
                <li key={g.label} className="border-b border-black/5">
                  <button
                    type="button"
                    aria-expanded={openGroup === g.label}
                    onClick={() => setOpenGroup((v) => (v === g.label ? null : g.label))}
                    className="flex w-full items-center justify-between py-3.5 text-left text-[18px] font-medium text-cm-dark"
                  >
                    {g.label}
                    <ChevronDown size={18} className={`transition-transform ${openGroup === g.label ? "rotate-180" : ""}`} />
                  </button>
                  {openGroup === g.label && (
                    <div className="pb-3 pl-3">
                      {g.cols.flatMap((c) => c.links).map((l) => (
                        <a key={l.label} href={l.href} {...ext(l)} onClick={() => setOpen(false)} className="block py-2 text-[16px] font-medium text-cm-dark/80">
                          {l.label}
                        </a>
                      ))}
                      {"footer" in g && g.footer && (
                        <a href={g.footer.href} onClick={() => setOpen(false)} className="block py-2 text-[16px] font-semibold text-cm-green-dark">
                          {g.footer.label}
                        </a>
                      )}
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <a href="#contato" onClick={() => setOpen(false)} className="cm-btn cm-btn-primary mt-4 w-full">
              Entrar em contato
            </a>
          </div>
        )}
      </header>
    </div>
  );
}
