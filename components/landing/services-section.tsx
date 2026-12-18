"use client";

import { Monitor, Search, CalendarCheck, PhoneCall, ArrowUpRight, Check } from "lucide-react";
import { Reveal, SectionLabel } from "./reveal";
import { openContact } from "@/lib/contact-intent";

const services = [
  {
    icon: Monitor,
    title: "Custom Website Development",
    description: "Beautiful, fast, fully responsive websites engineered to turn visitors into paying customers.",
    points: ["Conversion-focused design", "Mobile-first & lightning fast", "Easy to update content"],
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Climb Google search results, grow organic traffic and own your local market presence.",
    points: ["Technical & on-page SEO", "Google Business Profile", "Monthly ranking reports"],
  },
  {
    icon: CalendarCheck,
    title: "24/7 Booking System",
    description: "Let customers book appointments and reservations any time, with automatic confirmations.",
    points: ["Real-time availability", "Email & SMS reminders", "Calendar sync"],
  },
  {
    icon: PhoneCall,
    title: "AI Receptionist",
    description: "A natural-sounding AI that answers calls, handles inquiries and books appointments around the clock.",
    points: ["Answers every call, 24/7", "Books directly into your calendar", "Call summaries & transcripts"],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 lg:py-36 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <Reveal className="flex flex-col gap-6">
            <SectionLabel>Our services</SectionLabel>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] text-balance max-w-3xl">
              Four ways we grow your business.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md text-pretty">
              Use one service or combine all four into a single growth system that attracts, converts and serves
              customers on autopilot.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-foreground/10 border border-foreground/10 rounded-2xl overflow-hidden">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 100} className="bg-background">
              <article className="group relative flex flex-col h-full gap-8 p-8 lg:p-12 hover:bg-muted/60 transition-colors duration-500">
                <div className="flex items-start justify-between">
                  <span className="flex items-center justify-center w-14 h-14 rounded-xl border border-foreground/15 bg-background group-hover:bg-foreground group-hover:text-background transition-colors duration-500">
                    <service.icon className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="text-3xl lg:text-4xl font-display tracking-tight">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed max-w-md">{service.description}</p>
                </div>
                <ul className="flex flex-col gap-3">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-foreground/60" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => openContact({ service: service.title })}
                  className="mt-auto self-start inline-flex items-center gap-2 text-sm font-medium border-b border-foreground/30 hover:border-foreground pb-1 transition-colors"
                >
                  Discuss this service
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
