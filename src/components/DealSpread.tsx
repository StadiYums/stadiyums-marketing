"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { ArrowIcon } from "./ArrowIcon";
import { BowlExhibit } from "./BowlExhibit";

export function DealSpread() {
  return (
    <section className="border-b border-line bg-cream" aria-labelledby="offer-heading">
      <div className="mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        {/* Left Column: Product Value Proposition */}
        <div className="flex flex-col justify-between border-b border-line px-4 py-10 sm:px-8 sm:py-14 lg:border-b-0 lg:border-r">
          <div>
            <h1
              id="offer-heading"
              className="font-display text-[clamp(2.5rem,6.5vw,4.25rem)] font-bold leading-[0.96] tracking-tight text-navy"
            >
              In-Seat Concession Ordering for Ballparks.
            </h1>

            <p className="mt-3 font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-orange">
              {site.tagline}
            </p>

            <p className="mt-5 max-w-[44ch] text-base sm:text-lg leading-relaxed text-navy/85">
              Fans scan a QR code at their seat to order food and drinks without downloading an app. Orders print
              directly to your concession kitchen, and your stadium runners deliver items to the exact section, row, and seat.
            </p>

            {/* 3-Step Fulfillment Flow in Clean Editorial Type */}
            <div className="mt-10 border-t border-line pt-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-orange">
                    1. Fan Orders
                  </span>
                  <p className="font-display mt-0.5 text-base font-bold text-navy">QR at Seat</p>
                  <p className="mt-1 text-xs text-[color:var(--muted-on-cream)] leading-relaxed">
                    Mobile web menu. No app download or sign-in.
                  </p>
                </div>
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-navy">
                    2. Kitchen Prepares
                  </span>
                  <p className="font-display mt-0.5 text-base font-bold text-navy">POS Ticket Prints</p>
                  <p className="mt-1 text-xs text-[color:var(--muted-on-cream)] leading-relaxed">
                    Routes to kitchen with section, row, and seat.
                  </p>
                </div>
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-green">
                    3. Staff Delivers
                  </span>
                  <p className="font-display mt-0.5 text-base font-bold text-navy">Direct to Seat</p>
                  <p className="mt-1 text-xs text-[color:var(--muted-on-cream)] leading-relaxed">
                    Runners deliver down the aisle to the fan.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <Link
              href="/demo/"
              className="group flex items-center justify-between bg-orange px-6 py-4 text-navy transition-all duration-150 hover:bg-orange-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy shadow-xs"
            >
              <span className="font-display text-sm font-bold uppercase tracking-[0.18em]">
                Request a Venue Demonstration
              </span>
              <span className="transition-transform duration-150 group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[color:var(--muted-on-cream)]">
              <span>Built for Minor League Baseball, Collegiate Parks &amp; Stadiums.</span>
              <a
                href={site.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange"
              >
                Try Live Interactive Demo &rarr;
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Blueprint Exhibit */}
        <div className="min-h-[26rem] lg:min-h-[36rem]">
          <BowlExhibit />
        </div>
      </div>
    </section>
  );
}




