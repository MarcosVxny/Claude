/** Título padrão das seções: parte em destaque (verde) + parte em cinza, alinhado à margem do conteúdo. */
export function SectionTitle({ lead, rest, className = "" }: { lead: string; rest: string; className?: string }) {
  return (
    <div className="cm-container">
      <h2
        className={`mb-8 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:mb-10 lg:text-[40px] ${className}`}
      >
        <span className="text-cm-green-dark">{lead}</span> {rest}
      </h2>
    </div>
  );
}
