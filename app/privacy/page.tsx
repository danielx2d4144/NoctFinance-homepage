import type { Metadata } from "next";
import { LegalPlaceholder } from "../legal-placeholder";

export const metadata: Metadata = {
  title: "Privacy — NoctFinance",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return <LegalPlaceholder title="Privacy" />;
}
