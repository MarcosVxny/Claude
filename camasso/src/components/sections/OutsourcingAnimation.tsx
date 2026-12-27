"use client";

import { useEffect, useRef } from "react";
import { SectionTitle } from "./SectionTitle";
import "./manutencao.css";

/** Animação 3D do Outsourcing (loop de 15s): o carro da Camasso chega à empresa e o técnico faz a manutenção
 *  de impressora, totem, PDV e tela. A cena (three.js) fica em /outsourcing/manutencao.js; só é carregada quando
 *  a seção está perto da tela e pausa quando sai dela. */
export function OutsourcingAnimation() {
  const root = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const card = box.current;
    if (!el || !card) return;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const s = document.createElement("script");
      s.src = "/outsourcing/manutencao.js";
      s.async = true;
      document.body.appendChild(s);
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load();
          near.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(el);
    // Pausa a cena quando o card não está visível
    const vis = new IntersectionObserver(([e]) => {
      (window as unknown as { __camPause?: boolean }).__camPause = !e.isIntersecting;
    });
    vis.observe(card);
    return () => {
      near.disconnect();
      vis.disconnect();
    };
  }, []);

  return (
    <section id="outsourcing" ref={root} className="cm-section">
      <SectionTitle
        center
        lead="Outsourcing"
        description="Você usa, a Camasso cuida do resto. Impressoras, PDVs, totens e telas em comodato, com manutenção e suporte técnico em todo o Brasil."
      />
      <div className="cm-container">
        <div id="manut" ref={box} data-reveal suppressHydrationWarning>
          <div id="stage">
            <canvas id="c" role="img" aria-label="Animação: o carro da Camasso chega à empresa e o técnico faz a manutenção dos equipamentos" />
            <svg id="route">
              <polyline id="done" />
            </svg>
            <div id="client">Sua empresa</div>
            <h1 id="headline" />
            <div id="cap">
              <span id="capt" />
              <small>Manutenção preventiva e corretiva</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
