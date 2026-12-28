import { Headset, MessagesSquare, Printer, ScrollText, Truck } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const STEPS = [
  { icon: MessagesSquare, title: "Conversa", text: "Entendemos a sua operação e o volume de que você precisa." },
  { icon: ScrollText, title: "Proposta", text: "Definimos equipamentos e insumos em um contrato de comodato." },
  { icon: Truck, title: "Instalação", text: "Entregamos, instalamos e configuramos tudo no seu local." },
  { icon: Printer, title: "Operação", text: "Você usa e recebe os insumos para não parar a rotina." },
  { icon: Headset, title: "Suporte", text: "Manutenção e suporte técnico no estado de São Paulo, com troca se preciso." },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="cm-section">
      <SectionTitle
        center
        lead="Como funciona."
        rest="Do primeiro contato ao suporte."
        description="Cinco etapas simples para você ter o equipamento funcionando e a Camasso cuidando do resto."
      />
      <div className="cm-container">
        <ol className="relative mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-5 lg:gap-4">
          {/* Linha que liga as etapas (desktop) */}
          <span aria-hidden className="pointer-events-none absolute left-[10%] right-[10%] top-[60px] hidden h-px bg-gradient-to-r from-cm-dark/10 via-[#0b7567]/60 to-cm-dark/10 lg:block" />
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--d" as string]: `${i * 110}ms` }}
              className="group relative flex items-center gap-5 lg:flex-col lg:gap-0 lg:text-center"
            >
              <span className="relative flex size-[96px] shrink-0 items-center justify-center rounded-full border border-cm-dark/10 bg-[#0b7567] text-white shadow-[0_12px_32px_rgba(1,42,39,0.2)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 lg:size-[120px]">
                <s.icon className="size-9 lg:size-11" strokeWidth={1.6} />
                <span className="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full bg-[#2bd47f] text-[14px] font-bold text-cm-footer lg:right-1 lg:top-1">
                  {i + 1}
                </span>
              </span>
              <span className="min-w-0 lg:mt-6">
                <strong className="block text-[20px] font-semibold text-cm-dark">{s.title}</strong>
                <span className="mt-1.5 block text-[15px] leading-[22px] text-cm-text lg:mx-auto lg:max-w-[220px]">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
