import type { Metadata } from "next";
import { LegalPlaceholder } from "../legal-placeholder";

export const metadata: Metadata = {
  title: "Terms — NoctFinance",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return <LegalPlaceholder title="Terms" />;
}
