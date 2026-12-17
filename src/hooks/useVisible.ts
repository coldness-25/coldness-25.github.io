import { useEffect, useState } from "react";
import type { RefObject } from "react";

export function useVisible(ref: RefObject<HTMLElement | null>, threshold = 0.25) {
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((seen) => setV(seen[seen.length - 1].isIntersecting), { threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, threshold]);
  return v;
}
