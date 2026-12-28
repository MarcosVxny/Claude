import { SustainCycle } from "./SustainCycle";

/** Sustentabilidade com o ciclo animado (aprovado na página de Outsourcing). A mesma em todas as páginas que falam do tema. */
export function SustainSection({ className = "py-[clamp(64px,8vw,120px)]" }: { className?: string }) {
  return (
    <section className={className}>
      <div className="cm-container text-center" data-reveal>
        <h2 className="mx-auto max-w-[900px] text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.025em] text-cm-dark sm:text-[38px] lg:text-[45px]">
          Eficiência que também <span className="text-cm-green-dark">reduz desperdício</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[680px] text-pretty text-[17px] leading-[27px] text-cm-text">
          Menos troca de equipamento, menos insumo desperdiçado e mais controle sobre o impacto. Operação certificada ISO 14001.
        </p>
      </div>
      <SustainCycle />
    </section>
  );
}
