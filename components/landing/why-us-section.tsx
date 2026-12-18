import { Layers, Target, Clock, LineChart } from "lucide-react";
import { Reveal, SectionLabel } from "./reveal";

const reasons = [
  {
    icon: Layers,
    title: "One partner, every growth channel",
    description:
      "Website, search, booking and phones built to work together, so you never juggle five vendors again.",
  },
  {
    icon: Target,
    title: "Built to convert, not just to look good",
    description:
      "Every page, headline and button is designed around one goal: turning visitors into enquiries and bookings.",
  },
  {
    icon: Clock,
    title: "Your business, open 24/7",
    description:
      "Automated booking and AI call answering capture customers after hours, on weekends and during busy shifts.",
  },
  {
    icon: LineChart,
    title: "Transparent, measurable results",
    description:
      "Clear monthly reporting on traffic, rankings, calls and bookings. You always know what your investment returns.",
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="relative py-24 lg:py-36 bg-muted/50 border-y border-foreground/10 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-16">
        <Reveal className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-32 self-start">
          <SectionLabel>Why choose us</SectionLabel>
          <h2 className="text-4xl md:text-6xl font-display tracking-tight leading-[0.95] text-balance">
            Technology that works as hard as you do.
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md text-pretty">
            {"We're a small, senior team that treats your growth like our own. No templates, no jargon, no lock-in contracts."}
          </p>
        </Reveal>

        <div className="lg:col-span-7 flex flex-col">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 100}>
              <div className="flex gap-6 lg:gap-10 py-10 border-t border-foreground/10 first:border-t-0 first:pt-0 lg:first:pt-2">
                <reason.icon className="w-7 h-7 shrink-0 mt-1" strokeWidth={1.25} aria-hidden="true" />
                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl lg:text-3xl font-display tracking-tight">{reason.title}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-lg">{reason.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
