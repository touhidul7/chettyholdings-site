import { permanentRedirect } from "next/navigation";
export default function LegacyRequestRedirectPage() {
  permanentRedirect("/#private-briefing");
}
