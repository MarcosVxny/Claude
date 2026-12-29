import { Download, Wrench } from "lucide-react";

/** Navbar do Suporte: duas páginas separadas (o que fazemos por você / drivers e utilitários). */
const TABS = [
  { key: "suporte", label: "O que fazemos por você", short: "O que fazemos", href: "/suporte/", icon: Wrench },
  { key: "drivers", label: "Drivers e utilitários", short: "Drivers", href: "/suporte/drivers/", icon: Download },
] as const;

export function SupportNav({ active }: { active: (typeof TABS)[number]["key"] }) {
  return (
    <nav aria-label="Suporte" className="flex justify-center">
      <div className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-black/[0.06] bg-white/80 p-1.5 shadow-[0_2px_14px_rgba(6,31,30,0.06)] backdrop-blur">
        {TABS.map((t) => {
          const on = t.key === active;
          const Icon = t.icon;
          return (
            <a
              key={t.key}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 text-[14.5px] font-semibold transition-colors sm:px-5 sm:text-[15.5px] ${on ? "bg-cm-green-dark text-white" : "text-cm-dark hover:bg-cm-green-dark/[0.07]"}`}
            >
              <Icon size={17} /> <span className="sm:hidden">{t.short}</span>
              <span className="hidden sm:inline">{t.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
