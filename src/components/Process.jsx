const STEPS = [
  {
    title: "Inquiry & Discovery Call",
    desc: "Fill out our inquiry form so we can learn about your vision, priorities, and details. We'll then connect on a call to ensure we're the right fit.",
  },
  {
    title: "Custom Proposal",
    desc: "Following our call, you'll receive a tailored proposal outlining your experience and the scope of services designed for you.",
  },
  {
    title: "Concept & Design Development",
    desc: "We thoughtfully develop your wedding concept, curating an aesthetic that feels cohesive, intentional, and uniquely yours.",
  },
  {
    title: "Vendor Search & Management",
    desc: "We source and manage trusted vendors, handling communication and coordination so every detail aligns seamlessly.",
  },
  {
    title: "Floor Plan",
    desc: "A detailed floor plan is created to optimize your space, flow, and guest experience.",
  },
  {
    title: "Timeline & Logistics",
    desc: "We build a comprehensive timeline and manage all logistics, so every moment of your day runs smoothly.",
  },
  {
    title: "Travel Coordination",
    desc: "For destination weddings, we coordinate travel and accommodations for a seamless experience for you and your guests.",
  },
  {
    title: "Coordination & Execution",
    desc: "On your wedding day, we oversee every detail — managing and executing the plan so you can relax and enjoy the moment.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-ivory py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10 mb-14">
        <p className="font-body text-[12px] uppercase tracking-widest2 text-brass mb-4">
          The Signature Process
        </p>
        <h2 className="font-display text-4xl md:text-6xl max-w-2xl leading-tight">
          The journey, from inquiry to "I do"
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex overflow-x-auto gap-8 pb-6 snap-x snap-mandatory scrollbar-thin">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="snap-start shrink-0 w-[280px] md:w-[320px] border-t-2 border-ink pt-6"
            >
              <span className="font-display text-5xl text-brass">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-2xl mt-4 mb-3">{step.title}</h3>
              <p className="font-body text-sm text-ink/60 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
