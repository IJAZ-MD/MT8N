import { Reveal, SectionLabel } from "./reveal";

const testimonials = [
  {
    quote:
      "The AI receptionist books patients while we're with other patients. Our phones used to be our biggest headache. Now they just work.",
    name: "Dr. Sarah Chen",
    role: "Owner, Brightside Dental",
  },
  {
    quote:
      "Our new site finally looks like the restaurant we are. Reservations moved online almost overnight and our weekends fill up days ahead.",
    name: "Marco Bellini",
    role: "Co-founder, Ember & Oak",
  },
  {
    quote:
      "They explained SEO without the jargon and delivered exactly what they promised. We now show up when clients search for our practice areas.",
    name: "James Harlow",
    role: "Managing Partner, Harlow & Reed",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-36 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <Reveal className="flex flex-col gap-6 mb-16 lg:mb-20">
          <SectionLabel>Testimonials</SectionLabel>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] text-balance max-w-3xl">
            Trusted by owners who hate wasted time.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-px bg-foreground/10 border-y border-foreground/10">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120} className="bg-background">
              <figure className="flex flex-col justify-between gap-10 h-full py-10 lg:px-10 lg:first:pl-0">
                <blockquote className="text-2xl lg:text-[1.7rem] font-display leading-snug tracking-tight text-pretty">
                  {`\u201C${t.quote}\u201D`}
                </blockquote>
                <figcaption className="flex items-center gap-4">
                  <span className="flex items-center justify-center w-11 h-11 rounded-full bg-foreground text-background text-sm font-medium" aria-hidden="true">
                    {t.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("")}
                  </span>
                  <span className="flex flex-col">
                    <span className="font-medium">{t.name}</span>
                    <span className="text-sm text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
