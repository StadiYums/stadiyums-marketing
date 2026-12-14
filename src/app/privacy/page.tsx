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
      <main id="main" className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <h1 className="text-4xl font-extrabold tracking-[-0.04em] text-navy">Privacy</h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          Placeholder. Replace with StadiYums’ privacy policy before public launch. Demo requests,
          once HubSpot is connected, are processed as HubSpot form submissions. Do not treat this
          page as a legal policy.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
