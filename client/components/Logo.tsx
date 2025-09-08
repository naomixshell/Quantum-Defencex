import { useEffect, useRef } from "react";

const LOGO_SRC = "https://cdn.builder.io/api/v1/image/assets%2F9ff68b2d55cf49e4965ebdc811200246%2F59792d165f6240de980f76d0e5d1c3bf?format=webp&width=800";

export default function Logo({ shatter = false }: { shatter?: boolean }) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const interval = setInterval(() => {
      el.classList.toggle("glitch");
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <img
      ref={ref}
      src={LOGO_SRC}
      alt="QuantumDefence logo"
      className={`h-12 w-12 md:h-14 md:w-14 rounded-full border border-white/10 bg-black/70 object-cover ${
        shatter ? "logo-shatter" : "logo-assemble"
      }`}
      decoding="async"
      loading="eager"
    />
  );
}
