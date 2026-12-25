import type { Metadata } from "next";
import { LegalPageLayout, type LegalSectionItem } from "@/components/legal/legal-page-layout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${site.fullName}`,
  description: `Terms and conditions governing the use of ${site.fullName} websites, SEO, 24/7 booking systems, subscription plans, and AI receptionist services.`,
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const sections: LegalSectionItem[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      `By accessing this website, submitting an inquiry, or engaging ${site.fullName} ("[Legal Entity Name, e.g., MT8N Automations]", "we", "us", or "our") for custom website development, search engine optimization (SEO), 24/7 booking systems, or AI receptionist services, you ("Customer", "Client", or "you") agree to be bound by these Terms & Conditions.`,
      "If you accept these terms on behalf of a business or organization, you represent that you have the authority to bind that organization. If you do not agree to these terms, you must not use our website or services.",
    ],
  },
  {
    id: "ai-receptionist-services",
    title: "2. AI Receptionist & Digital Growth Services",
    paragraphs: [
      `${site.fullName} provides custom website builds, SEO optimization, automated 24/7 appointment booking systems, and AI-powered voice receptionist services as specified in your selected plan (Launch, Growth, Complete, or Custom) or written service agreement.`,
      "Our AI receptionist answers inbound calls, responds to caller inquiries using configured business information, captures caller details, and assists with appointment scheduling or call routing. Detailed disclosures regarding AI behavior and limitations are set out in our AI Disclosure Policy (/ai-disclosure).",
    ],
  },
  {
    id: "subscriptions-billing",
    title: "3. Subscription Plans & Monthly Billing",
    paragraphs: [
      "Project builds include a one-time setup and implementation fee (such as Launch at $1,900, Growth at $3,900, or Complete at $5,900, or a custom quote). Ongoing retainers and automation services (such as Growth at $199/month or Complete / AI Receptionist at $399/month, or discounted annual equivalents) are billed as recurring subscriptions in advance.",
      "The AI Receptionist / Complete plan includes up to 1,200 AI call minutes per monthly billing cycle. Usage exceeding 1,200 minutes in a cycle is billed at $0.40 per additional minute. Unused monthly minutes do not roll over to future cycles.",
      "All recurring charges, billing frequencies, and usage rates are disclosed prior to checkout or service activation. Fees are stated in U.S. Dollars (USD) unless otherwise agreed in writing and exclude applicable taxes.",
    ],
  },
  {
    id: "automatic-renewal",
    title: "4. Automatic Subscription Renewal",
    paragraphs: [
      "Monthly and annual subscription plans renew automatically at the end of each billing cycle unless you cancel in accordance with our Cancellation & Refund Policy (/cancellation-refund-policy) before your next renewal date.",
      "By enrolling in a recurring plan, you authorize us or our designated payment processor to charge your selected payment method on a recurring basis for subscription fees and any applicable usage overages.",
    ],
  },
  {
    id: "payment-obligations",
    title: "5. Payment Obligations",
    paragraphs: [
      "You agree to maintain accurate, current billing and payment information. If a scheduled payment fails or is declined, we may retry the charge and notify you to update your payment method.",
      "Failure to pay overdue amounts within a reasonable cure period may result in suspension of hosting, booking automations, or AI receptionist call handling until the account is brought current.",
    ],
  },
  {
    id: "customer-responsibilities",
    title: "6. Customer Responsibilities",
    paragraphs: [
      "You are responsible for providing accurate business details, pricing, hours, call-handling rules, calendar access, and domain/DNS credentials needed to configure and maintain your services.",
      "You are solely responsible for ensuring that your use of our websites, booking tools, and AI receptionist—including any call recording or greeting notices required in your jurisdiction—complies with applicable local, state, federal, and international laws.",
    ],
  },
  {
    id: "ai-limitations",
    title: "7. AI Limitations & Inaccurate Responses",
    paragraphs: [
      "AI voice and language models generate responses probabilistically based on caller audio and configured business knowledge. Background noise, accents, ambiguous phrasing, or unexpected questions may cause the AI to misunderstand a caller or produce incomplete or inaccurate responses.",
      "You are responsible for reviewing AI scripts, call summaries, and escalation rules, and for maintaining human oversight over critical customer communications. Our AI receptionist does not provide medical, legal, financial, or other licensed professional advice.",
    ],
  },
  {
    id: "appointment-booking-limitations",
    title: "8. Appointment Booking Limitations",
    paragraphs: [
      "Automated booking depends on real-time availability synced from your connected calendar or scheduling provider. Conflicts, manual calendar edits, API delays, or third-party calendar outages may affect slot availability or confirmation delivery.",
      `${site.fullName} does not guarantee that every inbound call or web visit will result in a confirmed appointment or revenue.`,
    ],
  },
  {
    id: "third-party-providers",
    title: "9. Third-Party Service Providers",
    paragraphs: [
      "Our services rely on third-party infrastructure, including cloud hosting, telephony carriers, AI voice and language model providers, calendar platforms, and payment processors. We are not responsible for service interruptions, policy changes, rate adjustments, or data handling practices of independent third-party providers outside our reasonable control.",
    ],
  },
  {
    id: "availability-maintenance",
    title: "10. Service Availability & Maintenance",
    paragraphs: [
      "We aim to maintain reliable, continuous operation of hosted websites, booking flows, and AI receptionists. However, scheduled maintenance, security updates, or unforeseen technical incidents may cause temporary downtime. We do not warrant uninterrupted or error-free operation.",
    ],
  },
  {
    id: "intellectual-property",
    title: "11. Intellectual Property",
    paragraphs: [
      "Upon full payment of applicable build and setup fees, you own the custom website copy, branding, and site deliverables created specifically for your business. We retain all rights to our underlying code libraries, automation templates, prompt architectures, workflows, and proprietary tools.",
      "You grant us a limited, non-exclusive license to reference your completed website or project in our portfolio unless you opt out in writing.",
    ],
  },
  {
    id: "suspension-termination",
    title: "12. Suspension & Termination",
    paragraphs: [
      "We may suspend or terminate access to our services if you materially breach these Terms, engage in unlawful or abusive use of telephony or AI systems, or fail to pay undisputed fees after notice.",
      "You may cancel your subscription at any time as described in our Cancellation & Refund Policy (/cancellation-refund-policy).",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "13. Limitation of Liability",
    paragraphs: [
      `To the maximum extent permitted by applicable law, ${site.fullName} and its operators, affiliates, and contractors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for lost profits, missed appointments, lost leads, or data loss arising from your use of our website or services.`,
      `Our total aggregate liability for any claim relating to our services shall not exceed the total fees actually paid by you to ${site.fullName} during the three (3) months immediately preceding the event giving rise to the claim.`,
    ],
  },
  {
    id: "changes-to-terms",
    title: "14. Changes to Terms",
    paragraphs: [
      "We may revise these Terms & Conditions periodically to reflect operational, technical, or legal updates. The updated version will be posted on this page with a revised Last Updated date. Continued use of our services after updates take effect constitutes acceptance of the revised terms.",
    ],
  },
  {
    id: "contact",
    title: "15. Contact Information",
    paragraphs: [
      `For questions regarding these Terms & Conditions, please contact ${site.fullName} at ${site.email}.`,
      "Registered business entity details and physical mailing address: [Insert Legal Entity Name & Registered Business Address].",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      currentPath="/terms-and-conditions"
      eyebrow="Legal & Privacy Center · Terms"
      title="Terms & Conditions"
      subtitle={`Please read these terms carefully before using the ${site.fullName} website or subscribing to our websites, SEO, booking systems, or AI receptionist services.`}
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
