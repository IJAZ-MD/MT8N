"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneCall, RotateCcw, CalendarCheck, MessageSquareText, Languages, PhoneForwarded } from "lucide-react";
import { useInView, SectionLabel } from "./reveal";
import { openContact } from "@/lib/contact-intent";
import { PillCtaContent } from "./pill-cta";

type Line = { speaker: "caller" | "ai"; text: string };

const transcript: Line[] = [
  { speaker: "ai", text: "Good evening, thanks for calling Brightside Dental. How can I help you today?" },
  { speaker: "caller", text: "Hi, do you have anything available for a cleaning this Thursday?" },
  { speaker: "ai", text: "Let me check. Thursday I have 10:30 AM or 3:15 PM open. Which works better for you?" },
  { speaker: "caller", text: "3:15 would be perfect." },
  { speaker: "ai", text: "Great. Could I get your full name and the best number to reach you?" },
  { speaker: "caller", text: "Maria Lopez, 555-0182." },
  {
    speaker: "ai",
    text: "You're all set, Maria. Thursday at 3:15 PM. I've texted you a confirmation, and you'll get a reminder the day before.",
  },
];

const capabilities = [
  { icon: PhoneCall, label: "Answers instantly, day or night" },
  { icon: CalendarCheck, label: "Books straight into your calendar" },
  { icon: MessageSquareText, label: "Sends texts, summaries & transcripts" },
  { icon: PhoneForwarded, label: "Transfers urgent calls to your team" },
  { icon: Languages, label: "Speaks naturally in multiple languages" },
];

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function AiReceptionistSection() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const [visibleCount, setVisibleCount] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [runId, setRunId] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const finished = visibleCount >= transcript.length;

  useEffect(() => {
    if (!inView) return;
    setVisibleCount(0);
    setSeconds(0);
    const timers = transcript.map((_, i) => window.setTimeout(() => setVisibleCount(i + 1), 600 + i * 1900));
    return () => timers.forEach(clearTimeout);
  }, [inView, runId]);

  useEffect(() => {
    if (!inView || finished) return;
    const interval = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [inView, finished, runId]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [visibleCount]);

  return (
    <section
      id="ai-receptionist"
      className="relative py-24 lg:py-36 bg-foreground text-background overflow-hidden scroll-mt-20"
    >
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="absolute w-px bg-background top-0 bottom-0" style={{ left: `${(100 / 6) * (i + 1)}%` }} />
        ))}
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="flex flex-col gap-8">
          <SectionLabel inverted>AI Receptionist · Live demo</SectionLabel>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] text-balance">
            Never miss another call. <span className="italic text-background/60">Ever.</span>
          </h2>
          <p className="text-lg text-background/70 leading-relaxed max-w-lg text-pretty">
            Most callers who reach voicemail never call back. Our AI receptionist picks up on the first ring, answers
            questions about your business, and books the appointment while you focus on the work in front of you.
          </p>
          <ul className="flex flex-col gap-4">
            {capabilities.map((cap) => (
              <li key={cap.label} className="flex items-center gap-4 text-background/90">
                <span className="flex items-center justify-center w-9 h-9 rounded-full border border-background/20">
                  <cap.icon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                {cap.label}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => openContact({ service: "AI Receptionist" })}
              className="inline-flex items-center justify-center bg-background text-foreground pl-6 pr-3 h-14 rounded-full font-medium group cursor-pointer"
            >
              <PillCtaContent inverted>Get your AI receptionist</PillCtaContent>
            </button>
            <span className="text-sm text-background/70">
              $399/mo · 1,200 mins included + $0.40/min
            </span>
          </div>
        </div>

        <div ref={ref} className="relative">
          <div className="rounded-3xl border border-background/15 bg-background/[0.04] backdrop-blur-sm overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-background/10">
              <div className="flex items-center gap-4">
                <span className="relative flex items-center justify-center w-11 h-11 rounded-full bg-background text-foreground">
                  <PhoneCall className="w-5 h-5" aria-hidden="true" />
                  {!finished && inView && (
                    <span className="absolute inset-0 rounded-full border border-background animate-ping" aria-hidden="true" />
                  )}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">Incoming call · Brightside Dental</span>
                  <span className="text-xs text-background/60">
                    {finished ? "Call ended · Appointment booked" : "AI Receptionist · Live"}
                  </span>
                </div>
              </div>
              <span className="text-sm tabular-nums text-background/70" aria-label="Call duration">
                {formatDuration(seconds)}
              </span>
            </div>

            <div
              ref={scrollRef}
              className="flex flex-col gap-4 px-6 py-6 h-[420px] overflow-y-auto"
              aria-live="polite"
              aria-label="Demo call transcript"
            >
              {transcript.slice(0, visibleCount).map((line, i) => (
                <div
                  key={`${runId}-${i}`}
                  className={`flex flex-col gap-1.5 max-w-[85%] animate-in fade-in slide-in-from-bottom-2 duration-500 ${
                    line.speaker === "ai" ? "self-start" : "self-end items-end"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-background/50">
                    {line.speaker === "ai" ? "AI Receptionist" : "Caller"}
                  </span>
                  <p
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      line.speaker === "ai"
                        ? "bg-background text-foreground rounded-tl-sm"
                        : "border border-background/20 text-background rounded-tr-sm"
                    }`}
                  >
                    {line.text}
                  </p>
                </div>
              ))}

              {!finished && inView && (
                <div className="flex items-center gap-1.5 px-1 py-2" aria-hidden="true">
                  {[0, 1, 2].map((dot) => (
                    <span
                      key={dot}
                      className="w-1.5 h-1.5 rounded-full bg-background/50 animate-bounce"
                      style={{ animationDelay: `${dot * 150}ms` }}
                    />
                  ))}
                </div>
              )}

              {finished && (
                <div className="mt-2 flex items-center gap-4 p-4 rounded-2xl border border-background/20 bg-background/[0.06] animate-in fade-in zoom-in-95 duration-500">
                  <CalendarCheck className="w-6 h-6 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <div className="flex flex-col text-sm">
                    <span className="font-medium">Appointment booked · Thursday, 3:15 PM</span>
                    <span className="text-background/60">Maria Lopez · Cleaning · SMS confirmation sent</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between px-6 py-4 border-t border-background/10">
              <span className="text-xs text-background/50">Sample conversation for demonstration</span>
              <button
                type="button"
                onClick={() => setRunId((id) => id + 1)}
                className="inline-flex items-center gap-2 text-xs text-background/80 hover:text-background transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Replay call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
