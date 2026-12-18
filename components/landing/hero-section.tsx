"use client";

import { useEffect, useState } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { AnimatedSphere } from "./animated-sphere";
import { serviceNames } from "@/lib/site";

const headlineWords = ["We", "Help", "Businesses", "Grow", "Online."];

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="top" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[820px] lg:h-[820px] opacity-30 pointer-events-none" aria-hidden="true">
        <AnimatedSphere />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30" aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div key={`h-${i}`} className="absolute h-px bg-foreground/10 left-0 right-0" style={{ top: `${12.5 * (i + 1)}%` }} />
        ))}
        {[...Array(12)].map((_, i) => (
          <div key={`v-${i}`} className="absolute w-px bg-foreground/10 top-0 bottom-0" style={{ left: `${(100 / 12) * (i + 1)}%` }} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-12 pt-36 pb-40 lg:pt-44">
        <div className={`mb-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span className="w-8 h-px bg-foreground/30" />
            Digital growth agency
          </span>
        </div>

        <h1 className="mb-12 text-[clamp(3rem,10vw,9rem)] font-display leading-[0.92] tracking-tight max-w-[12ch] text-balance">
          {headlineWords.map((word, i) => (
            <span key={word} className="inline-block overflow-hidden align-bottom pb-[0.08em]">
              <span
                className={`inline-block transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                } ${word === "Online." ? "italic" : ""}`}
                style={{ transitionDelay: `${150 + i * 90}ms` }}
              >
                {word}
                {i < headlineWords.length - 1 ? "\u00A0" : ""}
              </span>
            </span>
          ))}
        </h1>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-24 items-end">
          <p
            className={`text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl text-pretty transition-all duration-700 delay-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            We design high-converting websites, get you found on Google, and automate the busywork with 24/7 online
            booking and an AI receptionist that never misses a call. One partner for everything that brings customers
            through your door.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-4 transition-all duration-700 delay-[850ms] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base font-medium rounded-full group transition-colors"
            >
              Get Started
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 h-14 px-8 text-base rounded-full border border-foreground/20 hover:bg-foreground/5 transition-colors group"
            >
              Explore Our Services
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      <div
        className={`absolute bottom-10 left-0 right-0 border-y border-foreground/10 py-5 overflow-hidden transition-opacity duration-700 delay-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        <div className="flex gap-12 marquee whitespace-nowrap w-max">
          {[...Array(2)].map((_, copy) => (
            <div key={copy} className="flex items-center gap-12">
              {[...serviceNames, ...serviceNames].map((name, i) => (
                <span key={`${copy}-${i}`} className="flex items-center gap-12 text-2xl lg:text-3xl font-display">
                  {name}
                  <span className="w-1.5 h-1.5 rounded-full bg-foreground/30" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
