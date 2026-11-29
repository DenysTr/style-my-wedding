export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-end bg-ink overflow-hidden">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop"
        alt="Destination wedding setting"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />

      {/* Vertical ribbon signature */}
      <div className="absolute top-28 left-0 hidden lg:flex items-start">
        <div className="ribbon-label font-body text-[11px] uppercase tracking-widest2 text-ivory/70 py-6 px-3 border-r border-ivory/20">
          Montréal — Worldwide
        </div>
      </div>

      <div className="relative max-w-7xl w-full mx-auto px-6 md:px-10 pb-24 md:pb-28 pt-40">
        <p className="font-body text-[12px] md:text-[13px] uppercase tracking-[0.35em] text-brass mb-6">
          Luxury Wedding Planning · Montréal &amp; Europe
        </p>
        <h1 className="font-display text-ivory text-5xl sm:text-6xl md:text-8xl leading-[1.05] max-w-4xl">
          Effortless weddings,
          <br />
          <span className="italic text-brass">executed beautifully</span>
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="#contact"
            className="font-body text-[13px] uppercase tracking-[0.25em] bg-ivory text-ink px-8 py-4 hover:bg-brass hover:text-ivory transition-colors"
          >
            Explore Services
          </a>
          <a
            href="#about"
            className="font-body text-[13px] uppercase tracking-[0.25em] text-ivory border-b border-ivory/40 pb-1 hover:border-brass hover:text-brass transition-colors"
          >
            Meet the Planner
          </a>
        </div>
      </div>
    </section>
  );
}
