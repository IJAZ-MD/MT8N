import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { legalLinks, site } from "@/lib/site";

export interface LegalSectionItem {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  currentPath: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSectionItem[];
  headerAction?: ReactNode;
}

export function LegalPageLayout({
  currentPath,
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  sections,
  headerAction,
}: LegalPageLayoutProps) {
  return (
    <>
      <Navigation />
      <main className="relative min-h-screen pt-32 pb-24 lg:pt-40 lg:pb-32">
        <article className="max-w-[920px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to home
            </Link>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
              Last updated: {lastUpdated}
            </span>
          </div>

          <header className="flex flex-col gap-4 pb-10 border-b border-foreground/10">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </span>
            <h1 className="text-4xl md:text-6xl font-display tracking-tight leading-[0.98]">
              {title}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
              {subtitle}
            </p>
            {headerAction ? <div className="pt-2">{headerAction}</div> : null}
          </header>

          <nav
            aria-label="Legal & Privacy Center"
            className="py-5 border-b border-foreground/10 flex flex-wrap items-center gap-2"
          >
            {legalLinks.map((item) => {
              const active = item.href === currentPath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? "bg-foreground text-background"
                      : "border border-foreground/15 text-muted-foreground hover:text-foreground hover:border-foreground/35"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="divide-y divide-foreground/10">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="py-8 flex flex-col gap-3 scroll-mt-28">
                <h2 className="text-xl md:text-2xl font-display tracking-tight">{section.title}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-1 flex flex-col gap-2 pl-5 list-disc text-sm md:text-base text-muted-foreground leading-relaxed">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <footer className="mt-10 pt-8 border-t border-foreground/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted-foreground">
            <p className="max-w-xl leading-relaxed">
              This document is provided for transparency regarding {site.fullName} services and is not a substitute for
              independent legal advice.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="shrink-0 text-sm text-foreground underline underline-offset-4 hover:no-underline"
            >
              {site.email}
            </a>
          </footer>
        </article>
      </main>
      <FooterSection />
    </>
  );
}
