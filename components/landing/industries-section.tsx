import { Stethoscope, UtensilsCrossed, Scale, Scissors, Dumbbell, Home, Wrench, Car } from "lucide-react";
import { Reveal, SectionLabel } from "./reveal";

const industries = [
  { icon: Stethoscope, name: "Healthcare & Dental", note: "Patient booking, reminders, after-hours calls" },
  { icon: UtensilsCrossed, name: "Restaurants & Hospitality", note: "Reservations, menus, local search" },
  { icon: Scale, name: "Legal & Professional", note: "Lead intake, consult scheduling" },
  { icon: Scissors, name: "Salons & Spas", note: "Online booking, no-show reduction" },
  { icon: Dumbbell, name: "Fitness & Wellness", note: "Class booking, memberships" },
  { icon: Home, name: "Real Estate", note: "Viewing requests, lead capture" },
  { icon: Wrench, name: "Home Services", note: "Quote requests, emergency call handling" },
  { icon: Car, name: "Automotive", note: "Service bookings, inquiry handling" },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="relative py-24 lg:py-36 bg-muted/50 border-y border-foreground/10 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <Reveal className="flex flex-col gap-6">
            <SectionLabel>Industries we serve</SectionLabel>
            <h2 className="text-4xl md:text-6xl font-display tracking-tight leading-[0.95] text-balance max-w-2xl">
              Built for businesses that run on customers.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              {"Don't see your industry? If your customers call, search or book, we can help."}
            </p>
          </Reveal>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((industry, i) => (
            <li key={industry.name}>
              <Reveal delay={i * 60} className="h-full">
                <div className="group flex flex-col gap-10 h-full p-6 rounded-2xl border border-foreground/10 bg-background hover:border-foreground/40 hover-lift">
                  <industry.icon className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-display tracking-tight">{industry.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{industry.note}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
