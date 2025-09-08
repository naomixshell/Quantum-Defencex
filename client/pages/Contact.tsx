export default function Contact() {
  return (
    <section className="min-h-screen px-4 py-16 md:px-8">
      <h1 className="text-3xl font-unifraktur text-gold mb-6">Contact</h1>
      <form className="max-w-lg space-y-4 rounded-xl bg-black/60 p-6 backdrop-blur-xs shadow-fog border border-gold/20">
        <input type="text" placeholder="Your name" className="w-full rounded-md bg-black/30 p-2 text-grayLight focus:outline-none focus:ring-2 focus:ring-gold" />
        <input type="email" placeholder="Email" className="w-full rounded-md bg-black/30 p-2 text-grayLight focus:outline-none focus:ring-2 focus:ring-gold" />
        <textarea placeholder="Message" className="w-full h-32 rounded-md bg-black/30 p-2 text-grayLight focus:outline-none focus:ring-2 focus:ring-gold" />
        <button className="px-6 py-2 bg-gold text-black font-unifraktur rounded-md hover:shadow-glitch transition">Send</button>
      </form>
    </section>
  );
}
