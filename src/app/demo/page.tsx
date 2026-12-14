import type { Metadata } from "next";
import { CheckIcon } from "@/components/icons";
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
      <main id="main" className="px-5 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-[73.5rem] overflow-hidden rounded-[40px] border border-line lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="flex flex-col bg-orange px-8 py-12 text-navy sm:px-12 sm:py-14">
            <h1 className="text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white">
              Get a demo for your venue.
            </h1>
            <p className="mt-5 text-lg font-semibold leading-relaxed">
              Tell us about your stadium. We&apos;ll schedule a live demo of in-seat ordering and runner dispatch,
              set up with your seating map, kitchen stations and runner routes.
            </p>
            <ul className="mt-auto space-y-3 pt-10 font-semibold">
              <li className="flex items-center gap-2.5">
                <CheckIcon className="h-5 w-5 shrink-0" />
                No permanent hardware installation
              </li>
              <li className="flex items-center gap-2.5">
                <CheckIcon className="h-5 w-5 shrink-0" />
                Runner routing set up for your stadium
              </li>
              <li className="flex items-center gap-2.5">
                <CheckIcon className="h-5 w-5 shrink-0" />
                You talk directly with founders Marco and Alex
              </li>
            </ul>
          </div>
          <div className="bg-paper px-6 py-10 sm:px-12 sm:py-12">
            <ReplyForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
