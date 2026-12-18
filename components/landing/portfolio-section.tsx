import Image from "next/image";
import { Reveal, SectionLabel } from "./reveal";

const projects = [
  {
    name: "Brightside Dental",
    industry: "Healthcare",
    image: "/images/work-dental.png",
    alt: "Brightside Dental website displayed on a laptop with an appointment booking button",
    services: ["Website", "Booking", "AI Receptionist"],
    outcome: "New patients now book online or by phone around the clock, without extra front-desk staff.",
  },
  {
    name: "Ember & Oak",
    industry: "Restaurant",
    image: "/images/work-restaurant.png",
    alt: "Ember & Oak restaurant reservation screen on a smartphone showing available time slots",
    services: ["Website", "Reservations", "SEO"],
    outcome: "A mobile-first reservation flow that turned search visitors into booked tables.",
  },
  {
    name: "Harlow & Reed Law",
    industry: "Legal",
    image: "/images/work-law.png",
    alt: "Harlow & Reed law firm website on a desktop monitor with elegant serif typography",
    services: ["Website", "SEO"],
    outcome: "An authoritative brand presence that ranks for the practice areas that matter most.",
  },
  {
    name: "Pulse Studio",
    industry: "Fitness",
    image: "/images/work-fitness.png",
    alt: "Pulse Studio class booking dashboard on a tablet showing traffic growth charts",
    services: ["Website", "Booking", "SEO"],
    outcome: "Class booking, memberships and reminders in one seamless, self-serve experience.",
  },
];

export function PortfolioSection() {
  return (
    <section id="work" className="relative py-24 lg:py-36 bg-muted/50 border-y border-foreground/10 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <Reveal className="flex flex-col gap-6">
            <SectionLabel>Our work</SectionLabel>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] text-balance max-w-3xl">
              Selected projects.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium border-b border-foreground/30 hover:border-foreground pb-1 transition-colors"
            >
              Start your project
            </a>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 120} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <article className="group flex flex-col gap-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-3xl font-display tracking-tight">{project.name}</h3>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{project.industry}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed max-w-lg">{project.outcome}</p>
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {project.services.map((service) => (
                      <li key={service} className="text-xs px-3 py-1 rounded-full border border-foreground/15">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
