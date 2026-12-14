import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for StadiYums in-seat stadium ordering platform.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
        <h1 className="text-4xl font-extrabold tracking-[-0.04em] text-navy">Terms</h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          Placeholder. Replace with StadiYums’ terms of use before public launch. The product demo
          at demo.stadiyums.shop is a demonstration, not a live stadium deployment.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
