import { permanentRedirect } from "next/navigation";

export default function LegacyRefundPolicyRedirectPage() {
  permanentRedirect("/cancellation-refund-policy");
}
