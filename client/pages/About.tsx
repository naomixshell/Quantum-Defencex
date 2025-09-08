import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="min-h-screen px-4 py-16 md:px-8">
      <h1 className="text-4xl font-unifraktur text-gold animate-flicker">The Origin</h1>
      <motion.p
        initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.6 }}
        className="mt-6 max-w-2xl text-gray-200/90 font-ajimincho"
      >
        QuantumDefence was forged at the edge of possibility—where cryptography meets quantum turbulence.
        Our Ghost Mode interface manifests signals from the void, translating spectral threats into human insight.
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 max-w-2xl text-gray-300 font-ajimincho"
      >
        Operating in spectral layers, we harden your secrets behind zero-knowledge vaults and quantum-grade shields.
      </motion.p>
    </section>
  );
}
