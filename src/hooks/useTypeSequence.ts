import { useEffect, useState } from "react";

// Types several lines one after another, finishing the whole run in `totalMs`.
export function useTypeSequence(lines: string[], animate: boolean, totalMs = 1600, delayMs = 250) {
  const total = lines.reduce((sum, line) => sum + line.length, 0);
  const [typed, setTyped] = useState(animate ? 0 : total);

  useEffect(() => {
    if (!animate) {
      setTyped(total);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = (now - start - delayMs) / totalMs;
      const n = Math.max(0, Math.min(total, Math.floor(progress * total)));
      setTyped(n);
      if (n < total) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, total, totalMs, delayMs]);

  let left = typed;
  const counts = lines.map((line) => {
    const count = Math.min(line.length, left);
    left -= count;
    return count;
  });
  const active = counts.findIndex((count, i) => count < lines[i].length);

  return { counts, active, done: typed >= total };
}
