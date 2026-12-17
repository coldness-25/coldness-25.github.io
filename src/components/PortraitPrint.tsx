import { useEffect, useRef, useState } from "react";
import { cover, identity } from "../data/profile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { PaperClip } from "./Marks";

const MAX_TILT = 8;
const clamp = (v: number) => Math.max(-MAX_TILT, Math.min(MAX_TILT, v));

type OrientationEventCtor = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> };

export function PortraitPrint() {
  const reduced = usePrefersReducedMotion();
  const tiltRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [developed, setDeveloped] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) setLoaded(true);
  }, []);

  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    let frame = 0;
    const apply = (rx: number, ry: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${rx}deg`);
        el.style.setProperty("--ry", `${ry}deg`);
        // The shadow falls away from the raised edge.
        el.style.setProperty("--sx", `${-ry * 1.6}px`);
        el.style.setProperty("--sy", `${16 + rx * 1.4}px`);
      });
    };
    if (reduced) {
      apply(0, 0);
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
      apply(clamp(-dy * MAX_TILT), clamp(dx * MAX_TILT));
    };
    const onLeave = () => apply(0, 0);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    // Phones that expose orientation without a permission prompt get a gentle tilt; the rest stay still.
    const Orientation = window.DeviceOrientationEvent as OrientationEventCtor | undefined;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      apply(clamp(-(e.beta - 45) / 5), clamp(e.gamma / 5));
    };
    const useOrientation = coarse && Orientation && typeof Orientation.requestPermission !== "function";
    if (useOrientation) window.addEventListener("deviceorientation", onOrient);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (useOrientation) window.removeEventListener("deviceorientation", onOrient);
    };
  }, [reduced]);

  return (
    <div className="print-stage">
      <div ref={tiltRef} className="print-tilt">
        <button
          type="button"
          className={`print ${flipped ? "is-flipped" : ""}`}
          aria-pressed={flipped}
          onClick={() => setFlipped((f) => !f)}
        >
          <span className="sr-only">
            {flipped ? "Turn the print back to the photograph" : "Turn the print over to read the back"}
          </span>
          <span className="print-inner">
            <span className="print-face print-front" aria-hidden={flipped}>
              <PaperClip className="print-clip" />
              <span className="print-sheet print-mat">
                <span className="print-window">
                  <picture>
                    <source srcSet={identity.photo.webp} type="image/webp" />
                    <img
                      ref={imgRef}
                      src={identity.photo.png}
                      alt={identity.photo.alt}
                      width={800}
                      height={800}
                      fetchPriority="high"
                      decoding="async"
                      className={`print-photo ${loaded ? "is-developing" : ""}`}
                      onLoad={() => setLoaded(true)}
                      onError={() => {
                        setLoaded(true);
                        setDeveloped(true);
                      }}
                      onAnimationEnd={() => setDeveloped(true)}
                    />
                  </picture>
                </span>
                <span className="print-caption">{cover.caption}</span>
              </span>
              <span className={`stamp print-stamp ${developed ? "is-pressed" : ""}`}>{cover.stamp}</span>
            </span>
            <span className="print-face print-back print-sheet" aria-hidden={!flipped}>
              <span className="print-back-note">{cover.backNote}</span>
              <span className="stamp print-back-stamp">{cover.backStamp}</span>
              <span className="print-back-hint mono-label">Press again to turn it back</span>
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
