"use client";

import { useEffect, useRef, useState } from "react";

/** Número que conta de 0 até o valor quando aparece na tela. */
export function CountUp({ to, prefix = "", suffix = "", ms = 1600 }: { to: number; prefix?: string; suffix?: string; ms?: number }) {
  const [v, setV] = useState(0);
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / ms);
        setV(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(node);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, ms]);
  return (
    <span ref={el} className="tabular-nums">
      {prefix}
      {v.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}
