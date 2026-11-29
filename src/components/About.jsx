export default function About() {
  return (
    <section id="about" className="bg-ink text-ivory py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Image stack */}
        <div className="lg:col-span-5 relative">
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=900&auto=format&fit=crop"
              alt="The planner"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden md:block absolute -bottom-10 -right-10 w-2/3 aspect-[4/3] overflow-hidden border-8 border-ink">
            <img
              src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=900&auto=format&fit=crop"
              alt="Wedding celebration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 lg:pl-12">
          <p className="font-body text-[12px] uppercase tracking-widest2 text-brass mb-4">
            Meet Your Planner
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-tight mb-6">
            Authenticity, in every detail
          </h2>
          <p className="font-body text-ivory/70 leading-relaxed max-w-xl mb-5">
            From selecting the perfect venue to curating a cohesive design, I offer
            a comprehensive planning experience tailored to your needs — whether
            you're envisioning an intimate gathering or a grand celebration.
          </p>
          <p className="font-body text-ivory/70 leading-relaxed max-w-xl mb-10">
            I believe in authenticity: ensuring your wedding reflects your love
            story and personality, making every moment feel genuine and meaningful.
          </p>
          <a
            href="#contact"
            className="font-body text-[13px] uppercase tracking-[0.25em] border border-ivory/40 text-ivory px-8 py-4 hover:bg-ivory hover:text-ink transition-colors inline-block"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
