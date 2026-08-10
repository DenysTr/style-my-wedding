const SERVICES = [
  {
    title: "Full Wedding Planning",
    desc: "We handle the entire journey from concept to execution, so every detail of your day is considered and seamlessly delivered.",
    img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Partial Planning",
    desc: "For couples with a clear vision who want expert guidance to refine the details and bring everything together with ease.",
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Wedding Coordination",
    desc: "Stay in control of your own planning while we step in to manage logistics, vendors, and timing as the day approaches.",
    img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Destination & Elopements",
    desc: "Intimate ceremonies in breathtaking locations, designed for two or for a small circle of loved ones, wherever you dream of saying 'I do.'",
    img: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-ivory py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="font-body text-[12px] uppercase tracking-widest2 text-brass mb-4">
              Services
            </p>
            <h2 className="font-display text-4xl md:text-6xl max-w-xl leading-tight">
              A premium experience, tailored to your story
            </h2>
          </div>
          <p className="font-body text-sm text-ink/60 max-w-sm leading-relaxed">
            For couples seeking a refined planning experience — we meticulously
            manage every detail so your celebration unfolds exactly as imagined.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
          {SERVICES.map((service, i) => (
            <div key={service.title} className="bg-ivory group relative overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-10">
                <span className="font-body text-[11px] uppercase tracking-widest2 text-sage">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-3xl mt-3 mb-3">{service.title}</h3>
                <p className="font-body text-sm text-ink/60 leading-relaxed max-w-sm">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
