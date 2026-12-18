import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal, SectionLabel } from "./reveal";
import { site } from "@/lib/site";

const faqs = [
  {
    q: "How long does it take to launch a new website?",
    a: "Most websites launch within 3 to 6 weeks, depending on size and how quickly content is ready. You'll get a clear timeline in your proposal before any work begins.",
  },
  {
    q: "How does the AI Receptionist work?",
    a: "We set up a phone number (or forward your existing one) to an AI voice agent trained on your business: services, hours, pricing and policies. It answers calls naturally, handles common questions, books appointments into your calendar, and sends you a summary of every call. Urgent calls can be transferred to your team.",
  },
  {
    q: "Will the booking system work with my existing calendar?",
    a: "Yes. Our booking system syncs with Google Calendar, Outlook and most popular scheduling tools, so your availability is always accurate and double bookings never happen.",
  },
  {
    q: "How soon will I see SEO results?",
    a: "SEO compounds over time. Technical and local improvements often show movement within the first 1 to 3 months, with stronger organic growth building over 3 to 6 months. We report on progress monthly.",
  },
  {
    q: "Do I need to sign a long-term contract?",
    a: "No. Build projects are a fixed one-time fee, and monthly services are month-to-month. We earn your business by delivering results.",
  },
  {
    q: "Can I update my website myself?",
    a: "Absolutely. We build on easy-to-edit platforms and walk you through making changes. If you'd rather not, our support plans cover updates for you.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="relative py-24 lg:py-36 bg-muted/50 border-y border-foreground/10 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <Reveal className="lg:col-span-4 flex flex-col gap-6">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-4xl md:text-6xl font-display tracking-tight leading-[0.95] text-balance">
            Questions, answered.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {"Still curious? "}
            <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-4 hover:no-underline">
              {site.email}
            </a>
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={faq.q} value={`item-${i}`} className="border-foreground/10">
                <AccordionTrigger className="text-left text-lg lg:text-xl font-display tracking-tight py-6 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed pb-6 max-w-2xl">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
