"use client";

import { useEffect, useRef } from "react";
import { SP_CITIES, SP_H, SP_HQ, SP_PATH, SP_W } from "@/lib/spMap";
import "./suporte.css";

/** Mapa do estado de São Paulo: a Camasso em Barueri e linhas que se espalham até as cidades do estado.
 *  A animação começa quando o mapa entra na tela (classe .go); com "reduzir movimento", aparece pronto. */
export function CoverageMap() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("go");
          io.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [hx, hy] = SP_HQ;
  const far = Math.max(...SP_CITIES.map((c) => Math.hypot(c.x - hx, c.y - hy)));
  const routes = SP_CITIES.map((c) => {
    const dist = Math.hypot(c.x - hx, c.y - hy);
    // curva: ponto de controle no meio do caminho, puxado para cima (arco)
    const mx = (hx + c.x) / 2;
    const my = (hy + c.y) / 2 - dist * 0.22;
    return { ...c, d: `M${hx},${hy} Q${mx.toFixed(1)},${my.toFixed(1)} ${c.x},${c.y}`, delay: `${(0.5 + (dist / far) * 1.9).toFixed(2)}s` };
  });

  return (
    <div ref={ref} className="cm-spmap relative mx-auto w-full max-w-[860px]">
      <svg viewBox={`0 0 ${SP_W} ${SP_H}`} className="block h-auto w-full overflow-visible" role="img" aria-label="Mapa do estado de São Paulo com a Camasso em Barueri e linhas de atendimento chegando a todas as regiões do estado">
        <defs>
          <clipPath id="sp-clip">
            <path d={SP_PATH} />
          </clipPath>
          <radialGradient id="sp-wave" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#0fb34b" stopOpacity=".34" />
            <stop offset=".55" stopColor="#0fb34b" stopOpacity=".14" />
            <stop offset="1" stopColor="#0fb34b" stopOpacity=".05" />
          </radialGradient>
        </defs>
        <path d={SP_PATH} fill="#ffffff" stroke="#0a7a42" strokeWidth="2.2" strokeLinejoin="round" />
        <g clipPath="url(#sp-clip)">
          <circle className="wave" cx={hx} cy={hy} r={far * 1.15} fill="url(#sp-wave)" />
          {[0, 1.4, 2.8].map((d) => (
            <circle key={d} className="ring" cx={hx} cy={hy} r={far * 1.1} fill="none" stroke="#0fb34b" strokeWidth="2" style={{ animationDelay: `${d + 1}s` }} />
          ))}
        </g>
        {routes.map((r) => (
          <path key={r.name} className="route" d={r.d} pathLength={1} fill="none" stroke="#008542" strokeWidth="2.2" strokeLinecap="round" strokeOpacity=".75" style={{ ["--d" as string]: r.delay }} />
        ))}
        {routes.map((r) => (
          <g key={r.name} style={{ ["--d" as string]: r.delay }}>
            <circle className="city-ping" cx={r.x} cy={r.y} r="6" fill="#0fb34b" />
            <circle className="city" cx={r.x} cy={r.y} r="6" fill="#008542" stroke="#fff" strokeWidth="2.5" />
            {r.label && (
              <text className="clabel" x={r.x} y={r.below ? r.y + 30 : r.y - 14} textAnchor="middle" fontSize="17" fontWeight="600" fill="#0a2a2a" stroke="#fff" strokeWidth="4" paintOrder="stroke">
                {r.name}
              </text>
            )}
          </g>
        ))}
        <circle className="hq-pulse" cx={hx} cy={hy} r="11" fill="#008542" />
        <circle cx={hx} cy={hy} r="11" fill="#008542" stroke="#fff" strokeWidth="4" />
      </svg>
      {/* selo da sede em HTML, para o texto ficar legível em qualquer largura */}
      <div className="pointer-events-none absolute" style={{ left: `${(hx / SP_W) * 100}%`, top: `${(hy / SP_H) * 100}%` }}>
        <div className="-translate-x-[calc(100%+4px)] translate-y-[12px] whitespace-nowrap rounded-full bg-cm-green-dark px-3.5 py-1.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(0,60,40,0.28)] sm:text-[15px]">
          Camasso · Barueri
        </div>
      </div>
    </div>
  );
}
