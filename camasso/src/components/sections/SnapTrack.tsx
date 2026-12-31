"use client";

import { useState, type ReactNode, type Ref } from "react";

/** Trilho com rolagem lateral e encaixe card a card. O encaixe só liga quando a pessoa mexe no trilho (mouse, toque ou
 *  teclado). Ligado desde o início, os cards ainda reduzidos pela animação de entrada faziam o navegador rolar o trilho
 *  sozinho ao abrir a página: dava tranco e o Google parava de medir o elemento principal (NO_LCP no PageSpeed). */
export function SnapTrack({ children, ref, onScroll }: { children: ReactNode; ref?: Ref<HTMLUListElement>; onScroll?: () => void }) {
  const [snap, setSnap] = useState(false);
  const on = () => setSnap(true);
  return (
    <ul
      ref={ref}
      onScroll={onScroll}
      onPointerEnter={on}
      onTouchStart={on}
      onFocus={on}
      className={`cm-container no-scrollbar flex ${snap ? "snap-x snap-mandatory" : ""} gap-4 overflow-x-auto overflow-y-hidden scroll-smooth pb-2 lg:gap-5`}
      style={{ scrollPaddingInline: "var(--cm-gx)" }}
    >
      {children}
    </ul>
  );
}
