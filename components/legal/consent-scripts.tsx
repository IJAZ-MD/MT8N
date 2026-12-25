"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import {
  COOKIE_CONSENT_UPDATED_EVENT,
  getStoredConsent,
  type CookieConsentPreferences,
} from "@/lib/cookie-consent";

/**
 * Consent-gated script loader.
 *
 * Non-essential tracking (Vercel Analytics and any future analytics or
 * marketing tags) is only mounted after explicit user consent is recorded.
 * Essential functionality (security, navigation, form submission) always runs.
 */
export function ConsentScripts() {
  const [consent, setConsent] = useState<CookieConsentPreferences | null>(null);

  useEffect(() => {
    setConsent(getStoredConsent());

    const handleUpdate = (event: Event) => {
      const detail = (event as CustomEvent<CookieConsentPreferences>).detail;
      setConsent(detail ?? getStoredConsent());
    };

    window.addEventListener(COOKIE_CONSENT_UPDATED_EVENT, handleUpdate);
    return () => window.removeEventListener(COOKIE_CONSENT_UPDATED_EVENT, handleUpdate);
  }, []);

  if (!consent) return null;

  return (
    <>
      {/* Analytics Category: only loaded when analytics consent is granted */}
      {consent.analytics ? <Analytics /> : null}

      {/*
        Future optional integrations:
        - Analytics (e.g. Google Analytics): render <Script> only when `consent.analytics` is true.
        - Marketing (e.g. Meta Pixel, Google Ads): render <Script> only when `consent.marketing` is true.
      */}
    </>
  );
}
