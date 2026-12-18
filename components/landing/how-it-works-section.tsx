import { Reveal, SectionLabel } from "./reveal";

const steps = [
  {
    title: "Free consultation",
    description: "A 30-minute call to understand your business, customers and goals. No pressure, no obligation.",
  },
  {
    title: "Strategy & proposal",
    description: "We map out the right mix of services, a clear timeline and a fixed price before any work begins.",
  },
  {
    title: "Design, build & launch",
    description: "We build, test and launch everything for you, then train your team on the new tools.",
  },
  {
    title: "Grow & optimize",
    description: "Ongoing monitoring, SEO improvements and monthly reports keep results compounding.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-36 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal className="flex flex-col gap-6 mb-16 lg:mb-24 max-w-3xl">
          <SectionLabel>How it works</SectionLabel>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] text-balance">
            From first call to fully booked.
          </h2>
        </Reveal>

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10 border-y border-foreground/10">
          {steps.map((step, i) => (
            <li key={step.title} className="bg-background">
              <Reveal delay={i * 120} className="flex flex-col gap-6 h-full py-10 md:px-8 first:md:pl-0">
                <span className="font-display text-6xl lg:text-7xl text-foreground/15 leading-none" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl font-display tracking-tight">
                  <span className="sr-only">{`Step ${i + 1}: `}</span>
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
