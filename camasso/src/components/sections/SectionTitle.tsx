import type { ReactNode } from "react";

/** Título padrão das seções: parte em destaque (verde) + parte em cinza, alinhado à margem do conteúdo.
 *  Com `description`, o texto aparece abaixo do título, ocupando a largura do conteúdo. */
export function SectionTitle({
  lead,
  rest,
  description,
  aside,
  center = false,
  big = false,
  className = "",
}: {
  lead: string;
  rest?: string;
  description?: string;
  aside?: ReactNode;
  center?: boolean;
  big?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={`cm-container mb-8 lg:mb-10 lg:flex lg:items-center lg:justify-between lg:gap-10 ${center ? "text-center" : ""}`}>
      <div className={center ? "mx-auto" : "lg:min-w-0 lg:flex-1"}>
      <h2
        className={`font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark/55 ${big ? "text-[36px] sm:text-[48px] lg:text-[60px]" : "text-[26px] leading-[1.15] sm:text-[32px] lg:text-[40px]"} ${className}`}
      >
        <span className="text-cm-green-dark">{lead}</span>{rest ? ` ${rest}` : ""}
      </h2>
      {description && (
        <p className={`mt-4 text-pretty text-[15px] leading-[23px] text-cm-text lg:mt-5 ${center ? "mx-auto lg:max-w-[640px]" : "lg:max-w-[50%]"} lg:text-[16px] lg:leading-[25px]`}>{description}</p>
      )}
      </div>
      {aside}
    </div>
  );
}
