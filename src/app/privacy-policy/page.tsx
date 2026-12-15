import type { Metadata } from "next";
import { PrivacyPolicyContent } from "@/components/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Balangir Matru Surakhya",
  description:
    "Privacy policy for the Balangir Matru Surakhya public information landing page.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}

