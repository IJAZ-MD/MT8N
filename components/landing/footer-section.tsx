import Link from "next/link";
import { AnimatedWave } from "./animated-wave";
import { legalLinks, site, socialLinks } from "@/lib/site";
import { socialIcons } from "./social-icons";
import { PillCtaContent } from "./pill-cta";
import { CookieSettingsButton } from "@/components/legal/cookie-consent";

const footerLinks = {
  Services: [
    { name: "Website Development", href: "/#services" },
    { name: "SEO Optimization", href: "/#services" },
    { name: "24/7 Booking System", href: "/#booking" },
    { name: "AI Receptionist", href: "/#ai-receptionist" },
  ],
  Company: [
    { name: "Why choose us", href: "/#why-us" },
    { name: "How it works", href: "/#how-it-works" },
    { name: "Our work", href: "/#work" },
    { name: "Pricing", href: "/#pricing" },
    { name: "FAQ", href: "/#faq" },
  ],
  Legal: legalLinks.map((link) => ({ name: link.name, href: link.href })),
  Contact: [
    { name: site.email, href: `mailto:${site.email}` },
    { name: "Book a consultation", href: "/#contact" },
  ],
};

export function FooterSection() {
  return (
    <footer className="relative bg-foreground text-background overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-64 opacity-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <AnimatedWave />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 py-20 lg:py-28 border-b border-background/10">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-display tracking-tight leading-[0.92] text-balance max-w-4xl">
            Ready to be the business customers find first?
          </h2>
          <a
            href="/#contact"
            className="shrink-0 inline-flex items-center justify-center bg-background text-foreground pl-6 pr-3 h-14 rounded-full font-medium group"
          >
            <PillCtaContent inverted>Get Started</PillCtaContent>
          </a>
        </div>

        <div className="py-16 grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
          <div className="col-span-2 flex flex-col gap-6">
            <a href="/" className="inline-flex items-center gap-3">
              <span className="text-3xl font-brand italic font-bold tracking-[0.02em]">{site.name}</span>
              <span className="h-4 w-px bg-background/20" aria-hidden="true" />
              <span className="text-[10px] uppercase tracking-[0.24em] text-background/50">{site.suffix}</span>
            </a>
            <p className="text-background/60 leading-relaxed max-w-xs">{site.description}</p>
            <ul className="flex flex-wrap gap-3" aria-label="Follow us">
              {socialLinks.map((link) => {
                const Icon = socialIcons[link.name];
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${site.fullName} on ${link.name}`}
                      title={link.name}
                      className="flex items-center justify-center w-10 h-10 rounded-full border border-background/15 text-background/70 hover:text-foreground hover:bg-background hover:border-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/60"
                    >
                      {Icon && <Icon className="w-4 h-4" aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <nav key={title} aria-label={title} className={title === "Contact" ? "col-span-2 md:col-span-1" : ""}>
              <h3 className="text-sm font-medium mb-6">{title}</h3>
              <ul className="flex flex-col gap-4">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith("/") && !link.href.startsWith("/#") ? (
                      <Link href={link.href} className="text-sm text-background/60 hover:text-background transition-colors">
                        {link.name}
                      </Link>
                    ) : (
                      <a href={link.href} className="text-sm text-background/60 hover:text-background transition-colors break-all">
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="py-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
          <p>{`\u00A9 ${new Date().getFullYear()} ${site.fullName}. All rights reserved.`}</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/terms-and-conditions" className="hover:text-background transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-background transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cancellation-refund-policy" className="hover:text-background transition-colors">
              Cancellation &amp; Refund Policy
            </Link>
            <CookieSettingsButton className="hover:text-background transition-colors cursor-pointer underline underline-offset-4 hover:no-underline">
              Cookie Settings
            </CookieSettingsButton>
          </div>
        </div>
      </div>
    </footer>
  );
}
