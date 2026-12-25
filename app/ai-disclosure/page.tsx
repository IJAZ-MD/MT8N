import type { Metadata } from "next";
import { LegalPageLayout, type LegalSectionItem } from "@/components/legal/legal-page-layout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `AI Disclosure Policy | ${site.fullName}`,
  description: `Important disclosures about how the ${site.fullName} AI Receptionist works, including AI voice generation, transcription, limitations, and human transfer.`,
  alternates: {
    canonical: "/ai-disclosure",
  },
};

const sections: LegalSectionItem[] = [
  {
    id: "ai-powered-receptionist",
    title: "1. AI-Powered Receptionist Overview",
    paragraphs: [
      `The ${site.fullName} AI Receptionist is an artificial intelligence software system designed to answer inbound phone calls, respond to common customer questions, collect caller details, and assist with appointment scheduling on behalf of our business customers.`,
    ],
  },
  {
    id: "caller-interaction-disclosure",
    title: "2. Interaction with Artificial Intelligence",
    paragraphs: [
      "Callers contacting a business that uses our AI Receptionist may be interacting with an automated AI system rather than a live human receptionist. Business customers should clearly inform callers—such as through an opening greeting—when an automated AI assistant is answering the line.",
    ],
  },
  {
    id: "voice-generation-responses",
    title: "3. AI Voice Generation & Automated Responses",
    paragraphs: [
      "The AI Receptionist uses real-time speech recognition, language models, and synthetic AI voice generation to converse naturally with callers. Responses are generated automatically based on the business customer's configured knowledge base, services, hours, and routing rules.",
    ],
  },
  {
    id: "transcription-recording",
    title: "4. Call Transcription & Recording",
    paragraphs: [
      "Where enabled by the business customer, calls may be transcribed and/or recorded to produce call summaries, capture booking details, and support customer follow-up. Call recording and transcription settings are controlled by the business customer in accordance with applicable local consent laws.",
    ],
  },
  {
    id: "ai-misunderstanding",
    title: "5. Potential for Misunderstanding & Errors",
    paragraphs: [
      "While engineered for accuracy, AI voice systems are not infallible. Background noise, poor cellular connections, strong accents, industry jargon, or complex multi-part questions can cause the AI to mishear, misinterpret, or provide incomplete or inaccurate information.",
      "Callers and business customers should verify critical details such as pricing, emergency instructions, or special requirements directly with a human representative.",
    ],
  },
  {
    id: "booking-limitations",
    title: "6. Appointment Booking Limitations",
    paragraphs: [
      "Automated appointment booking relies on live synchronization with the business customer's connected calendar. If a calendar is temporarily unreachable, manually modified simultaneously, or misconfigured, proposed time slots or confirmations may require manual adjustment by the business.",
    ],
  },
  {
    id: "human-transfer",
    title: "7. Human Call Transfer Availability",
    paragraphs: [
      "Depending on the business customer's escalation rules and staff availability, urgent calls or requests the AI cannot resolve may be transferred to a live human team member or flagged for immediate callback. Availability of live transfer depends on the business customer's configured hours and phone routing.",
    ],
  },
  {
    id: "no-professional-advice",
    title: "8. No Medical, Financial, or Legal Advice",
    paragraphs: [
      "The AI Receptionist does not provide professional medical, dental, mental health, financial, tax, or legal advice. Even when deployed for clinics, law firms, or financial practices, the AI is strictly limited to administrative reception, general business information, and scheduling. Callers facing a medical or safety emergency should hang up and dial their local emergency services immediately.",
    ],
  },
  {
    id: "customer-responsibilities",
    title: "9. Business Customer Responsibilities",
    paragraphs: [
      "Business customers using the AI Receptionist are responsible for:",
    ],
    bullets: [
      "Keeping business hours, pricing, policies, and escalation contacts accurate and up to date.",
      "Providing any legally required AI or call-recording disclosures in their call greeting.",
      "Reviewing call summaries, transcripts, and bookings regularly and maintaining human oversight.",
      "Ensuring the AI is not used for emergency dispatch or regulated professional advice.",
    ],
  },
  {
    id: "contact",
    title: "10. Questions",
    paragraphs: [
      `If you have questions about how our AI Receptionist operates or wish to report an issue, please contact ${site.fullName} at ${site.email}.`,
    ],
  },
];

export default function AiDisclosurePage() {
  return (
    <LegalPageLayout
      currentPath="/ai-disclosure"
      eyebrow="Legal & Privacy Center · AI Transparency"
      title="AI Disclosure Policy"
      subtitle="Clear disclosures on how our AI Receptionist operates, voice generation, call transcription, limitations, and human escalation."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
