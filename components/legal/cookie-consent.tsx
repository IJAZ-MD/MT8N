"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  COOKIE_CONSENT_UPDATED_EVENT,
  COOKIE_POLICY_VERSION,
  OPEN_COOKIE_SETTINGS_EVENT,
  getStoredConsent,
  openCookieSettings,
  saveCookieConsent,
  type CookieConsentPreferences,
} from "@/lib/cookie-consent";

function ToggleSwitch({
  id,
  checked,
  disabled = false,
  label,
  onChange,
}: {
  id: string;
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange?: (next: boolean) => void;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 ${
        disabled
          ? "cursor-not-allowed border-foreground/20 bg-foreground/80 opacity-65"
          : checked
            ? "cursor-pointer border-foreground bg-foreground"
            : "cursor-pointer border-foreground/25 bg-muted"
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-background shadow-sm transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export function CookieConsentManager() {
  const [hydrated, setHydrated] = useState(false);
  const [storedConsent, setStoredConsent] = useState<CookieConsentPreferences | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const existing = getStoredConsent();
    setStoredConsent(existing);
    if (!existing) {
      setShowBanner(true);
    } else {
      setAnalyticsEnabled(existing.analytics);
      setMarketingEnabled(existing.marketing);
    }
    setHydrated(true);

    const handleOpenSettings = () => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      const current = getStoredConsent();
      setAnalyticsEnabled(current?.analytics ?? false);
      setMarketingEnabled(current?.marketing ?? false);
      setShowModal(true);
    };

    const handleConsentUpdate = (event: Event) => {
      const detail = (event as CustomEvent<CookieConsentPreferences>).detail ?? getStoredConsent();
      setStoredConsent(detail);
      if (detail) {
        setAnalyticsEnabled(detail.analytics);
        setMarketingEnabled(detail.marketing);
      }
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    window.addEventListener(COOKIE_CONSENT_UPDATED_EVENT, handleConsentUpdate);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
      window.removeEventListener(COOKIE_CONSENT_UPDATED_EVENT, handleConsentUpdate);
    };
  }, []);

  useEffect(() => {
    if (!showModal) return;

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal]);

  const closeModal = () => {
    setShowModal(false);
    const opener = previousFocusRef.current;
    previousFocusRef.current = null;
    if (opener && typeof opener.focus === "function") {
      window.setTimeout(() => opener.focus(), 10);
    }
  };

  const applyConsent = (selection: { analytics: boolean; marketing: boolean }) => {
    const saved = saveCookieConsent(selection);
    setStoredConsent(saved);
    setAnalyticsEnabled(saved.analytics);
    setMarketingEnabled(saved.marketing);
    setShowBanner(false);
    setShowModal(false);
    const opener = previousFocusRef.current;
    previousFocusRef.current = null;
    if (opener && typeof opener.focus === "function") {
      window.setTimeout(() => opener.focus(), 10);
    }
  };

  if (!hydrated) return null;

  return (
    <>
      {showBanner && !showModal && (
        <aside
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[460px] z-50 rounded-2xl border border-foreground/15 bg-background/95 backdrop-blur-xl text-foreground shadow-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-muted/60">
                <ShieldCheck className="h-4 w-4 text-foreground" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h2 className="text-base font-medium tracking-tight text-foreground">
                  Cookie &amp; Privacy Preferences
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  We use essential cookies to keep this site secure and functional. With your permission, we also use
                  optional analytics cookies to measure performance. Optional tracking stays off unless you opt in.{" "}
                  <Link href="/cookie-policy" className="text-foreground underline underline-offset-4 hover:no-underline">
                    Cookie Policy
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => applyConsent({ analytics: true, marketing: true })}
                className="flex-1 inline-flex items-center justify-center h-10 px-4 rounded-full bg-foreground text-background hover:bg-foreground/90 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={() => applyConsent({ analytics: false, marketing: false })}
                className="flex-1 inline-flex items-center justify-center h-10 px-4 rounded-full border border-foreground/20 bg-background text-foreground hover:bg-foreground/5 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={() => {
                  previousFocusRef.current = document.activeElement as HTMLElement | null;
                  setShowModal(true);
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Customize Preferences
              </button>
            </div>
          </div>
        </aside>
      )}

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-foreground/45 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-settings-title"
            aria-describedby="cookie-settings-description"
            className="w-full sm:max-w-xl max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl border border-foreground/15 bg-background text-foreground shadow-2xl overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-foreground/10 shrink-0">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  Privacy Controls
                </span>
                <h2 id="cookie-settings-title" className="text-2xl font-display tracking-tight">
                  Customize Cookie Preferences
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close cookie preferences"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-4 overflow-y-auto flex-1">
              <p id="cookie-settings-description" className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Manage optional cookie categories below. You can update or withdraw consent anytime via{" "}
                <Link
                  href="/cookie-policy"
                  onClick={() => setShowModal(false)}
                  className="text-foreground underline underline-offset-4 hover:no-underline"
                >
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy-policy"
                  onClick={() => setShowModal(false)}
                  className="text-foreground underline underline-offset-4 hover:no-underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                {/* Essential Cookies */}
                <div className="rounded-2xl border border-foreground/10 bg-muted/35 px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <label htmlFor="cookie-essential" className="text-sm font-medium text-foreground">
                        Essential Cookies
                      </label>
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] px-2 py-0.5 rounded-full border border-foreground/15 text-foreground/80">
                        Always Active
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug">
                      Required for security, navigation, and saving your privacy preferences.
                    </p>
                  </div>
                  <ToggleSwitch id="cookie-essential" checked={true} disabled label="Essential cookies (always enabled)" />
                </div>

                {/* Analytics Cookies */}
                <div className="rounded-2xl border border-foreground/10 px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5">
                    <label htmlFor="cookie-analytics" className="text-sm font-medium text-foreground cursor-pointer">
                      Analytics Cookies
                    </label>
                    <p className="text-xs text-muted-foreground leading-snug">
                      Measures aggregated site traffic and page performance to improve the experience.
                    </p>
                  </div>
                  <ToggleSwitch
                    id="cookie-analytics"
                    checked={analyticsEnabled}
                    label="Analytics cookies"
                    onChange={setAnalyticsEnabled}
                  />
                </div>

                {/* Marketing Cookies */}
                <div className="rounded-2xl border border-foreground/10 px-4 py-3 flex items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5">
                    <label htmlFor="cookie-marketing" className="text-sm font-medium text-foreground cursor-pointer">
                      Marketing Cookies
                    </label>
                    <p className="text-xs text-muted-foreground leading-snug">
                      Used only if enabled for campaign attribution. Blocked unless you opt in.
                    </p>
                  </div>
                  <ToggleSwitch
                    id="cookie-marketing"
                    checked={marketingEnabled}
                    label="Marketing cookies"
                    onChange={setMarketingEnabled}
                  />
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-foreground/10 bg-muted/25 px-3.5 py-2 text-[11px] font-mono text-muted-foreground flex flex-wrap items-center justify-between gap-2">
                <span>
                  {storedConsent ? `Saved: ${new Date(storedConsent.timestamp).toLocaleString()}` : "Not yet saved"}
                </span>
                <span>Policy v{storedConsent?.policyVersion ?? COOKIE_POLICY_VERSION}</span>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-foreground/10 bg-background shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => applyConsent({ analytics: false, marketing: false })}
                className="inline-flex items-center justify-center h-10 px-4 rounded-full border border-foreground/20 text-xs font-medium uppercase tracking-[0.12em] hover:bg-foreground/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
              >
                Reject Optional
              </button>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyConsent({ analytics: analyticsEnabled, marketing: marketingEnabled })}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-full border border-foreground text-xs font-medium uppercase tracking-[0.12em] hover:bg-foreground/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                >
                  Save Preferences
                </button>
                <button
                  type="button"
                  onClick={() => applyConsent({ analytics: true, marketing: true })}
                  className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-foreground text-background text-xs font-medium uppercase tracking-[0.12em] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function CookieSettingsButton({
  className = "",
  children = "Cookie Settings",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {children}
    </button>
  );
}
