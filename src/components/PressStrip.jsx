const PRESS = ["Vogue", "Tatler", "Wedding Chicks", "Style Me Pretty", "Brides"];

export default function PressStrip() {
  return (
    <section className="bg-ivory border-y border-line py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <p className="text-center font-body text-[11px] uppercase tracking-widest2 text-sage mb-8">
          As Featured In
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
          {PRESS.map((name) => (
            <span
              key={name}
              className="font-display text-xl md:text-2xl text-ink/40 tracking-wide"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
