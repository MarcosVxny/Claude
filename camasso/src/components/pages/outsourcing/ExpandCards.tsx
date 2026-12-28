"use client";

import { useState } from "react";
import { ArrowUpRight, Laptop, MonitorSmartphone, Presentation, Printer, ScanBarcode } from "lucide-react";

const ICONS = { printer: Printer, totem: MonitorSmartphone, pdv: ScanBarcode, tela: Presentation, notebook: Laptop };

export type ExpandItem = { icon: keyof typeof ICONS; name: string; short?: string; text: string; image: string; href: string };

/** Cards que se abrem e recolhem (o mesmo movimento dos cards de outsourcing da home).
 *  No desktop o card ativo se expande e os outros mostram só o nome na vertical; no celular, todos abertos em coluna. */
export function ExpandCards({ items }: { items: ExpandItem[] }) {
  const [a, setA] = useState(0);
  return (
    <ul className="flex flex-col gap-3 lg:h-[440px] lg:flex-row">
      {items.map((it, k) => {
        const on = k === a;
        const Icon = ICONS[it.icon];
        return (
          <li
            key={it.name}
            onMouseEnter={() => setA(k)}
            className={`group relative h-[240px] overflow-hidden rounded-[24px] bg-[#0b3a35] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:h-auto ${on ? "lg:flex-[5]" : "lg:flex-1"}`}
          >
            <div data-reveal="card" style={{ ["--d" as string]: `${k * 90}ms` }} className="absolute inset-0">
            <a href={it.href} onFocus={() => setA(k)} className="absolute inset-0 block outline-none">
              <img src={it.image} alt="" loading="lazy" className={`absolute inset-0 size-full object-cover object-[70%_center] transition-[opacity,filter] duration-700 ${on ? "opacity-100" : "lg:opacity-45 lg:grayscale-[40%]"}`} />
              <span aria-hidden className={`absolute inset-0 bg-gradient-to-t from-[#061f1e]/90 via-[#061f1e]/25 to-transparent transition-opacity duration-500 ${on ? "" : "lg:bg-[#061f1e]/55"}`} />
              {/* Recolhido: nome na vertical */}
              <span className={`absolute inset-0 hidden items-center justify-center gap-3 transition-opacity duration-300 lg:flex lg:flex-col ${on ? "lg:opacity-0" : "lg:opacity-100"}`}>
                <Icon size={22} className="text-cm-green" />
                <span className="rotate-180 text-[17px] font-semibold tracking-[-0.01em] text-white [writing-mode:vertical-rl]">{it.short ?? it.name}</span>
              </span>
              {/* Aberto: ícone, título, texto e seta */}
              <span className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white transition-opacity duration-500 lg:p-8 ${on ? "lg:opacity-100 lg:delay-150" : "lg:opacity-0"}`}>
                <span className="min-w-0">
                  <span className="mb-3 flex size-11 items-center justify-center rounded-[12px] bg-cm-green text-cm-footer">
                    <Icon size={22} />
                  </span>
                  <strong className="block text-[21px] font-semibold leading-[26px] lg:text-[28px] lg:leading-[32px]">{it.name}</strong>
                  <span className="mt-1.5 block text-[14.5px] leading-[21px] text-white/85 lg:max-w-[440px] lg:text-[16px] lg:leading-[24px]">{it.text}</span>
                </span>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-cm-dark transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={20} />
                </span>
              </span>
            </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
