import { ArrowRight, Building2, CalendarCheck, Download, MapPin, PackageCheck, Wrench, Cog } from "lucide-react";
import { OutsourcingAnimation } from "@/components/sections/OutsourcingAnimation";
import { CtaBand } from "../CtaBand";
import { CoverageMap } from "./CoverageMap";
import { SupportNav } from "./SupportNav";

/* -------------------------------------------------------------------------------------------------
 * Suporte · O que fazemos por você (v137). Abertura branca centralizada, mapa de SP com a Camasso em
 * Barueri e linhas para todo o estado, a animação do técnico (a mesma da home), serviços e formulário.
 * Drivers ficam em outra página (/suporte/drivers/), ligadas pela navbar do Suporte.
 * ----------------------------------------------------------------------------------------------- */

const H2 = "text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[40px] lg:text-[48px]";
const SUB = "mx-auto mt-4 max-w-[720px] text-pretty text-[17px] leading-[27px] text-cm-text lg:text-[19px] lg:leading-[30px]";

const FACTS = [
  { icon: Building2, title: "Saímos de Barueri (SP)", text: "Nossa base técnica fica na Grande São Paulo." },
  { icon: MapPin, title: "Capital, interior e litoral", text: "Atendemos empresas em todo o estado de São Paulo." },
  { icon: Wrench, title: "No local ou à distância", text: "O técnico vai até você ou resolve remotamente, quando dá." },
];

const SERVICES = [
  { icon: CalendarCheck, title: "Manutenção preventiva", text: "Revisões programadas para o equipamento não parar a sua operação." },
  { icon: Wrench, title: "Manutenção corretiva", text: "Consertamos e, se preciso, trocamos o equipamento." },
  { icon: Cog, title: "Troca de peças", text: "Peças substituídas pela nossa equipe técnica, sem você procurar fornecedor." },
  { icon: MapPin, title: "Atendimento no local", text: "O técnico da Camasso vai até a sua empresa, em todo o estado de São Paulo." },
  { icon: PackageCheck, title: "Reposição de insumos", text: "Etiquetas, pulseiras e ribbons chegam antes de faltar." },
  { icon: Download, title: "Drivers e utilitários", text: "Drivers, firmware e programas das impressoras para baixar.", href: "/suporte/drivers/" },
];

export function SupportPage() {
  return (
    <>
      {/* 1. Abertura: navbar do Suporte e a promessa */}
      <section className="pb-[clamp(32px,4vw,56px)] pt-[118px] text-center lg:pt-[140px]">
        <div className="cm-container">
          <div data-reveal>
            <SupportNav active="suporte" />
          </div>
          <p data-reveal style={{ ["--d" as string]: "60ms" }} className="mt-10 text-[15px] font-semibold uppercase tracking-[0.18em] text-cm-green-dark lg:mt-14">
            Suporte técnico
          </p>
          <h1 data-reveal style={{ ["--d" as string]: "120ms" }} className="mx-auto mt-4 max-w-[980px] text-balance text-[38px] font-semibold leading-[1.04] tracking-[-0.03em] text-cm-dark sm:text-[54px] lg:text-[64px]">
            Suporte técnico em todo o estado de São Paulo. <span className="text-cm-green-dark">Nós vamos até você.</span>
          </h1>
          <p data-reveal style={{ ["--d" as string]: "180ms" }} className={SUB}>
            Impressoras, totens, PDVs, telas e notebooks da Camasso com manutenção preventiva e corretiva. Saímos de Barueri e chegamos à sua empresa, da capital ao interior e ao litoral.
          </p>
        </div>
      </section>

      {/* 2. Mapa: Barueri no centro da cobertura, linhas para todo o estado */}
      <section className="pb-[clamp(56px,7vw,104px)] text-center">
        <div className="cm-container">
          <h2 data-reveal className={H2}>
            Estamos em Barueri. <span className="text-cm-green-dark">Atendemos o estado inteiro.</span>
          </h2>
          <div data-reveal style={{ ["--d" as string]: "80ms" }} className="mx-auto mt-10 max-w-[1120px] rounded-[28px] border border-white/70 bg-white/60 px-[clamp(12px,3vw,48px)] py-[clamp(24px,4vw,56px)] shadow-[0_2px_14px_rgba(6,31,30,0.06)] backdrop-blur lg:mt-14">
            <CoverageMap />
          </div>
          <ul className="mx-auto mt-6 grid max-w-[1120px] gap-4 text-left sm:grid-cols-3 lg:mt-8">
            {FACTS.map((f, i) => (
              <li key={f.title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }} className="rounded-[22px] bg-white p-6 shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
                <f.icon size={26} className="text-cm-green-dark" />
                <h3 className="mt-4 text-[19px] font-semibold text-cm-dark">{f.title}</h3>
                <p className="mt-1.5 text-[15.5px] leading-[24px] text-cm-text">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. A animação da home: o técnico chega e faz a manutenção */}
      <OutsourcingAnimation
        id="atendimento"
        lead="Nós vamos até você"
        description="O técnico da Camasso chega à sua empresa e faz a manutenção de impressoras, totens, PDVs e telas, no estado de São Paulo."
      />

      {/* 4. O que fazemos por você */}
      <section className="cm-section text-center">
        <div className="cm-container">
          <h2 data-reveal className={H2}>
            O que fazemos <span className="text-cm-green-dark">por você</span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "80ms" }} className={SUB}>
            Um só responsável pelo equipamento, do primeiro dia de uso à manutenção.
          </p>
          <ul className="mt-10 grid gap-4 text-left sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.title} data-reveal style={{ ["--d" as string]: `${(i % 3) * 70}ms` }} className="flex flex-col rounded-[22px] bg-white p-7 shadow-[0_2px_14px_rgba(6,31,30,0.06)]">
                <s.icon size={28} className="text-cm-green-dark" />
                <h3 className="mt-5 text-[20px] font-semibold text-cm-dark">{s.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[24px] text-cm-text">{s.text}</p>
                {s.href && (
                  <div className="mt-auto pt-5">
                    <a href={s.href} className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cm-green-dark/30 px-4 text-[14px] font-semibold text-cm-green-dark transition-colors hover:bg-cm-green-dark hover:text-white">
                      Ver drivers <ArrowRight size={16} />
                    </a>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Precisa de suporte técnico?" text="Conte qual é o equipamento e o que está acontecendo. A nossa equipe técnica retorna o contato." origem="suporte" />
    </>
  );
}
