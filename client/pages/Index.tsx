import { useEffect, useRef, useState } from "react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import GlitchTransition from "@/components/GlitchTransition";

export default function Index() {
  const [glitch, setGlitch] = useState(false);
  const triggeredRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.8;
      if (!triggeredRef.current && window.scrollY > threshold) {
        triggeredRef.current = true;
        setGlitch(true);
        setTimeout(() => setGlitch(false), 800);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <GlitchTransition active={glitch} />
      <Hero />

      <section className="grid md:grid-cols-3 gap-8 p-8">
        <Section
          title="Quantum Shield"
          description="Realtime anomaly detection powered by quantum-enhanced ML."
          icon="🛡️"
          bgColor="bg-black/70"
        />
        <Section
          title="Ghost Vault"
          description="Zero-knowledge storage for your most sensitive keys."
          icon="🔐"
          bgColor="bg-black/70"
        />
        <Section
          title="Spectral Analytics"
          description="Visualize threat vectors in a fog-filled 3-D space."
          icon="📈"
          bgColor="bg-black/70"
        />
      </section>

      <section className="py-20 text-center">
        <a
          href="/vault"
          className="inline-block px-8 py-4 bg-gold text-black font-unifraktur text-2xl rounded-lg shadow-fog hover:shadow-glitch transition-all duration-300"
        >
          Access the Vault
        </a>
      </section>
    </>
  );
}
