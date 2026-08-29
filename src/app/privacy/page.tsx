import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for StadiYums in-seat stadium ordering platform.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-navy">Privacy</h1>
        <p className="mt-6 text-lg leading-8 text-[color:var(--muted-on-cream)]">
          Placeholder. Replace with StadiYums’ privacy policy before public launch. Demo requests,
          once HubSpot is connected, are processed as HubSpot form submissions. Do not treat this
          page as a legal policy.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
