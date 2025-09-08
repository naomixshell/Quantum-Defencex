import { useEffect, useRef, useState } from "react";

function GlitchLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="glitch-link px-3 py-1 text-sm md:text-base text-grayLight hover:text-grayLight/90 transition-colors">
      <span className="text">{children}</span>
      <span className="slice top" aria-hidden>{children}</span>
      <span className="slice bottom" aria-hidden>{children}</span>
    </a>
  );
}

export default function GhostNav() {
  const [visible, setVisible] = useState(false);
  const hideTimer = useRef<number | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (e.clientY < 72) {
        setVisible(true);
        if (hideTimer.current) {
          window.clearTimeout(hideTimer.current);
          hideTimer.current = null;
        }
      } else if (visible) {
        if (!hideTimer.current) {
          hideTimer.current = window.setTimeout(() => setVisible(false), 1500);
        }
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true } as any);
    return () => {
      window.removeEventListener("mousemove", onMove as any);
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, [visible]);

  return (
    <div className="fixed inset-x-0 top-0 z-[55] flex justify-center pointer-events-none">
      <nav
        className={`mt-2 rounded-full border border-gold/20 bg-black/60 backdrop-blur-xs shadow-fog px-3 py-1 transition-all duration-300 pointer-events-auto ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}
      >
        <ul className="flex items-center gap-2">
          <li><GlitchLink href="/">Home</GlitchLink></li>
          <li><GlitchLink href="/about">About</GlitchLink></li>
          <li><GlitchLink href="/vault">Vault</GlitchLink></li>
          <li><GlitchLink href="/roadmap">Roadmap</GlitchLink></li>
          <li><GlitchLink href="/users">Users</GlitchLink></li>
          <li><GlitchLink href="/contact">Contact</GlitchLink></li>
        </ul>
      </nav>
    </div>
  );
}
