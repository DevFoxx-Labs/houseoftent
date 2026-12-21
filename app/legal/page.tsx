import type { Metadata } from "next";
import { LegalIndex } from "@/components/legal/legal-index";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy & legal",
  description: "Privacy Notice, Terms of Service, Cookie Policy and how to contact our Grievance Officer.",
  path: "/legal",
  alternates: { "en-IN": "/legal", "hi-IN": "/hi/legal" },
});

export default function LegalIndexPage() {
  return <LegalIndex lang="en" />;
}
