import { useEffect, useState } from "react";

export default function GlitchTransition({ active, duration = 700 }: { active: boolean; duration?: number }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (active) {
      setShow(true);
      const t = setTimeout(() => setShow(false), duration);
      return () => clearTimeout(t);
    }
  }, [active, duration]);

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-gold/10 mix-blend-screen animate-glitch" />
      <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(255,215,0,0.12), rgba(255,215,0,0.12) 1px, transparent 2px, transparent 4px)" }} />
    </div>
  );
}
