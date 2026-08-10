export default function Footer() {
  return (
    <>
      <section
        id="contact"
        className="relative bg-ink text-ivory py-28 md:py-36 text-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1920&auto=format&fit=crop"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative max-w-3xl mx-auto px-6">
          <p className="font-body text-[12px] uppercase tracking-widest2 text-brass mb-4">
            Your Journey Starts Here
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-8">
            Let's design your day, beautifully
          </h2>
          <a
            href="mailto:hello@atelierlumiere.com"
            className="font-body text-[13px] uppercase tracking-[0.25em] bg-ivory text-ink px-10 py-4 hover:bg-brass hover:text-ivory transition-colors inline-block"
          >
            Inquire Today
          </a>
        </div>
      </section>

      <footer className="bg-ivory border-t border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-display text-2xl tracking-[0.18em] uppercase">
            Atelier Lumière
          </span>

          <nav className="flex flex-wrap items-center gap-8 font-body text-[12px] uppercase tracking-widest2 text-ink/60">
            <a href="#services" className="hover:text-brass transition-colors">Services</a>
            <a href="#about" className="hover:text-brass transition-colors">About</a>
            <a href="#reviews" className="hover:text-brass transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-brass transition-colors">Contact</a>
          </nav>

          <p className="font-body text-[11px] uppercase tracking-widest2 text-ink/40">
            © 2026 Atelier Lumière · Montréal & Worldwide
          </p>
        </div>
      </footer>
    </>
  );
}
