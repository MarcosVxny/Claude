"use client";

import { useEffect, useRef } from "react";
import { SectionTitle } from "./SectionTitle";
import "./manutencao.css";

/** Animação 3D do Outsourcing, controlada pelo scroll: o carro da Camasso chega à empresa e o técnico faz a
 *  manutenção de impressora, totem, PDV e tela. A cena (three.js) fica em /outsourcing/manutencao.js e começa a
 *  ser preparada no primeiro sinal de uso (mouse, toque, rolagem), para estar pronta antes de a seção aparecer. O progresso (0 a 15s da cena) segue a rolagem dentro de #track. */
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
      s.src = "/outsourcing/manutencao.js?v=142"; // trocar o número sempre que o arquivo mudar (fica 1 ano em cache)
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
    // Primeiro sinal de uso da página: prepara a cena quando o navegador estiver livre.
    const EV = ["pointermove", "touchstart", "scroll", "keydown"] as const;
    const early = () => {
      EV.forEach((e) => removeEventListener(e, early));
      if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 1500 });
      else setTimeout(load, 300);
    };
    EV.forEach((e) => addEventListener(e, early, { passive: true }));
    return () => {
      near.disconnect();
      EV.forEach((e) => removeEventListener(e, early));
    };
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
