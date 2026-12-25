import type { Metadata } from "next";
import { LegalPageLayout, type LegalSectionItem } from "@/components/legal/legal-page-layout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.fullName}`,
  description: `How ${site.fullName} collects, processes, protects, and retains business and caller information across our website, booking systems, and AI receptionist services.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections: LegalSectionItem[] = [
  {
    id: "overview-and-roles",
    title: "1. Overview & Role Distinction (Service Provider vs. Business Customer)",
    paragraphs: [
      `${site.fullName} ("[Insert Legal Entity Name]", "we", "us", or "our") operates websites, booking systems, and AI receptionist automation for business customers, including clients in the United States, with service operations managed remotely including from India.`,
      "It is important to distinguish our role from that of our business customers:",
    ],
    bullets: [
      "Website Visitors & Business Customers: When you visit our website, submit a consultation inquiry, or subscribe to our services, we act as the data controller / business deciding how your account and contact information are used.",
      "Caller & End-User Data Processed for Customers: When our AI receptionist or booking system answers calls or schedules appointments on behalf of a business customer, that business customer is the data controller responsible for its callers' data, lawful basis, and call-recording notices. MT8N Automations acts strictly as a service provider / data processor handling that information on the customer's behalf.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information We Collect",
    paragraphs: [
      "Depending on how you interact with us, we may collect the following categories of information:",
    ],
    bullets: [
      "Business & Account Information: Your name, business name, work email address, phone number, selected service package, billing details, and project onboarding materials.",
      "Consultation & Contact Submissions: Information you voluntarily enter into our consultation form (such as preferred date, time, service interests, and project notes).",
      "Technical & Cookie Data: Basic server logs (IP address, browser type, request timestamps) needed for security and, only where you have consented, aggregated website analytics data.",
    ],
  },
  {
    id: "business-and-caller-info",
    title: "3. Caller Information, Telephone Numbers & Names",
    paragraphs: [
      "When a business customer deploys our AI receptionist or booking automation, the system may process information provided by callers during a phone call or booking request, including caller telephone numbers, caller names, email addresses (if requested for confirmations), appointment preferences, and the reason for the call.",
      "We process this caller information solely to deliver the contracted reception, scheduling, and notification services to the applicable business customer.",
    ],
  },
  {
    id: "recordings-transcripts",
    title: "4. Call Recordings & Transcripts",
    paragraphs: [
      "Where enabled by the business customer's plan and configuration, calls handled by the AI receptionist may be transcribed and/or recorded to generate call summaries, appointment details, and quality review logs for the business customer.",
      "Business customers are responsible for configuring appropriate caller disclosures and complying with applicable one-party or two-party call-recording consent laws in their jurisdiction.",
    ],
  },
  {
    id: "ai-processing",
    title: "5. AI Processing",
    paragraphs: [
      "Inbound call audio and text inputs are processed using automated speech recognition, natural language understanding, and AI voice generation systems to understand caller requests, check calendar availability, and deliver spoken or text responses.",
      "We do not sell caller personal information or use a business customer's private caller data to train unrelated public advertising profiles.",
    ],
  },
  {
    id: "data-usage",
    title: "6. How We Use Information",
    paragraphs: ["We use collected information to:"],
    bullets: [
      "Provide, configure, operate, and support websites, SEO, booking systems, and AI receptionists.",
      "Respond to consultation requests, send project updates, and manage billing and subscriptions.",
      "Monitor system reliability, prevent abuse, and maintain security.",
      "Measure website performance when optional analytics cookies are enabled by you.",
    ],
  },
  {
    id: "third-party-integrations",
    title: "7. Third-Party Integrations & Subprocessors",
    paragraphs: [
      "To deliver our services, we integrate with trusted third-party infrastructure providers, which may include cloud hosting platforms, telephony carriers, AI voice and language model providers, calendar/scheduling APIs, SMS/email delivery providers, and payment processors.",
      "Each third-party provider processes data only as needed to perform its technical function and is subject to its own security and privacy commitments.",
    ],
  },
  {
    id: "storage-retention",
    title: "8. Data Storage & Retention",
    paragraphs: [
      "We retain business customer account records for as long as your account is active or as needed to fulfill contractual, tax, billing, and legal obligations.",
      "Caller transcripts, recordings, and booking logs are retained in accordance with the business customer's configuration and active subscription status, after which they are deleted or anonymized within standard operational timeframes.",
    ],
  },
  {
    id: "data-security",
    title: "9. Data Security",
    paragraphs: [
      "We implement reasonable administrative, technical, and organizational safeguards—including HTTPS encryption in transit, security headers, and access controls—to protect information against unauthorized access, alteration, or disclosure. However, no internet transmission or electronic storage system is 100% secure.",
    ],
  },
  {
    id: "data-sharing",
    title: "10. Data Sharing",
    paragraphs: [
      "We do not sell your personal information. We share information only: (a) with the business customer on whose behalf a call or booking was handled; (b) with vetted technical subprocessors necessary to operate the service; (c) when required by law, subpoena, or legal process; or (d) to protect the rights, safety, and security of our users and systems.",
    ],
  },
  {
    id: "data-deletion",
    title: "11. Data Deletion Requests",
    paragraphs: [
      `Business customers and website visitors may request access, correction, or deletion of personal data we control by emailing ${site.email}. We will verify your identity and process valid requests within a reasonable timeframe, subject to legal or billing retention requirements.`,
      "If you are a caller who interacted with one of our business customers' AI receptionists, please submit your deletion or privacy request directly to that business, and we will assist them in fulfilling it.",
    ],
  },
  {
    id: "international-transfers",
    title: "12. International Data Transfers",
    paragraphs: [
      `${site.fullName} serves clients in the United States and worldwide while operating remotely, including service operations in India. Consequently, information may be processed or accessed across borders (for example, between the United States and India or where our cloud subprocessors operate). We take reasonable steps to ensure appropriate safeguards protect data during cross-border access.`,
    ],
  },
  {
    id: "us-privacy-rights",
    title: "13. U.S. Privacy Rights (Where Applicable)",
    paragraphs: [
      "Residents of U.S. states with applicable comprehensive privacy laws (such as California, Virginia, Colorado, or Texas, where statutory thresholds apply) may have rights to know what personal information is collected, request deletion or correction, and not be discriminated against for exercising privacy rights. To submit an inquiry, contact us at " +
        site.email +
        ".",
    ],
  },
  {
    id: "india-data-protection",
    title: "14. India Data Protection Requirements (Where Applicable)",
    paragraphs: [
      "Where Indian data protection laws—including the Digital Personal Data Protection Act, 2023 (DPDPA), as applicable—govern personal data processed in or from India, individuals may have rights to access information about processing, request correction or erasure, withdraw consent where processing is consent-based, and raise grievances with our designated contact.",
    ],
  },
  {
    id: "childrens-privacy",
    title: "15. Children's Privacy",
    paragraphs: [
      "Our website and services are intended for businesses and adults aged 18 and older. We do not knowingly collect personal information from children under 13 (or the applicable age of digital consent in your jurisdiction). If you believe a child has provided personal data to us, please contact us so we can delete it.",
    ],
  },
  {
    id: "contact",
    title: "16. Contact Information",
    paragraphs: [
      `For privacy questions, data requests, or grievances, please contact ${site.fullName} at ${site.email}.`,
      "Designated Contact / Grievance Officer & Address: [Insert Contact Name, Legal Entity Name, and Registered Address].",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      currentPath="/privacy-policy"
      eyebrow="Legal & Privacy Center · Privacy"
      title="Privacy Policy"
      subtitle={`Learn how ${site.fullName} handles business and caller information, AI call processing, third-party integrations, and your privacy rights.`}
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
