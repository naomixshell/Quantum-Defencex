import { Suspense, lazy } from "react";
const FogCanvas = lazy(() => import("@/components/three/FogScene").then(m => ({ default: m.FogCanvas })));

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <video autoPlay loop muted className="absolute inset-0 w-full h-full object-cover brightness-50">
        <source src="/videos/ghost-bg.webm" type="video/webm" />
        <img src="/images/ghost-bg.jpg" alt="Ghost background" />
      </video>

      <div className="absolute inset-0 pointer-events-none">
        <Suspense fallback={null}>
          <FogCanvas />
        </Suspense>
      </div>

      <div className="fog-overlay" />

      {/* Subtle cipher streams to suggest spectral telemetry */}
      <div className="pointer-events-none absolute inset-0">
        <div className="cipher-stream left-[8%]" style={{ animationDelay: "0.3s" }}>
          {"4011A9C7E3B20F8D4C2A7E9B1D".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
        <div className="cipher-stream left-[85%]" style={{ animationDelay: "0.9s" }}>
          {"7E0F1C3A9B2D4F6A8C1E3B5D7F".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-unifraktur text-gold animate-flicker">
          Securing the Future, Beyond Classical Boundaries
        </h1>
        <p className="mt-5 text-lg md:text-xl font-ajimincho text-grayLight">
          <span className="text-cyan-400">Quantum-grade vaults</span>. Zero-knowledge telemetry. Real-time spectral threat visualization.
        </p>
        <p className="mt-5 text-base md:text-lg text-gray-300">
          QuantumDefence operates at the intersection of cryptography, quantum computation, and advanced visualization. Our interfaces render spectral data into actionable insights, while zero-knowledge vaults and forward-secure keys protect sensitive operations against both classical and quantum threats.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="/users"
            className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3 font-unifraktur text-black shadow-fog transition-all hover:shadow-glitch focus:outline-none focus:ring-2 focus:ring-gold/70"
          >
            Enter Ghost Mode
          </a>
          <a
            href="/vault"
            className="inline-flex items-center justify-center rounded-md border border-cyan-400/50 bg-black/40 px-6 py-3 font-unifraktur text-cyan-300 backdrop-blur-xs transition-colors hover:border-cyan-300 hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          >
            Explore Quantum Vaults
          </a>
        </div>
      </div>
    </section>
  );
}
