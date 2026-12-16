import { Building2, Eye, Globe2, ShieldCheck, Target } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { ABOUT, CERTS } from "./data";

const AUTHORITY = [
  { icon: Building2, label: "Nossa estrutura própria em Barueri, SP" },
  { icon: Globe2, label: "Atendemos todo o território nacional" },
  { icon: ShieldCheck, label: "Somos certificados ISO 9001, 14001 e 45001" },
];

const valores = ABOUT.pillars.find((p) => p.title === "Nossos valores");

const CARDS = [
  { big: ABOUT.stats[0].big, title: ABOUT.stats[0].small },
  { big: ABOUT.stats[1].big, title: ABOUT.stats[1].small },
  { icon: Target, title: "Missão", text: ABOUT.pillars[1].text },
  { icon: Eye, title: "Visão", text: ABOUT.pillars[2].text },
];

export function About() {
  return (
    <section id="sobre" className="cm-section bg-cm-muted">
      <SectionTitle lead="Camasso." rest="Inovação em cada detalhe da produção." />
      <div className="cm-container grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative min-h-[280px] overflow-hidden rounded-[22px] sm:min-h-[360px] lg:min-h-[520px]">
          <img src={ABOUT.image} alt="Fachada da sede da Camasso em Barueri" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>

        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark sm:text-[32px] lg:text-[40px]">{ABOUT.text}</p>
            {valores && (
              <p className="mt-5 max-w-[620px] text-[16px] leading-[24px] text-cm-text">
                <strong className="font-semibold text-cm-dark">{valores.title}:</strong> {valores.text}
              </p>
            )}
          </div>

          <div>
            <ul className="grid gap-5 border-t border-cm-dark/10 pt-6 sm:grid-cols-3">
              {AUTHORITY.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-start gap-3 sm:flex-col sm:gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cm-green-dark text-white">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="text-[15px] font-medium leading-[21px] text-cm-dark">{label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-4">
              {CERTS.map((c) => (
                <img key={c.code} src={c.img} alt={c.code} loading="lazy" className="h-12 w-auto object-contain sm:h-14" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="cm-container mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {CARDS.map((c) => (
          <div key={c.title} className="rounded-[22px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.05)]">
            {"big" in c ? (
              <>
                <p className="text-[34px] font-semibold leading-none tracking-[-0.03em] text-cm-green-dark xl:text-[40px]">{c.big}</p>
                <p className="mt-2 text-[15px] text-cm-text">{c.title}</p>
              </>
            ) : (
              <>
                <div className="mb-3 flex items-center gap-2.5">
                  <c.icon size={20} strokeWidth={1.8} className="text-cm-green-dark" />
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-cm-dark">{c.title}</h3>
                </div>
                <p className="text-[15px] leading-[22px] text-cm-text">{c.text}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
