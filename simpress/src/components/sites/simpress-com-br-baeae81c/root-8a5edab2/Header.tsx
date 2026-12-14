"use client";

import { useState } from "react";
import { CloseIcon, MenuIcon, SearchIcon } from "../shared/icons";
import { NAV, S } from "./data";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50">
      <div className="hidden h-10 items-center justify-end bg-white px-10 text-[14px] leading-[21px] xl:flex">
        <a href="https://simpress.com.br/" className="text-sp-text">
          Simpress Shop
        </a>
      </div>
      <header className="bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-[91px] max-w-[1400px] items-center px-5 xl:px-10">
          <a href="#" className="flex shrink-0 items-center">
            <img
              src={`${S}/Logos-Simpress_Prancheta-1-5f50c803.webp`}
              alt="Outsourcing de equipamentos de TI é com a Simpress"
              className="h-[51px] w-[180px] xl:h-[77px] xl:w-[272px]"
            />
          </a>
          <nav className="ml-[70px] hidden flex-1 items-center gap-5 xl:flex">
            <ul className="flex gap-5">
              {NAV.map((n) => (
                <li key={n.label}>
                  <a
                    href={n.href}
                    className="flex h-[90px] items-center px-[14px] text-[17px] font-semibold leading-[25.5px] text-sp-indigo transition-colors hover:text-[#5d28ef]"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="ml-auto flex items-center gap-5">
              <a href="#" className="sp-grad inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold text-white">
                Já sou cliente
              </a>
              <button aria-label="Buscar" className="text-sp-indigo">
                <SearchIcon />
              </button>
            </div>
          </nav>
          <button
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="ml-auto text-sp-indigo xl:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {open && (
          <ul className="border-t border-black/5 bg-white px-5 pb-4 xl:hidden">
            {NAV.map((n) => (
              <li key={n.label}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-[17px] font-semibold text-sp-indigo">
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href="#" className="sp-grad inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold text-white">
                Já sou cliente
              </a>
            </li>
          </ul>
        )}
      </header>
    </div>
  );
}
