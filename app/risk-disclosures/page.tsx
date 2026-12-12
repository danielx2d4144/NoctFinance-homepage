import type { Metadata } from "next";
import { LegalPlaceholder } from "../legal-placeholder";

export const metadata: Metadata = {
  title: "Risk disclosures — NoctFinance",
  alternates: { canonical: "/risk-disclosures" },
  robots: { index: false, follow: true },
};

export default function RiskDisclosuresPage() {
  return <LegalPlaceholder title="Risk disclosures" />;
}
