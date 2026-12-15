"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Carrossel no estilo "cards da Apple": título à esquerda (parte em destaque + parte em cinza),
 * trilho com rolagem lateral e encaixe card a card, último card cortado na borda, setas embaixo.
 * Os filhos devem ser <li> com a classe CARD_W.
 */
export const CARD_W = "w-[78vw] shrink-0 snap-start sm:w-[340px] lg:w-[400px] 2xl:w-[calc((100%-3*20px)/4.25)]";

export function AppleCarousel({
  id,
  bg,
  lead,
  rest,
  children,
}: {
  id?: string;
  bg: string;
  lead: string;
  rest: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section id={id} className={`cm-section ${bg} !pb-[70px]`}>
      <div className="cm-container">
        <h2 className="mb-8 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-cm-dark/55 sm:text-[32px] lg:mb-10 lg:text-[40px]">
          <span className="text-cm-green-dark">{lead}</span> {rest}
        </h2>
      </div>
      <ul
        ref={track}
        onScroll={update}
        className="cm-container no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 lg:gap-5"
        style={{ scrollPaddingInline: "clamp(15px, 4.1vw, 78px)" }}
      >
        {children}
      </ul>
      <div className="cm-container mt-6 hidden justify-end gap-3 lg:flex">
        <button aria-label="Anterior" onClick={() => move(-1)} disabled={edge.start} className="cm-arrow disabled:opacity-35">
          <ChevronLeft size={18} />
        </button>
        <button aria-label="Próximo" onClick={() => move(1)} disabled={edge.end} className="cm-arrow disabled:opacity-35">
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
