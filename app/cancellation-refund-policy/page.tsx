import type { Metadata } from "next";
import { LegalPageLayout, type LegalSectionItem } from "@/components/legal/legal-page-layout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Cancellation & Refund Policy | ${site.fullName}`,
  description: `Clear cancellation, automatic renewal, and refund terms for ${site.fullName} monthly retainers, annual plans, setup fees, and AI receptionist usage.`,
  alternates: {
    canonical: "/cancellation-refund-policy",
  },
};

const sections: LegalSectionItem[] = [
  {
    id: "monthly-billing",
    title: "1. Monthly Subscription Billing & Setup Fees",
    paragraphs: [
      `${site.fullName} offers fixed-scope build packages (Launch at $1,900 one-time, Growth at $3,900 setup, and Complete at $5,900 setup, or custom-scoped quotes) alongside optional ongoing monthly retainers (Growth at $199/month and Complete / AI Receptionist at $399/month).`,
      "Monthly subscriptions are billed in advance at the start of each billing cycle. The Complete / AI Receptionist plan includes 1,200 AI call minutes per monthly billing cycle; additional minutes are billed at $0.40 per minute.",
      "One-time setup and build fees cover dedicated design, engineering, and configuration work. Setup fees are refundable only if you cancel before discovery or build work has commenced (less non-recoverable payment processing fees). Once build work has started or been delivered, setup fees are non-refundable.",
    ],
  },
  {
    id: "automatic-renewals",
    title: "2. Automatic Renewals",
    paragraphs: [
      "Monthly retainers and annual subscription plans (which receive a 15% discount for an upfront 12-month commitment) renew automatically at the end of each billing period unless canceled before the renewal date.",
      "All recurring billing terms and usage overage rates are disclosed before checkout or service activation.",
    ],
  },
  {
    id: "how-to-cancel",
    title: "3. How Customers Can Cancel",
    paragraphs: [
      `You may cancel your monthly or annual subscription at any time without long-term lock-in on monthly plans. To cancel, email ${site.email} from your account email address at least 5 business days before your next scheduled billing date, specifying your business name and the service you wish to cancel.`,
    ],
  },
  {
    id: "cancellation-confirmation",
    title: "4. Cancellation Confirmation",
    paragraphs: [
      "We confirm all valid cancellation requests in writing via email within 1 business day. If you do not receive a confirmation within 1 business day, please follow up to ensure your request was received before your renewal date.",
    ],
  },
  {
    id: "effective-date",
    title: "5. Cancellation Effective Date",
    paragraphs: [
      "Your cancellation takes effect at the end of your current paid billing period. You will continue to have full access to your hosted services, booking automation, and AI receptionist through the final day of that paid cycle, and no further subscription charges will be billed afterward.",
    ],
  },
  {
    id: "no-partial-refunds",
    title: "6. No Automatic Refunds for Partially Used Billing Periods",
    paragraphs: [
      "We do not provide automatic or prorated refunds for partially used monthly or annual billing periods, unused days remaining after cancellation, or unused monthly AI call minutes (which expire at the end of each cycle).",
    ],
  },
  {
    id: "duplicate-payments",
    title: "7. Duplicate Payment Refunds",
    paragraphs: [
      `If you were accidentally charged twice for the same invoice or billing cycle, please notify us at ${site.email} within 14 days. Once verified, we will refund the duplicate charge in full to your original payment method within 5–10 business days.`,
    ],
  },
  {
    id: "billing-errors",
    title: "8. Billing Error Refunds",
    paragraphs: [
      `If you believe an invoice contains an incorrect amount, overage calculation error, or unauthorized renewal after a confirmed timely cancellation, contact ${site.email} within 14 days of the charge. Verified billing errors will be corrected and refunded promptly.`,
    ],
  },
  {
    id: "service-failure",
    title: "9. Service Failure Considerations",
    paragraphs: [
      "In the event of a documented, prolonged, and unresolved service outage directly caused by our systems (excluding third-party carrier, calendar, or AI provider outages), we will review refund or service-credit requests on a fair, case-by-case basis.",
    ],
  },
  {
    id: "third-party-charges",
    title: "10. Third-Party Charges",
    paragraphs: [
      "Fees paid directly by you to third-party providers—such as domain registrars, external telephony accounts, calendar platforms, or software licenses—are governed by those providers' respective refund policies and are not refundable by MT8N Automations.",
    ],
  },
  {
    id: "after-cancellation",
    title: "11. What Happens After Cancellation",
    paragraphs: [
      "Once your paid billing period ends, ongoing retainer services—including AI receptionist call handling, automated SMS/email reminders, SEO reporting, and managed hosting/maintenance—are deactivated.",
      "For custom website builds paid in full, we can provide your website assets or coordinate handoff upon request prior to account deactivation.",
    ],
  },
  {
    id: "portability-integrations",
    title: "12. Telephone Number Portability & Integrations",
    paragraphs: [
      "If you use an existing business phone number forwarded to our AI receptionist, you retain full ownership of your number and may simply remove call forwarding at any time.",
      "If a dedicated telephony number was provisioned on your behalf during your subscription, number portability depends on the underlying carrier's rules and requires your request prior to cancellation. Connected third-party calendar and CRM integrations are disconnected upon termination.",
    ],
  },
];

export default function CancellationRefundPolicyPage() {
  return (
    <LegalPageLayout
      currentPath="/cancellation-refund-policy"
      eyebrow="Legal & Privacy Center · Billing"
      title="Cancellation & Refund Policy"
      subtitle="Transparent rules for monthly subscriptions, automatic renewals, cancellations, billing errors, and telephone number portability."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
