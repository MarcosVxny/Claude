import { Building2, Globe2, ShieldCheck } from "lucide-react";
import { ABOUT } from "./data";

const CARDS = [
  { icon: Building2, label: "Estrutura própria em Barueri, SP" },
  { icon: Globe2, label: "Atendemos todo o território nacional" },
  { icon: ShieldCheck, label: "Certificados ISO 9001, 14001 e 45001" },
];

export function About() {
  return (
    <section id="sobre" className="cm-section bg-cm-muted">
      <div className="cm-container grid gap-8 lg:grid-cols-[1.08fr_1fr] lg:gap-12">
        <div data-reveal className="relative min-h-[260px] overflow-hidden rounded-[22px] sm:min-h-[340px] lg:min-h-[420px]">
          <img src={ABOUT.image} alt="Fachada da sede da Camasso em Barueri" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>

        <div data-reveal style={{ ["--d" as string]: "150ms" }} className="flex flex-col justify-between gap-6">
          <div>
            <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-green-dark sm:text-[32px] lg:text-[40px]">Quem somos?</h2>
            <p className="mt-4 text-[17px] leading-[26px] text-cm-dark lg:text-[18px] lg:leading-[28px]">{ABOUT.text}</p>
            <p className="mt-3 text-[15px] leading-[24px] text-cm-text lg:text-[16px]">
              Desde 2006 desenvolvemos e produzimos pulseiras, etiquetas e soluções de identificação, com fábrica própria e mais de 10 mil produtos por mês.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {CARDS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col justify-between gap-4 rounded-[18px] bg-white p-5 shadow-[0_2px_14px_rgba(6,31,30,0.05)] lg:min-h-[132px]">
                <span className="flex size-10 items-center justify-center rounded-full bg-cm-green-dark text-white">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className="text-[14px] font-medium leading-[20px] text-cm-dark">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
