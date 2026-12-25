"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal, SectionLabel } from "./reveal";
import { openContact } from "@/lib/contact-intent";
import { PillCtaContent } from "./pill-cta";

type BillingCycle = "monthly" | "annual";

const tiers = [
  {
    index: "01",
    name: "Launch",
    tagline: "Foundation for local visibility",
    setupFee: "$1,900",
    monthlyRate: 0,
    periodLabel: "one-time build",
    summary: "A fast, conversion-focused website engineered to rank locally and turn searches into inquiries.",
    deliverables: [
      "Custom website (up to 6 pages)",
      "Mobile-first responsive architecture",
      "Technical & on-page SEO setup",
      "Google Business Profile optimization",
      "30 days post-launch support",
    ],
    featured: false,
  },
  {
    index: "02",
    name: "Growth",
    tagline: "Automated lead capture & booking",
    setupFee: "$3,900",
    monthlyRate: 199,
    periodLabel: "setup + retainer",
    summary: "Everything in Launch plus a 24/7 booking engine, automated reminders, and ongoing SEO momentum.",
    deliverables: [
      "Everything in Launch (up to 12 pages)",
      "24/7 online booking & calendar sync",
      "Automated SMS & email reminders",
      "Monthly local SEO & performance report",
      "Conversion tracking & analytics",
    ],
    featured: true,
  },
  {
    index: "03",
    name: "Complete",
    tagline: "Full front-office automation",
    setupFee: "$5,900",
    monthlyRate: 399,
    periodLabel: "setup + retainer",
    usageNote: "Includes 1,200 AI call mins/mo · $0.40/min additional",
    summary: "Your website, booking pipeline, and 24/7 AI Receptionist working together so zero leads slip through.",
    deliverables: [
      "Everything in Growth",
      "24/7 AI Receptionist trained on your business",
      "1,200 AI call minutes/mo included ($0.40/min overage)",
      "Call recordings, transcripts & summaries",
      "Custom call routing & escalation rules",
      "Priority same-day support",
    ],
    featured: false,
  },
];

