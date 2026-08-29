"use client";

import { useState } from "react";
import { site } from "@/lib/site";

export function ProductOverview() {
  const [activeStep, setActiveStep] = useState(2); // 0: Placed, 1: Prep, 2: In Run, 3: Delivered

  const steps = [
    { label: "1. Fan Orders", detail: "Mobile web checkout from seat" },
    { label: "2. Kitchen Prepares", detail: "Ticket prints at concession stand" },
    { label: "3. Runner Dispatches", detail: "Assigned to concourse runner" },
    { label: "4. Direct Delivery", detail: "Delivered to section and row" },
  ];

  return (
    <section id="product" className="border-b border-line bg-cream" aria-labelledby="product-heading">
      <div className="mx-auto grid max-w-6xl gap-0 lg:grid-cols-12">
        {/* Left Product Narrative */}
        <div className="border-b border-line px-4 py-12 sm:px-8 sm:py-16 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              In-Seat Fulfillment
            </span>
          </div>

          <h2
            id="product-heading"
            className="font-display mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-navy"
          >
            Fans receive orders directly at their seat.
          </h2>

          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-navy/85">
            StadiYums connects to your existing stadium infrastructure. When a fan scans a seat QR code, the software
            records the exact section, row, and seat number.
          </p>

          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[color:var(--muted-on-cream)]">
            Your concession team prepares the items. Your concourse staff delivers the order directly to the fan. The
            system operates without physical kiosks or third-party delivery contractors.
          </p>

          {/* Operational Highlights */}
          <div className="mt-8 space-y-4 border-t border-line pt-6">
            <div className="flex items-start gap-3">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-navy font-display text-xs font-bold text-cream">
                ✓
              </span>
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-navy">
                  No New Hardware Required
                </p>
                <p className="text-xs text-[color:var(--muted-on-cream)]">
                  Operates on standard mobile devices and existing stadium networks.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center bg-navy font-display text-xs font-bold text-cream">
                ✓
              </span>
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-navy">
                  Point-of-Sale Integration
                </p>
                <p className="text-xs text-[color:var(--muted-on-cream)]">
                  Sends orders directly to kitchen printers and display systems.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Ticket & Telemetry Display */}
        <div className="bg-cream px-4 py-12 sm:px-8 sm:py-16 lg:col-span-7 flex flex-col justify-center">
          <div className="mx-auto w-full max-w-md">
            {/* Ticket Container */}
            <article className="relative border-2 border-navy bg-cream p-6 shadow-xs sm:p-8">
              {/* Ticket Header */}
              <div className="flex items-start justify-between border-b-2 border-navy pb-4">
                <div>
                  <span className="bg-navy px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-cream">
                    SAMPLE CONCESSION TICKET
                  </span>
                  <p className="font-display mt-2 text-xl font-bold tracking-tight text-navy">
                    STADIYUMS DISPATCH
                  </p>
                  <p className="font-display text-xs font-medium uppercase tracking-wider text-navy/70">
                    Stand 4 · Main Concourse
                  </p>
                </div>
                {/* Barcode */}
                <div className="hidden text-right xs:block">
                  <svg className="h-10 w-24" viewBox="0 0 100 40" role="img" aria-label="Ticket Barcode">
                    <rect x="0" y="0" width="3" height="35" fill="#0B1D33" />
                    <rect x="5" y="0" width="2" height="35" fill="#0B1D33" />
                    <rect x="10" y="0" width="4" height="35" fill="#0B1D33" />
                    <rect x="16" y="0" width="1" height="35" fill="#0B1D33" />
                    <rect x="20" y="0" width="5" height="35" fill="#0B1D33" />
                    <rect x="28" y="0" width="2" height="35" fill="#0B1D33" />
                    <rect x="33" y="0" width="4" height="35" fill="#0B1D33" />
                    <rect x="40" y="0" width="1" height="35" fill="#0B1D33" />
                    <rect x="44" y="0" width="6" height="35" fill="#0B1D33" />
                    <rect x="53" y="0" width="2" height="35" fill="#0B1D33" />
                    <rect x="58" y="0" width="3" height="35" fill="#0B1D33" />
                    <rect x="64" y="0" width="5" height="35" fill="#0B1D33" />
                    <rect x="72" y="0" width="1" height="35" fill="#0B1D33" />
                    <rect x="76" y="0" width="4" height="35" fill="#0B1D33" />
                    <rect x="83" y="0" width="2" height="35" fill="#0B1D33" />
                    <rect x="88" y="0" width="5" height="35" fill="#0B1D33" />
                    <rect x="96" y="0" width="3" height="35" fill="#0B1D33" />
                  </svg>
                  <p className="font-display text-[9px] font-semibold tracking-widest text-navy">
                    ORD #4829
                  </p>
                </div>
              </div>

              {/* Seating Coordinate Box */}
              <div className="my-5 flex items-center justify-between bg-navy p-4 text-cream">
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                    Delivery Location
                  </p>
                  <p className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    108 · G · 12
                  </p>
                  <p className="font-display text-[11px] font-medium uppercase tracking-wider text-cream/80">
                    Section 108 · Row G · Seat 12
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-orange px-2.5 py-1 font-display text-xs font-bold uppercase tracking-widest text-navy">
                    DISPATCHED
                  </span>
                  <p className="font-display mt-1 text-xs font-semibold text-cream/90">
                    Runner #04
                  </p>
                </div>
              </div>

              {/* Order Itemization */}
              <div className="space-y-2.5 border-b border-navy/20 pb-4 text-sm">
                <div className="flex justify-between font-semibold text-navy">
                  <span>1x Loaded Ballpark Nachos</span>
                  <span className="tabular-nums">$14.50</span>
                </div>
                <div className="flex justify-between font-semibold text-navy">
                  <span>2x Stadium Craft Sodas</span>
                  <span className="tabular-nums">$13.00</span>
                </div>
                <div className="flex justify-between font-semibold text-navy">
                  <span>1x Warm Churro Bag</span>
                  <span className="tabular-nums">$6.50</span>
                </div>
              </div>

              {/* Total Calculation */}
              <div className="mt-3 flex justify-between font-display text-sm font-bold uppercase tracking-wider text-navy">
                <span>Total (Paid by Mobile Checkout)</span>
                <span className="tabular-nums text-base">$34.00</span>
              </div>

              {/* Perforation Line */}
              <div className="relative my-6 border-b-2 border-dashed border-navy">
                <span className="absolute -left-8 -top-3 h-6 w-6 rounded-full bg-cream border-r-2 border-navy" />
                <span className="absolute -right-8 -top-3 h-6 w-6 rounded-full bg-cream border-l-2 border-navy" />
              </div>

              {/* Interactive Lifecycle Stepper */}
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                  Order Progress Flow:
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {steps.map((step, idx) => (
                    <button
                      key={step.label}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`p-2 transition-all text-left cursor-pointer ${
                        idx === activeStep
                          ? "bg-navy text-cream ring-2 ring-orange"
                          : idx < activeStep
                            ? "bg-navy/15 text-navy hover:bg-navy/25"
                            : "bg-cream border border-line text-navy/60 hover:border-navy"
                      }`}
                    >
                      <p className="font-display text-xs font-bold leading-tight">
                        {step.label}
                      </p>
                      <p className="mt-1 text-[10px] leading-tight text-inherit opacity-80">
                        {step.detail}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Ticket Footer */}
              <div className="mt-6 border-t border-navy/20 pt-3 text-xs text-[color:var(--muted-on-cream)]">
                Test the mobile ordering flow and runner queue in our{" "}
                <a
                  href={site.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange"
                >
                  interactive product demo
                </a>
                .
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}


