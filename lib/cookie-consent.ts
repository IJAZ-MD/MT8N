export const COOKIE_CONSENT_STORAGE_KEY = "mt8n_cookie_consent";
export const COOKIE_CONSENT_COOKIE_NAME = "mt8n_cookie_consent";
export const COOKIE_POLICY_VERSION = "2026-12-01";

export const COOKIE_CONSENT_UPDATED_EVENT = "mt8n:cookie-consent-updated";
export const OPEN_COOKIE_SETTINGS_EVENT = "mt8n:open-cookie-settings";

export type CookieCategory = "essential" | "analytics" | "marketing";

export interface CookieConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
  policyVersion: string;
}

function isValidPreferences(value: unknown): value is CookieConsentPreferences {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    record.essential === true &&
    typeof record.analytics === "boolean" &&
    typeof record.marketing === "boolean" &&
    typeof record.timestamp === "string" &&
    record.policyVersion === COOKIE_POLICY_VERSION
  );
}

export function getStoredConsent(): CookieConsentPreferences | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidPreferences(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(selection: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsentPreferences {
  const preferences: CookieConsentPreferences = {
    essential: true,
    analytics: Boolean(selection.analytics),
    marketing: Boolean(selection.marketing),
    timestamp: new Date().toISOString(),
    policyVersion: COOKIE_POLICY_VERSION,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage quota / private mode errors
    }

    try {
      const encoded = encodeURIComponent(
        JSON.stringify({
          v: preferences.policyVersion,
          a: preferences.analytics ? 1 : 0,
          m: preferences.marketing ? 1 : 0,
        }),
      );
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${COOKIE_CONSENT_COOKIE_NAME}=${encoded}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    } catch {
      // Ignore cookie write errors
    }

    window.dispatchEvent(
      new CustomEvent<CookieConsentPreferences>(COOKIE_CONSENT_UPDATED_EVENT, {
        detail: preferences,
      }),
    );
  }

  return preferences;
}

export function hasConsentFor(category: CookieCategory): boolean {
  if (category === "essential") return true;
  const stored = getStoredConsent();
  if (!stored) return false;
  return Boolean(stored[category]);
}

export function openCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}
