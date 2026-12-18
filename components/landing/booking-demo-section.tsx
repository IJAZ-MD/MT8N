"use client";

import { useEffect, useState } from "react";
import { Check, Bell, Mail, CalendarClock, ArrowRight, RefreshCw } from "lucide-react";
import { Reveal, SectionLabel } from "./reveal";
import { openContact } from "@/lib/contact-intent";

const timeSlots = ["9:00 AM", "10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

function getUpcomingWeekdays(count: number) {
  const days: Date[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const weekday = cursor.getDay();
    if (weekday !== 0 && weekday !== 6) days.push(new Date(cursor));
  }
  return days;
}

function isTaken(dayIndex: number, slotIndex: number) {
  return (dayIndex * 3 + slotIndex * 2) % 5 === 0;
}

const features = [
  { icon: CalendarClock, title: "Real-time availability", description: "Customers only see open slots, so double bookings never happen." },
  { icon: Mail, title: "Instant confirmations", description: "Every booking triggers a branded email and SMS confirmation." },
  { icon: Bell, title: "Automatic reminders", description: "Reminders before each appointment dramatically cut no-shows." },
  { icon: RefreshCw, title: "Self-serve rescheduling", description: "Customers can reschedule or cancel without calling you." },
];

export function BookingDemoSection() {
  const [days, setDays] = useState<Date[]>([]);
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    setDays(getUpcomingWeekdays(5));
  }, []);

  const selectedDay = days[dayIndex];
  const dayLabel = selectedDay?.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  const isoDate = selectedDay
    ? `${selectedDay.getFullYear()}-${String(selectedDay.getMonth() + 1).padStart(2, "0")}-${String(selectedDay.getDate()).padStart(2, "0")}`
    : undefined;

  return (
    <section id="booking" className="relative py-24 lg:py-36 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <Reveal className="order-2 lg:order-1">
          <div className="rounded-3xl border border-foreground/10 bg-card shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-5 border-b border-foreground/10">
              <div className="flex flex-col">
                <span className="text-sm font-medium">Free growth consultation</span>
                <span className="text-xs text-muted-foreground">30 minutes · Video call</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Try it live</span>
            </div>

            {confirmed && selectedDay && slot ? (
              <div className="flex flex-col items-center text-center gap-6 px-6 py-12 animate-in fade-in zoom-in-95 duration-500">
                <span className="flex items-center justify-center w-16 h-16 rounded-full bg-foreground text-background">
                  <Check className="w-7 h-7" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-3xl font-display tracking-tight">{"Slot selected"}</h3>
                  <p className="text-muted-foreground">
                    {dayLabel} at {slot}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                  {"This is how your customers experience booking. Send us your details and we'll confirm this consultation time."}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => openContact({ date: isoDate, time: slot, service: "24/7 Booking System" })}
                    className="inline-flex items-center justify-center gap-2 bg-foreground text-background hover:bg-foreground/90 px-6 h-12 rounded-full text-sm font-medium transition-colors"
                  >
                    Request this time
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(false);
                      setSlot(null);
                    }}
                    className="inline-flex items-center justify-center px-6 h-12 rounded-full text-sm border border-foreground/20 hover:bg-foreground/5 transition-colors"
                  >
                    Pick another
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-8 p-6">
                <fieldset className="flex flex-col gap-3">
                  <legend className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Choose a day</legend>
                  <div className="grid grid-cols-5 gap-2">
                    {days.length === 0
                      ? [...Array(5)].map((_, i) => <div key={i} className="h-20 rounded-xl bg-muted animate-pulse" />)
                      : days.map((day, i) => (
                          <button
                            key={day.toISOString()}
                            type="button"
                            aria-pressed={i === dayIndex}
                            onClick={() => {
                              setDayIndex(i);
                              setSlot(null);
                            }}
                            className={`flex flex-col items-center justify-center gap-1 h-20 rounded-xl border text-sm transition-colors ${
                              i === dayIndex
                                ? "bg-foreground text-background border-foreground"
                                : "border-foreground/10 hover:border-foreground/40"
                            }`}
                          >
                            <span className="text-xs opacity-70">{day.toLocaleDateString(undefined, { weekday: "short" })}</span>
                            <span className="text-2xl font-display">{day.getDate()}</span>
                          </button>
                        ))}
                  </div>
                </fieldset>

                <fieldset className="flex flex-col gap-3">
                  <legend className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">Choose a time</legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {timeSlots.map((time, i) => {
                      const taken = isTaken(dayIndex, i);
                      return (
                        <button
                          key={time}
                          type="button"
                          disabled={taken || days.length === 0}
                          aria-pressed={slot === time}
                          onClick={() => setSlot(time)}
                          className={`h-12 rounded-xl border text-sm transition-colors disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${
                            slot === time
                              ? "bg-foreground text-background border-foreground"
                              : "border-foreground/10 hover:border-foreground/40"
                          }`}
                        >
                          {time}
                          {taken && <span className="sr-only"> (unavailable)</span>}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <button
                  type="button"
                  disabled={!slot}
                  onClick={() => setConfirmed(true)}
                  className="h-14 rounded-full bg-foreground text-background font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-foreground/90 transition-colors"
                >
                  {slot ? `Book ${slot}` : "Select a time"}
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <div className="order-1 lg:order-2 flex flex-col gap-8">
          <Reveal className="flex flex-col gap-6">
            <SectionLabel>24/7 Booking System · Live demo</SectionLabel>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display tracking-tight leading-[0.95] text-balance">
              Bookings while you sleep.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg text-pretty">
              Give customers the convenience of booking in seconds, from any device, at any hour. Try the widget: it
              works exactly like the system we install on your website.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {features.map((feature, i) => (
              <Reveal key={feature.title} delay={i * 80} className="flex flex-col gap-3">
                <feature.icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="font-medium">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
