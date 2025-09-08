import { useEffect, useRef, useState } from "react";

function useIdle(timeout = 30000) {
  const [idle, setIdle] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const reset = () => {
      setIdle(false);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setIdle(true), timeout);
    };
    reset();
    const events = ["mousemove", "keydown", "touchstart", "wheel"] as const;
    events.forEach((e) => window.addEventListener(e, reset, { passive: true } as any));
    return () => {
      events.forEach((e) => window.removeEventListener(e, reset as any));
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [timeout]);

  return [idle, setIdle] as const;
}

function CipherRain({ columns = 24 }: { columns?: number }) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}$#@";
  return (
    <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {Array.from({ length: columns }).map((_, i) => (
        <div key={i} className="relative overflow-hidden">
          <div
            className="cipher-stream"
            style={{
              animationDelay: `${(i % 10) * 0.12}s`,
              left: 0,
            }}
          >
            {Array.from({ length: 24 }).map((__, j) => (
              <span key={j}>{alphabet[Math.floor(Math.random() * alphabet.length)]}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function IdleLockdown() {
  const [idle, setIdle] = useIdle(30000);

  useEffect(() => {
    if (!idle) return;
    const unlock = () => setIdle(false);
    window.addEventListener("mousemove", unlock, { once: true });
    window.addEventListener("click", unlock, { once: true });
    return () => {
      window.removeEventListener("mousemove", unlock);
      window.removeEventListener("click", unlock);
    };
  }, [idle, setIdle]);

  if (!idle) return null;

  return (
    <div className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm">
      <CipherRain />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(255,215,0,0.06), transparent 60%)" }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="px-6 py-3 rounded-lg border border-gold/30 text-gold bg-black/60 shadow-fog">
          System Lockdown Engaged
        </div>
      </div>
    </div>
  );
}
