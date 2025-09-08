import { useEffect, useRef } from "react";

export function useInertiaScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const velRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let active = true;
    const friction = 0.92;
    const maxVel = 80;

    const onWheel = (e: WheelEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      const delta = (e.deltaY + e.deltaX) * 0.8;
      velRef.current = Math.max(-maxVel, Math.min(maxVel, velRef.current + delta));
      if (rafRef.current == null) tick();
    };

    const tick = () => {
      if (!active || !ref.current) return;
      const el = ref.current;
      el.scrollTop += velRef.current;
      const max = el.scrollHeight - el.clientHeight;
      if (el.scrollTop < 0 || el.scrollTop > max) velRef.current *= 0.5;
      velRef.current *= friction;
      if (Math.abs(velRef.current) > 0.3) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      active = false;
      el.removeEventListener("wheel", onWheel);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return ref;
}
