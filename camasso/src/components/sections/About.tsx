import { Building2, Globe2, ShieldCheck } from "lucide-react";
import { ABOUT } from "./data";

const CARDS = [
  { icon: Building2, label: "Estrutura própria em Barueri, SP" },
  { icon: Globe2, label: "Atendemos todo o território nacional" },
  { icon: ShieldCheck, label: "Certificados ISO 9001, 14001 e 45001" },
];

export function About() {
  const valores = ABOUT.pillars.find((p) => p.title === "Nossos valores");
  const missao = ABOUT.pillars.find((p) => p.title === "Missão");
  const visao = ABOUT.pillars.find((p) => p.title === "Visão");
  return (
    <section id="sobre" className="cm-section bg-cm-muted">
      <div className="cm-container grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div className="relative min-h-[280px] overflow-hidden rounded-[22px] sm:min-h-[360px] lg:min-h-[460px]">
          <img src={ABOUT.image} alt="Fachada da sede da Camasso em Barueri" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>

        <div>
          <h2 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:text-[40px]">
            <span className="text-cm-green-dark">Quem somos?</span> Inovação em cada detalhe da produção.
          </h2>
          <p className="mt-5 text-[17px] leading-[26px] text-cm-dark lg:text-[18px] lg:leading-[28px]">{ABOUT.text}</p>
          <p className="mt-4 text-[15px] leading-[24px] text-cm-text lg:text-[16px]">
            Desde {ABOUT.stats[0].big.replace("Desde ", "")} no mercado, produzimos mais de 10 mil produtos por mês. <strong className="font-semibold text-cm-dark">Missão:</strong>{" "}
            {missao?.text} <strong className="font-semibold text-cm-dark">Visão:</strong> {visao?.text} <strong className="font-semibold text-cm-dark">Valores:</strong>{" "}
            {valores?.text}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {CARDS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col gap-3 rounded-[18px] bg-white p-5 shadow-[0_2px_14px_rgba(6,31,30,0.05)]">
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
