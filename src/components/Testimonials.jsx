const TESTIMONIALS = [
  {
    quote:
      "She was the reason we were able to completely enjoy our wedding. Proactive, organized, and brought a calm energy to every moment.",
    name: "Lucas",
  },
  {
    quote:
      "From our first call to the final minutes, she took our ideas and turned them into something far beyond what we imagined — all while keeping it stress-free.",
    name: "Taylor",
  },
  {
    quote:
      "A flawless coordination ensured a seamless flow of events, even handling unexpected rain with grace. Her attention to detail made our day truly magical.",
    name: "Christina & Daniel",
  },
  {
    quote:
      "Every detail was executed with precision. Our day wouldn't have been as memorable or enjoyable without her coordination — highly recommend.",
    name: "Adrienne & Danny",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-ink text-ivory py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <p className="font-body text-[12px] uppercase tracking-widest2 text-brass mb-4">
          From Our Couples
        </p>
        <h2 className="font-display text-4xl md:text-6xl max-w-2xl leading-tight mb-16">
          Stories from the day after
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="border-l border-ivory/20 pl-8">
              <p className="font-display text-2xl md:text-3xl italic leading-snug mb-6">
                "{t.quote}"
              </p>
              <p className="font-body text-[12px] uppercase tracking-widest2 text-brass">
                {t.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
