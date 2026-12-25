import type { Metadata } from "next";
import { LegalPageLayout, type LegalSectionItem } from "@/components/legal/legal-page-layout";
import { CookieSettingsButton } from "@/components/legal/cookie-consent";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Cookie Policy | ${site.fullName}`,
  description: `How ${site.fullName} uses essential, functional, analytics, and marketing cookies, and how you can manage or withdraw your consent at any time.`,
  alternates: {
    canonical: "/cookie-policy",
  },
};

const sections: LegalSectionItem[] = [
  {
    id: "what-cookies-are",
    title: "1. What Cookies Are",
    paragraphs: [
      "Cookies are small text files stored on your browser or device when you visit a website. Along with similar browser storage technologies (such as localStorage), cookies help websites function reliably, remember your privacy choices, and—when you opt in—measure site performance.",
    ],
  },
  {
    id: "essential-cookies",
    title: "2. Essential Cookies (Always Active)",
    paragraphs: [
      "Essential cookies and local storage entries are strictly necessary for core website security, navigation, and saving your cookie consent preferences (including your consent status, timestamp, and policy version). Because the website cannot function properly or respect your privacy choices without them, essential cookies are always enabled and cannot be disabled.",
    ],
  },
  {
    id: "functional-cookies",
    title: "3. Functional Cookies",
    paragraphs: [
      "Functional technologies remember user-requested interface choices (such as form prefill intent when you select a service package on the page) to provide a smoother experience. We do not use functional storage for cross-site behavioral tracking.",
    ],
  },
  {
    id: "analytics-cookies",
    title: "4. Analytics Cookies (Optional)",
    paragraphs: [
      "Analytics technologies help us understand aggregated page traffic, loading performance, and how visitors navigate our site. Analytics scripts (such as Vercel Analytics) are blocked by default and only load after you grant Analytics consent via our Cookie Consent banner or Customize Preferences panel.",
    ],
  },
  {
    id: "marketing-cookies",
    title: "5. Marketing Cookies (Optional)",
    paragraphs: [
      "Marketing cookies are used to measure advertising campaign effectiveness or deliver relevant outreach if third-party marketing tags are enabled in the future. Marketing cookies remain completely disabled and blocked unless you explicitly opt in to Marketing Cookies.",
    ],
  },
  {
    id: "third-party-cookies",
    title: "6. Third-Party Cookies",
    paragraphs: [
      "We do not load third-party advertising pixels or non-essential tracking scripts without your prior consent. Note that if you click external links to our social media profiles (such as Instagram, Facebook, Threads, X, or Snapchat), those external platforms apply their own cookie policies.",
    ],
  },
  {
    id: "cookie-consent",
    title: "7. Cookie Consent",
    paragraphs: [
      "When you visit our website for the first time, you are presented with a Cookie & Privacy Preferences banner offering three clear choices: Accept All, Reject Optional, or Customize Preferences. We record your selection along with a timestamp and the active policy version so your preferences are respected on future visits.",
    ],
  },
  {
    id: "managing-withdrawing",
    title: "8. Managing & Withdrawing Consent",
    paragraphs: [
      "You can change or withdraw your cookie consent at any time by clicking the \"Cookie Settings\" button at the top of this page or in the website footer. Withdrawing consent immediately stops optional tracking scripts from loading on subsequent page loads.",
    ],
  },
  {
    id: "browser-settings",
    title: "9. Browser Cookie Settings",
    paragraphs: [
      "In addition to our built-in preference controls, most web browsers allow you to view, block, or delete cookies through their privacy settings. Blocking all cookies—including essential storage—may prevent your consent preferences from being remembered across visits.",
    ],
  },
  {
    id: "tracking-technologies",
    title: "10. Data Collection Through Tracking Technologies",
    paragraphs: [
      "When you opt in to Analytics Cookies, aggregated metrics such as page views, referrer paths, device type, and general region may be collected to help us improve site performance. We do not sell data collected through cookies or tracking technologies.",
    ],
  },
  {
    id: "contact",
    title: "11. Contact Information",
    paragraphs: [
      `If you have questions about our Cookie Policy or how we handle tracking technologies, please contact ${site.fullName} at ${site.email}.`,
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      currentPath="/cookie-policy"
      eyebrow="Legal & Privacy Center · Cookies"
      title="Cookie Policy"
      subtitle="How we use essential storage, keep optional analytics and marketing blocked until you consent, and let you update your choices anytime."
      lastUpdated="December 2026"
      sections={sections}
      headerAction={
        <CookieSettingsButton className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-foreground text-background hover:bg-foreground/90 text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer">
          Manage Cookie Settings
        </CookieSettingsButton>
      }
    />
  );
}
