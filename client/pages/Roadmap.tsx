import Timeline, { type TimelineItem } from "@/components/Timeline";

const items: TimelineItem[] = [
  {
    id: "q1",
    title: "Prototype UI Layering",
    subtitle: "Immersive, high-fidelity visualization",
    date: "Q1",
    content: (
      <>
        <p><strong>Objective:</strong> Build multi-layered, volumetric UI with programmable neon shaders and glitch typography for real-time spectral analytics.</p>
        <ul className="list-disc pl-5 space-y-1 text-gray-300">
          <li>Data-driven primitives to render dynamic system states, anomalies, and operational metrics.</li>
        </ul>
        <p className="text-gray-400">Quantum-future rationale: Framework compatible with quantum-enhanced AR/VR telemetry and AI-driven interfaces.</p>
      </>
    ),
  },
  {
    id: "q2",
    title: "Quantum Shield Alpha",
    subtitle: "Real-time anomaly detection and predictive monitoring",
    date: "Q2",
    content: (
      <>
        <p><strong>Objective:</strong> Realtime anomaly mapping with predictive pipelines.</p>
        <ul className="list-disc pl-5 space-y-1 text-gray-300">
          <li>Cursor‑reactive particle fields and R3F 3D scenes for anomaly maps.</li>
          <li>Predictive threat visualization using client‑side physics + GPU acceleration.</li>
        </ul>
        <p className="text-gray-400">Quantum-future rationale: Groundwork for quantum‑safe anomaly detection and adaptive cryptography visualization.</p>
      </>
    ),
  },
  {
    id: "q3",
    title: "Secured Vault Beta",
    subtitle: "Quantum-resilient data protection & human‑readable verification",
    date: "Q3",
    content: (
      <>
        <p><strong>Objective:</strong> Passphrase‑gated 3D vault with advanced crypto UX.</p>
        <ul className="list-disc pl-5 space-y-1 text-gray-300">
          <li>Three.js vault with zero‑knowledge proofs and forward‑secure key management.</li>
          <li>Low‑frequency haptic/audio feedback for confirmations.</li>
        </ul>
        <p className="text-gray-400">Quantum-future rationale: Prepares quantum‑proof storage, verification, and auditability with intuitive operator UX.</p>
      </>
    ),
  },
  {
    id: "q4",
    title: "Operator Dashboard",
    subtitle: "Unified command center for advanced threat management",
    date: "Q4",
    content: (
      <>
        <p><strong>Objective:</strong> Modular, responsive dashboard for telemetry, anomalies, and vault access.</p>
        <ul className="list-disc pl-5 space-y-1 text-gray-300">
          <li>Consolidate performance telemetry, anomaly monitoring, and secure vault controls.</li>
          <li>AI‑assisted analytics and zero‑knowledge storage reporting.</li>
        </ul>
        <p className="text-gray-400">Quantum-future rationale: Scales to quantum networks, multi‑node orchestration, and next‑gen cryptography for proactive defense.</p>
      </>
    ),
  },
];

export default function Roadmap() {
  return (
    <section className="min-h-screen px-4 py-10 md:px-8">
      <h2 className="mb-8 text-3xl font-unifraktur text-gold">QuantumDefence Roadmap</h2>
      <Timeline items={items} />

      <div className="mt-10 space-y-3">
        <h3 className="text-2xl font-unifraktur text-gold">Core Principles Driving the Roadmap</h3>
        <div className="grid gap-3 md:grid-cols-2">
          <article className="holo-card rounded-xl bg-black/60 p-4 text-sm text-gray-200/90">Quantum‑Resilient Security: forward‑secure cryptography and zero‑knowledge protocols.</article>
          <article className="holo-card rounded-xl bg-black/60 p-4 text-sm text-gray-200/90">3D & AR/VR‑Ready Interfaces: immersive telemetry for future operators.</article>
          <article className="holo-card rounded-xl bg-black/60 p-4 text-sm text-gray-200/90">Predictive AI Integration: pipelines for anomaly detection and decision‑support.</article>
          <article className="holo-card rounded-xl bg-black/60 p-4 text-sm text-gray-200/90">Scalable Modular Architecture: components extendable to next‑gen infrastructure.</article>
          <article className="holo-card rounded-xl bg-black/60 p-4 text-sm text-gray-200/90 md:col-span-2">Operational Intuition: human‑readable feedback, responsive controls, and haptic/audio confirmation.</article>
        </div>
      </div>
    </section>
  );
}
