"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site, socialLinks } from "@/lib/site";
import { PillCtaContent } from "./pill-cta";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed z-50 transition-[top,left,right] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled ? "top-4 left-4 right-4" : "top-0 left-0 right-0"
      }`}
    >
      <nav
        aria-label="Main"
        className={`relative z-50 mx-auto transition-[background-color,border-color,box-shadow,border-radius,max-width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div
          className={`flex items-center justify-between transition-[height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          <a href="/" className="flex items-center gap-2.5" aria-label={`${site.fullName} home`}>
            <span className={`font-brand italic font-bold tracking-[0.02em] transition-all duration-500 ${isScrolled ? "text-xl" : "text-2xl"}`}>
              {site.name}
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-foreground/20" aria-hidden="true" />
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              {site.suffix}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href={socialLinks[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-foreground transition-colors"
            >
              {socialLinks[0].handle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
            <a
              href="/#contact"
              className={`inline-flex items-center justify-center bg-foreground text-background rounded-full font-medium transition-all duration-500 group ${
                isScrolled ? "pl-3.5 pr-1.5 h-8 text-xs" : "pl-5 pr-2 h-10 text-sm"
              }`}
            >
              <PillCtaContent compact={isScrolled}>Get Started</PillCtaContent>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="lg:hidden p-2 -mr-2"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 bg-background z-40 transition-opacity duration-500 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="flex flex-col h-full px-8 pt-28 pb-8 overflow-y-auto">
          <div className="flex-1 flex flex-col justify-center gap-6">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-4xl font-display text-foreground hover:text-muted-foreground transition-all duration-500 ${
                  isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? `${i * 60}ms` : "0ms" }}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-8 border-t border-foreground/10">
            <a
              href="/#contact"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center bg-foreground text-background rounded-full h-14 text-base font-medium"
            >
              Get Started
            </a>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-3">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