export function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const [missedCalls, setMissedCalls] = useState(7);
  const [avgValue, setAvgValue] = useState(600);
  const [conversionRate, setConversionRate] = useState(50);

  const formatMonthly = (rate: number) => {
    if (rate === 0) return "No monthly fee";
    const discounted = billing === "annual" ? Math.round(rate * 0.85) : rate;
    return `+ $${discounted}/mo`;
  };

  const completeMonthly = billing === "annual" ? Math.round(399 * 0.85) : 399;
  const estimatedMonthlyGain = Math.round(missedCalls * 4.33 * avgValue * (conversionRate / 100));
  const paybackDays =
    estimatedMonthlyGain > 0 ? Math.max(1, Math.ceil((completeMonthly / estimatedMonthlyGain) * 30)) : 30;

  return (
    <section id="pricing" className="relative py-24 lg:py-36 scroll-mt-20 border-t border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header + Billing Toggle */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div className="flex flex-col items-start gap-5 max-w-2xl">
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] text-balance">
              Clear investment. Built to pay for itself.
            </h2>
            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-xl">
              Every engagement starts with a fixed build scope. Add ongoing growth & automation retainers only when you need them.
            </p>
          </div>

          <div
            role="group"
            aria-label="Retainer billing cycle"
            className="inline-flex items-center p-1 rounded-full border border-foreground/15 bg-card self-start lg:self-end"
          >
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer ${
                billing === "monthly"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-medium transition-colors cursor-pointer ${
                billing === "annual"
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual · Save 15%
            </button>
          </div>
        </Reveal>

        {/* 3-Column Monochrome Tiers */}
        <div className="grid lg:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 90} className="h-full">
              <article
                className={`relative flex flex-col justify-between h-full p-8 lg:p-10 rounded-3xl border transition-colors ${
                  tier.featured
                    ? "bg-foreground text-background border-foreground"
                    : "bg-card text-foreground border-foreground/10 hover:border-foreground/30"
                }`}
              >
                <div className="flex flex-col gap-6">
                  {/* Top row */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] ${
                        tier.featured ? "text-background/50" : "text-muted-foreground"
                      }`}
                    >
                      {tier.index} / {tier.tagline.toUpperCase()}
                    </span>
                    {tier.featured && (
                      <span className="text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-background/25">
                        Recommended
                      </span>
                    )}
                  </div>

                  {/* Title & Summary */}
                  <div className="flex flex-col gap-2">
                    <h3 className="text-3xl lg:text-4xl font-display tracking-tight">{tier.name}</h3>
                    <p className={`text-sm leading-relaxed ${tier.featured ? "text-background/70" : "text-muted-foreground"}`}>
                      {tier.summary}
                    </p>
                  </div>

                  {/* Price */}
                  <div
                    className={`py-6 border-y ${
                      tier.featured ? "border-background/15" : "border-foreground/10"
                    }`}
                  >
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <span className="text-5xl font-display tracking-tight tabular-nums">
                        {tier.setupFee}
                      </span>
                      <span className={`text-sm ${tier.featured ? "text-background/70" : "text-muted-foreground"}`}>
                        {formatMonthly(tier.monthlyRate)}
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 block text-[11px] uppercase tracking-[0.18em] ${
                        tier.featured ? "text-background/50" : "text-muted-foreground"
                      }`}
                    >
                      {tier.periodLabel}
                    </span>
                    {"usageNote" in tier && tier.usageNote && (
                      <span
                        className={`mt-2 block text-xs ${
                          tier.featured ? "text-background/75" : "text-foreground/75"
                        }`}
                      >
                        {tier.usageNote}
                      </span>
                    )}
                  </div>

                  {/* Deliverables */}
                  <ul className="flex flex-col gap-3.5">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-snug">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            tier.featured ? "text-background" : "text-foreground"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={() => openContact({ plan: tier.name })}
                  className={`mt-10 inline-flex items-center justify-between pl-6 pr-3 h-14 rounded-full text-sm font-medium group cursor-pointer ${
                    tier.featured
                      ? "bg-background text-foreground"
                      : "bg-foreground text-background"
                  }`}
                >
                  <PillCtaContent icon="arrow-up-right" inverted={tier.featured}>
                    Start with {tier.name}
                  </PillCtaContent>
                </button>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Standalone AI Receptionist Pricing */}
        <Reveal delay={140}>
          <div className="mt-6 p-8 lg:p-10 rounded-3xl border border-foreground/15 bg-card flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-4 max-w-xl">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  Standalone · AI Receptionist
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-foreground/20">
                  No website build required
                </span>
              </div>
              <h3 className="text-2xl lg:text-4xl font-display tracking-tight">
                24/7 AI Receptionist
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Answer every call on the first ring, book appointments directly into your calendar, and receive instant transcripts and summaries.
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-1">
                {[
                  "1,200 AI call minutes/mo included",
                  "$0.40/min for additional minutes",
                  "Calendar sync & SMS confirmations",
                  "Custom routing & live call transfers",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm">
                    <Check className="w-4 h-4 shrink-0 text-foreground" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col lg:items-end gap-4 shrink-0 pt-6 lg:pt-0 border-t lg:border-t-0 border-foreground/10">
              <div className="flex flex-col lg:items-end">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-display tracking-tight tabular-nums">
                    ${billing === "annual" ? Math.round(399 * 0.85) : 399}
                  </span>
                  <span className="text-sm text-muted-foreground">/mo</span>
                </div>
                <span className="mt-1 text-xs text-muted-foreground">
                  1,200 mins included + $0.40/min
                </span>
              </div>
              <button
                type="button"
                onClick={() => openContact({ service: "AI Receptionist", plan: "Complete" })}
                className="inline-flex items-center justify-center pl-6 pr-3 h-14 rounded-full bg-foreground text-background text-sm font-medium cursor-pointer group"
              >
                <PillCtaContent icon="arrow-up-right">Get AI Receptionist</PillCtaContent>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Custom Scope Banner */}
        <Reveal delay={160}>
          <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 lg:p-10 rounded-3xl border border-dashed border-foreground/25">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Custom Scope
              </span>
              <h3 className="text-2xl lg:text-3xl font-display tracking-tight">
                Multi-location or bespoke build?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                Need a custom integration, e-commerce storefront, or a single standalone service? We&apos;ll scope a tailored plan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openContact({ plan: "Custom" })}
              className="shrink-0 inline-flex items-center justify-center pl-6 pr-3 h-14 rounded-full border border-foreground/25 hover:bg-foreground hover:text-background text-sm font-medium transition-colors cursor-pointer group"
            >
              <PillCtaContent icon="arrow-up-right" outline>
                Request a custom quote
              </PillCtaContent>
            </button>
          </div>
        </Reveal>

        <Reveal delay={180}>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            All plans are subject to our{" "}
            <Link href="/terms" className="text-foreground underline underline-offset-4 hover:no-underline">
              Terms and Conditions
            </Link>{" "}
            and{" "}
            <Link href="/refund-policy" className="text-foreground underline underline-offset-4 hover:no-underline">
              Refund &amp; Cancellation Policy
            </Link>
            . AI Receptionist plans include 1,200 AI call minutes/mo; additional usage is billed at $0.40/min.
          </p>
        </Reveal>

        {/* Monochrome ROI / Value Estimator (Screenshot-style centered card) */}
        <Reveal delay={200} className="mt-24 lg:mt-32">
          <div className="flex flex-col items-center text-center gap-4 mb-10">
            <SectionLabel>ROI Calculator</SectionLabel>
            <h3 className="text-3xl md:text-5xl font-display tracking-tight leading-[1.02] text-balance max-w-2xl">
              What Are Missed Inquiries Really Costing You?
            </h3>
            <p className="text-sm md:text-base text-muted-foreground max-w-lg">
              Adjust the sliders to see your estimated monthly revenue recovery.
            </p>
          </div>

          <div className="max-w-xl mx-auto rounded-3xl border border-foreground/10 bg-card p-6 md:p-8 flex flex-col gap-6 shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
            {/* Slider 1 */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="bw-missed-calls" className="font-medium text-foreground">
                  Missed inquiries per week
                </label>
                <span className="font-mono font-medium text-foreground tabular-nums">{missedCalls}</span>
              </div>
              <input
                id="bw-missed-calls"
                type="range"
                min={2}
                max={50}
                step={1}
                value={missedCalls}
                onChange={(e) => setMissedCalls(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-foreground/15 accent-foreground"
              />
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>2/week</span>
                <span>50/week</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="bw-avg-value" className="font-medium text-foreground">
                  Average client value
                </label>
                <span className="font-mono font-medium text-foreground tabular-nums">
                  ${avgValue.toLocaleString()}
                </span>
              </div>
              <input
                id="bw-avg-value"
                type="range"
                min={200}
                max={2000}
                step={50}
                value={avgValue}
                onChange={(e) => setAvgValue(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-foreground/15 accent-foreground"
              />
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>$200</span>
                <span>$2,000</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="bw-conversion-rate" className="font-medium text-foreground">
                  Inquiry-to-client rate
                </label>
                <span className="font-mono font-medium text-foreground tabular-nums">{conversionRate}%</span>
              </div>
              <input
                id="bw-conversion-rate"
                type="range"
                min={20}
                max={80}
                step={5}
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-foreground/15 accent-foreground"
              />
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>20%</span>
                <span>80%</span>
              </div>
            </div>

            {/* Inverted B&W Summary Box */}
            <div className="rounded-2xl bg-foreground text-background px-6 py-7 text-center flex flex-col items-center gap-1.5">
              <span className="text-xs text-background/70">You&apos;re potentially leaving</span>
              <span className="text-4xl md:text-5xl font-display tracking-tight tabular-nums">
                ${estimatedMonthlyGain.toLocaleString()}
              </span>
              <span className="text-xs text-background/70">on the table every month</span>
              <div className="w-full border-t border-background/15 mt-3 pt-3">
                <p className="text-xs text-background/80">
                  At ${completeMonthly}/mo, Complete pays for itself in {paybackDays}{" "}
                  {paybackDays === 1 ? "day" : "days"}.
                </p>
              </div>
            </div>

            {/* Centered Monochrome CTA */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => openContact({ service: "AI Receptionist", plan: "Complete" })}
                className="inline-flex items-center justify-center pl-6 pr-3 h-12 rounded-full bg-foreground text-background text-sm font-medium cursor-pointer group"
              >
                <PillCtaContent icon="arrow-up-right">
                  Recover That Revenue: Book a Demo
                </PillCtaContent>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
