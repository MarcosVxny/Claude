import type { ReactNode } from "react";

/** Título padrão das seções: parte em destaque (verde) + parte em cinza, alinhado à margem do conteúdo.
 *  Com `description`, o texto aparece abaixo do título, ocupando a largura do conteúdo. */
export function SectionTitle({
  lead,
  rest,
  description,
  aside,
  center = false,
  className = "",
}: {
  lead: string;
  rest?: string;
  description?: string;
  aside?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={`cm-container ${className.includes("!mb-0") ? "" : "mb-10 lg:mb-12"} lg:flex lg:items-center lg:justify-between lg:gap-10 ${center ? "text-center" : ""}`}>
      <div className={center ? "mx-auto" : "lg:min-w-0 lg:flex-1"}>
      <h2
        className={`font-semibold leading-[1.1] tracking-[-0.02em] text-cm-dark/55 text-[34px] sm:text-[44px] lg:text-[56px] ${className.replace("!mb-0", "")}`}
      >
        <span className="text-cm-green-dark">{lead}</span>{rest ? ` ${rest}` : ""}
      </h2>
      {description && (
        <p className={`cm-sub mt-4 text-pretty text-[17px] leading-[26px] text-cm-text lg:mt-5 ${center ? "mx-auto lg:max-w-[720px]" : "lg:max-w-[55%]"} lg:text-[19px] lg:leading-[29px]`}>{description}</p>
      )}
      </div>
      {aside}
    </div>
  );
}
