export default function Footer() {
  return (
    <footer className="relative bg-black/90 py-8 text-center text-grayLight">
      <div className="absolute inset-x-0 top-0 h-px bg-gold glitch" />

      <p className="font-ajimincho">© {new Date().getFullYear()} QuantumDefence Technology. All rights reserved.</p>

      <nav className="mt-4 flex justify-center gap-6">
        <a href="/privacy" className="hover:text-gold transition-colors">
          Privacy
        </a>
        <a href="/terms" className="hover:text-gold transition-colors">
          Terms
        </a>
        <a href="/contact" className="hover:text-gold transition-colors">
          Contact
        </a>
      </nav>
    </footer>
  );
}
