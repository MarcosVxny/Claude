"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon, SearchIcon } from "../shared/icons";
import { NAV, S } from "./data";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 shadow-[0_4px_24px_rgba(6,30,51,0.08)]">
      <div className="hidden h-9 items-center justify-end bg-sp-muted px-[30px] text-[13px] leading-[21px] xl:flex">
        <a href="https://simpress.com.br/" className="text-sp-text transition-colors hover:text-sp-dark">
          Simpress Shop
        </a>
      </div>
      <header className="bg-white/[0.96] backdrop-blur-[8px]">
        <div className="sp-container flex h-[76px] items-center">
          <a href="#" className="flex shrink-0 items-center">
            <img
              src={`${S}/Logos-Simpress_Prancheta-1-5f50c803.webp`}
              alt="Outsourcing de equipamentos de TI é com a Simpress"
              className="h-[40px] w-auto xl:h-[48px]"
            />
          </a>
          <nav className="ml-[56px] hidden flex-1 items-center gap-7 xl:flex">
            <ul className="flex gap-7">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="flex h-[76px] items-center border-b-2 border-transparent pt-[2px] text-[15px] leading-none text-sp-dark transition-colors hover:border-sp-green"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="ml-auto flex items-center gap-4">
              <a href="#" className="sp-btn sp-grad px-[22px] py-[14px] text-[15px]">
                Já sou cliente
              </a>
              <button aria-label="Buscar" className="text-sp-dark">
                <SearchIcon />
              </button>
            </div>
          </nav>
          <button
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="ml-auto text-sp-dark xl:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {open && (
          <ul className="border-t border-black/5 bg-white px-[15px] pb-4 sm:px-[30px] xl:hidden">
            {NAV.map((n) => (
              <li key={n.label}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-[18px] font-medium text-sp-dark">
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href="#" className="sp-btn sp-grad px-[22px] py-[14px] text-[15px]">
                Já sou cliente
              </a>
            </li>
          </ul>
        )}
      </header>
    </div>
  );
}
