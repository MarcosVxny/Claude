"use client";

import { useEffect, useRef } from "react";
import { SectionTitle } from "./SectionTitle";
import "./manutencao.css";

/** Animação 3D do Outsourcing, controlada pelo scroll: o carro da Camasso chega à empresa e o técnico faz a
 *  manutenção de impressora, totem, PDV e tela. A cena (three.js) fica em /outsourcing/manutencao.js e só é
 *  carregada quando a seção está perto da tela. O progresso (0 a 15s da cena) segue a rolagem dentro de #track. */
type Props = { id?: string; lead?: string; description?: string };

export function OutsourcingAnimation({
  id = "outsourcing",
  lead = "Outsourcing",
  description = "Você usa, a Camasso cuida do resto. Impressoras, PDVs, totens e telas em comodato, com manutenção e suporte técnico no estado de São Paulo.",
}: Props = {}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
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
    return () => near.disconnect();
  }, []);

  return (
    <section id={id} ref={root} className="cm-section">
      <SectionTitle center lead={lead} description={description} />
      <div id="manut-wrap">
        <div id="track">
          <div id="pin">
            <div id="lead-in" aria-hidden />
            <div>
              <div id="manut" suppressHydrationWarning>
                <div id="stage">
                  <canvas id="c" role="img" aria-label="Animação: o carro da Camasso chega à empresa e o técnico faz a manutenção dos equipamentos" />
                  <svg id="route">
                    <polyline id="done" />
                  </svg>
                  <div id="client">Sua empresa</div>
                  <div id="headline" />
                  <div id="cap">
                    <span id="capt" />
                    <small>Manutenção preventiva e corretiva</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
