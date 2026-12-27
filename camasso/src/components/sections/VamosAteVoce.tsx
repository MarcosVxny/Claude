"use client";

import { useEffect, useRef } from "react";
import { SectionTitle } from "./SectionTitle";
import "./vamos.css";

/** Animação em scroll "Vamos até você" (cena 3D: a Camasso chega até o cliente).
 *  A cena (three.js) fica em /outsourcing/vamos.js e só é carregada quando a seção está perto da tela.
 *  O progresso da animação segue a rolagem dentro de #track. */
export function VamosAteVoce() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const s = document.createElement("script");
      s.src = "/outsourcing/vamos.js";
      s.async = true;
      document.body.appendChild(s);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="outsourcing" ref={root} className="cm-section">
      <SectionTitle
        center
        lead="Outsourcing"
        description="Você usa, a Camasso cuida do resto. Impressoras, PDVs, totens e telas em comodato, com manutenção e suporte técnico em todo o Brasil."
      />
      <div id="vamos" suppressHydrationWarning>
        <div id="track">
          <div id="lead-in" aria-hidden />
          <div id="stage">
            <div id="shadow" />
            <div id="card">
              <canvas id="c" />
              <svg id="route">
                <polyline id="ahead" stroke="#6f8b84" strokeWidth="4" strokeDasharray="2 11" />
                <polyline id="done" strokeWidth="6" />
              </svg>
              <div id="client" />
            </div>
            <h1 id="headline" />
            <div id="hud">
              <div className="w dial">
                <svg viewBox="0 0 100 100">
                  <circle id="gauge" cx="50" cy="50" r="46" fill="none" stroke="#0fb34b" strokeWidth="5" pathLength={360} strokeDasharray="0 360" />
                </svg>
                <span id="state" />
                <b>
                  <span id="pct">0</span>%
                </b>
                da rota
              </div>
              <div className="w dial">
                Suporte em
                <b style={{ fontSize: "calc(var(--u)*1.7)", textAlign: "center" }}>
                  todo o<br />
                  Brasil
                </b>
              </div>
              <div className="w pill">
                <span className="ico">
                  <svg viewBox="0 0 24 24">
                    <path d="M14.5 5a4.500 4.500 0 00-4 6.500L4 18l2 2 6.500-6.500a4.500 4.500 0 006-5.500l-3 3-3-3 3-3z" />
                  </svg>
                  <i>FEITO</i>
                </span>
                <span id="t1" />
              </div>
              <div className="w pill">
                <span className="ico">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 9a8 8 0 0114-3l2 2M20 4v4h-4M20 15a8 8 0 01-14 3l-2-2M4 20v-4h4" />
                  </svg>
                  <i>FEITO</i>
                </span>
                <span id="t2" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
