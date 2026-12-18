"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Mail, AtSign, MapPin, Check, ArrowRight } from "lucide-react";
import { Reveal, SectionLabel } from "./reveal";
import { site, serviceNames, planNames, socialLinks } from "@/lib/site";
import { CONTACT_INTENT_EVENT, type ContactIntent } from "@/lib/contact-intent";

const timeOptions = ["9:00 AM", "10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

type FormState = {
  name: string;
  email: string;
  phone: string;
  business: string;
  services: string[];
  plan: string;
  date: string;
  time: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  business: "",
  services: [],
  plan: "",
  date: "",
  time: "",
  message: "",
};

const fieldClass =
  "w-full h-12 px-4 rounded-xl border border-foreground/15 bg-background text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground focus-visible:ring-2 focus-visible:ring-foreground/10 aria-[invalid=true]:border-destructive";

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleIntent = (event: Event) => {
      const intent = (event as CustomEvent<ContactIntent>).detail ?? {};
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        services:
          intent.service && !prev.services.includes(intent.service) ? [...prev.services, intent.service] : prev.services,
        plan: intent.plan ?? prev.plan,
        date: intent.date ?? prev.date,
        time: intent.time ?? prev.time,
      }));
    };
    window.addEventListener(CONTACT_INTENT_EVENT, handleIntent);
    return () => window.removeEventListener(CONTACT_INTENT_EVENT, handleIntent);
  }, []);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const toggleService = (service: string) => {
    update(
      "services",
      form.services.includes(service) ? form.services.filter((s) => s !== service) : [...form.services, service],
    );
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (form.phone && !/^[+()\d\s.-]{7,20}$/.test(form.phone.trim())) next.phone = "Please enter a valid phone number.";
    if (form.message.length > 2000) next.message = "Please keep your message under 2,000 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    const lines = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone && `Phone: ${form.phone.trim()}`,
      form.business && `Business: ${form.business.trim()}`,
      form.services.length > 0 && `Interested in: ${form.services.join(", ")}`,
      form.plan && `Package: ${form.plan}`,
      (form.date || form.time) && `Preferred consultation: ${[form.date, form.time].filter(Boolean).join(" at ")}`,
      form.message && `\n${form.message.trim()}`,
    ].filter(Boolean);

    const subject = `Consultation request from ${form.business.trim() || form.name.trim()}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-36 scroll-mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-16">
        <Reveal className="lg:col-span-5 flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <SectionLabel>Contact</SectionLabel>
            <h2 className="text-5xl md:text-7xl font-display tracking-tight leading-[0.92] text-balance">
              {"Let's grow your business."}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md text-pretty">
              {"Book a free 30-minute consultation. We'll review your current online presence and show you exactly where new customers are slipping away."}
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {["Free website & SEO audit on the call", "Clear recommendations, no obligation", "Response within one business day"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Check className="w-4 h-4 text-foreground/60" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 pt-8 border-t border-foreground/10">
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 group">
              <Mail className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              <span className="group-hover:underline underline-offset-4">{site.email}</span>
            </a>
            <p className="flex items-center gap-4 text-muted-foreground">
              <MapPin className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
              {site.location}
            </p>
            <div className="flex items-start gap-4">
              <AtSign className="w-5 h-5 mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Follow us">
                {socialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      {social.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="rounded-3xl border border-foreground/10 bg-card p-6 md:p-10">
            {submitted ? (
              <div className="flex flex-col items-center text-center gap-6 py-16" role="status">
                <span className="flex items-center justify-center w-16 h-16 rounded-full bg-foreground text-background">
                  <Check className="w-7 h-7" aria-hidden="true" />
                </span>
                <h3 className="text-3xl font-display tracking-tight">Almost there</h3>
                <p className="text-muted-foreground leading-relaxed max-w-md">
                  {"Your email app should have opened with your request ready to send. Hit send and we'll be in touch within one business day."}
                </p>
                <p className="text-sm text-muted-foreground">
                  {"Nothing opened? Email us directly at "}
                  <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-4">
                    {site.email}
                  </a>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialState);
                  }}
                  className="text-sm border-b border-foreground/30 hover:border-foreground pb-1"
                >
                  Start a new request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field id="name" label="Full name" required error={errors.name}>
                    <input id="name" name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={(e) => update("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={fieldClass} placeholder="Jane Smith" />
                  </Field>
                  <Field id="email" label="Email" required error={errors.email}>
                    <input id="email" name="email" type="email" autoComplete="email" required maxLength={150} value={form.email} onChange={(e) => update("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} className={fieldClass} placeholder="jane@business.com" />
                  </Field>
                  <Field id="phone" label="Phone" error={errors.phone}>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} value={form.phone} onChange={(e) => update("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} className={fieldClass} placeholder="(555) 000-0000" />
                  </Field>
                  <Field id="business" label="Business name">
                    <input id="business" name="business" autoComplete="organization" maxLength={120} value={form.business} onChange={(e) => update("business", e.target.value)} className={fieldClass} placeholder="Your business" />
                  </Field>
                </div>

                <fieldset className="flex flex-col gap-3">
                  <legend className="text-sm font-medium mb-3">{"What are you interested in?"}</legend>
                  <div className="flex flex-wrap gap-2">
                    {serviceNames.map((service) => {
                      const active = form.services.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(service)}
                          className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border text-sm transition-colors ${
                            active ? "bg-foreground text-background border-foreground" : "border-foreground/15 hover:border-foreground/40"
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid sm:grid-cols-3 gap-5">
                  <Field id="plan" label="Package">
                    <select id="plan" name="plan" value={form.plan} onChange={(e) => update("plan", e.target.value)} className={fieldClass}>
                      <option value="">Not sure yet</option>
                      {planNames.map((plan) => (
                        <option key={plan} value={plan}>
                          {plan}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="date" label="Preferred date">
                    <input id="date" name="date" type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className={fieldClass} />
                  </Field>
                  <Field id="time" label="Preferred time">
                    <select id="time" name="time" value={form.time} onChange={(e) => update("time", e.target.value)} className={fieldClass}>
                      <option value="">Any time</option>
                      {timeOptions.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field id="message" label="Tell us about your goals" error={errors.message}>
                  <textarea id="message" name="message" rows={4} maxLength={2000} value={form.message} onChange={(e) => update("message", e.target.value)} aria-invalid={!!errors.message} className={`${fieldClass} h-auto py-3 resize-none`} placeholder="What would you like to improve? More calls, more bookings, better rankings..." />
                </Field>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 h-14 rounded-full bg-foreground text-background font-medium hover:bg-foreground/90 group transition-colors"
                >
                  Book my free consultation
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
                <p className="text-xs text-muted-foreground text-center">
                  {"We'll never share your details. No spam, ever."}
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && <span className="text-muted-foreground"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
