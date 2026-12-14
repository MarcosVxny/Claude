"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Minimal looping carousel state: `index` runs 0..max, autoplay advances by one
 * every `interval` ms and wraps back to 0 at the end.
 */
export function useCarousel(max: number, interval: number) {
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);

  const go = useCallback(
    (i: number) => {
      setIndex(Math.max(0, Math.min(max, i)));
      setTick((t) => t + 1); // restart the autoplay timer after manual navigation
    },
    [max],
  );
  const next = useCallback(() => go(index >= max ? 0 : index + 1), [go, index, max]);
  const prev = useCallback(() => go(index <= 0 ? max : index - 1), [go, index, max]);

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i >= max ? 0 : i + 1)), interval);
    return () => clearTimeout(id);
  }, [index, tick, max, interval]);

  return { index, go, next, prev };
}
