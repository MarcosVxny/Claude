import { Building2, Globe2, ShieldCheck } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { ABOUT, CERTS } from "./data";

const AUTHORITY = [
  { icon: Building2, label: "Estrutura própria em Barueri, SP", tone: "bg-[#d9f5e3] text-[#0a6b34]" },
  { icon: Globe2, label: "Atendimento em todo o território nacional", tone: "bg-[#dbe8fb] text-[#1f4f95]" },
  { icon: ShieldCheck, label: "Gestão certificada ISO 9001, 14001 e 45001", tone: "bg-[#fff0b8] text-[#7a5a00]" },
];

const VALUES = ABOUT.pillars.find((p) => p.title === "Valores")?.text.replace(/\.$/, "").split(/,\s*|\s+e\s+/) ?? [];
const VALUE_TONES = ["bg-[#d9f5e3]", "bg-[#dbe8fb]", "bg-[#fff0b8]", "bg-[#e6dcfa]", "bg-[#ffe0d6]", "bg-[#d4f3ee]", "bg-[#fbe0ee]"];

const CARDS = [
  { big: ABOUT.stats[0].big, title: ABOUT.stats[0].small, tone: "bg-[#d9f5e3]", ink: "text-[#0a6b34]" },
  { big: ABOUT.stats[1].big, title: ABOUT.stats[1].small, tone: "bg-[#dbe8fb]", ink: "text-[#1f4f95]" },
  { title: "Missão", text: ABOUT.pillars[1].text, tone: "bg-[#fff0b8]", ink: "text-[#7a5a00]" },
  { title: "Visão", text: ABOUT.pillars[2].text, tone: "bg-[#e6dcfa]", ink: "text-[#4b2f93]" },
];

export function About() {
  return (
    <section id="sobre" className="cm-section bg-cm-muted">
      <SectionTitle lead="Camasso." rest="Inovação em cada detalhe da produção." />
      <div className="cm-container grid gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="relative min-h-[280px] overflow-hidden rounded-[22px] sm:min-h-[360px] lg:min-h-[480px]">
          <img src={ABOUT.image} alt="Fachada da sede da Camasso em Barueri" loading="lazy" className="absolute inset-0 size-full object-cover" />
        </div>
        <div className="flex flex-col gap-7 rounded-[22px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.05)] lg:p-10">
          <p className="text-[19px] leading-[28px] tracking-[-0.01em] text-cm-dark sm:text-[22px] sm:leading-[32px]">{ABOUT.text}</p>

          <ul className="flex flex-col gap-2.5">
            {AUTHORITY.map(({ icon: Icon, label, tone }) => (
              <li key={label} className="flex items-center gap-3">
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${tone}`}>
                  <Icon size={18} strokeWidth={2} />
                </span>
                <span className="text-[15px] font-medium text-cm-dark sm:text-[16px]">{label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-cm-text/70">Nossos valores</p>
            <div className="flex flex-wrap gap-2">
              {VALUES.map((v, i) => (
                <span key={v} className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium text-cm-dark ${VALUE_TONES[i % VALUE_TONES.length]}`}>
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 border-t border-cm-dark/10 pt-5">
            {CERTS.map((c) => (
              <img key={c.code} src={c.img} alt={c.code} loading="lazy" className="h-12 w-auto object-contain sm:h-14" />
            ))}
          </div>
        </div>
      </div>

      <div className="cm-container mt-4 grid gap-4 sm:grid-cols-2 lg:mt-6 xl:grid-cols-4">
        {CARDS.map((c) => (
          <div key={c.title} className={`rounded-[22px] p-7 ${c.tone}`}>
            {c.big ? (
              <>
                <p className={`text-[34px] font-semibold leading-none tracking-[-0.03em] xl:text-[40px] ${c.ink}`}>{c.big}</p>
                <p className="mt-2 text-[15px] text-cm-dark/75">{c.title}</p>
              </>
            ) : (
              <>
                <h3 className={`mb-2 text-[20px] font-semibold tracking-[-0.02em] ${c.ink}`}>{c.title}</h3>
                <p className="text-[15px] leading-[22px] text-cm-dark/80">{c.text}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
