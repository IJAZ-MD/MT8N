export type ContactIntent = {
  service?: string;
  plan?: string;
  date?: string;
  time?: string;
};

export const CONTACT_INTENT_EVENT = "mt8n:contact-intent";

export function openContact(intent: ContactIntent = {}) {
  window.dispatchEvent(
    new CustomEvent<ContactIntent>(CONTACT_INTENT_EVENT, { detail: intent }),
  );
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}
