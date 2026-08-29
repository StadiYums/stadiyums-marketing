import type { Metadata } from "next";
import { ReplyForm } from "@/components/ReplyForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Request a Product Demonstration",
  description: "Request a live product demonstration showing in-seat ordering and runner dispatch for your stadium.",
  alternates: {
    canonical: "/demo/",
  },
  openGraph: {
    title: "Request a Product Demonstration — StadiYums",
    description: "Request a live product demonstration showing in-seat ordering and runner dispatch for your stadium.",
    url: "/demo/",
  },
};

export default function DemoPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-cream">
        <div className="mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="bg-navy px-4 py-16 text-cream sm:px-8 sm:py-20">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Live Demonstration
            </span>
            <h1 className="font-display mt-3 text-[clamp(2.4rem,6vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
              Request a product demonstration.
            </h1>
            <p className="mt-6 max-w-[38ch] text-lg leading-relaxed text-[color:var(--muted-on-navy)]">
              Enter your stadium name, seating capacity, and current point-of-sale system. We will schedule a live
              demonstration showing in-seat ordering and runner dispatch in your venue.
            </p>

            <div className="mt-10 space-y-4 border-t border-cream/20 pt-6 text-xs text-[color:var(--muted-on-navy)]">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                <span>No permanent hardware installation required</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                <span>Custom runner routing configured for your stadium</span>
              </div>
            </div>
          </div>
          <div className="px-4 py-16 sm:px-8 sm:py-20">
            <ReplyForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}


