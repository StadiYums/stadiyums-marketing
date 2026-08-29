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
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-navy px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-cream">
                {site.name} Platform
              </span>
              <span className="border border-orange/40 bg-orange/10 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-orange">
                In-Seat Food &amp; Drink Delivery
              </span>
            </div>

            <h1
              id="offer-heading"
              className="font-display mt-5 text-[clamp(2.4rem,6.5vw,4.25rem)] font-bold leading-[0.96] tracking-tight text-navy"
            >
              In-Seat Concession Ordering for Ballparks.
            </h1>

            <p className="mt-3 font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-orange">
              {site.tagline}
            </p>

            <p className="mt-4 max-w-[44ch] text-base sm:text-lg leading-relaxed text-navy/85">
              Fans scan a QR code at their seat to order food and drinks without downloading an app. Orders print
              directly to your concession kitchen, and your stadium runners deliver items to the exact section, row, and seat.
            </p>

            {/* 3-Step Operations Flow Loop Above the Fold */}
            <div className="mt-8 border-t border-line pt-6">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-navy/70 mb-3">
                How In-Seat Fulfillment Works
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="border-l-2 border-orange bg-cream p-2.5 pl-3">
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-orange">
                    1. Fan Orders
                  </span>
                  <p className="font-display text-sm font-bold text-navy">QR at Seat</p>
                  <p className="text-[11px] text-[color:var(--muted-on-cream)] leading-snug">
                    No app download or account required
                  </p>
                </div>
                <div className="border-l-2 border-navy bg-cream p-2.5 pl-3">
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-navy">
                    2. Kitchen Preps
                  </span>
                  <p className="font-display text-sm font-bold text-navy">POS Ticket Prints</p>
                  <p className="text-[11px] text-[color:var(--muted-on-cream)] leading-snug">
                    Includes exact section, row &amp; seat
                  </p>
                </div>
                <div className="border-l-2 border-green bg-cream p-2.5 pl-3">
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-green">
                    3. Staff Delivers
                  </span>
                  <p className="font-display text-sm font-bold text-navy">Direct to Seat</p>
                  <p className="text-[11px] text-[color:var(--muted-on-cream)] leading-snug">
                    Venue runners follow concourse aisles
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




