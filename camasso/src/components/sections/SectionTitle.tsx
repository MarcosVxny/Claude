/** Título padrão das seções: parte em destaque (verde) + parte em cinza, alinhado à margem do conteúdo.
 *  Com `description`, o texto aparece à direita do título, separado por uma linha vertical. */
export function SectionTitle({
  lead,
  rest,
  description,
  className = "",
}: {
  lead: string;
  rest: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`cm-container mb-8 lg:mb-10 ${description ? "lg:flex lg:items-center lg:gap-8" : ""}`}>
      <h2
        className={`text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:text-[40px] ${description ? "lg:shrink-0" : ""} ${className}`}
      >
        <span className="text-cm-green-dark">{lead}</span> {rest}
      </h2>
      {description && (
        <>
          <span aria-hidden className="hidden h-14 w-px shrink-0 bg-cm-dark/20 lg:block" />
          <p className="mt-4 max-w-[760px] text-[16px] leading-[24px] text-cm-text lg:mt-0 lg:text-[17px] lg:leading-[26px]">{description}</p>
        </>
      )}
    </div>
  );
}
