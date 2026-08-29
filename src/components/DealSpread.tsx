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
        <div className="flex flex-col justify-between border-b border-line px-4 py-12 sm:px-8 sm:py-16 lg:border-b-0 lg:border-r">
          <div>
            <div className="flex items-center gap-3">
              <span className="bg-navy px-2.5 py-1 font-display text-xs font-semibold uppercase tracking-[0.2em] text-cream">
                {site.name}
              </span>
              <span className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--muted-on-cream)]">
                In-Seat Ordering Platform
              </span>
            </div>

            <h1
              id="offer-heading"
              className="font-display mt-6 max-w-[13ch] text-[clamp(2.75rem,7.5vw,5rem)] font-semibold leading-[0.92] tracking-[-0.03em] text-navy"
            >
              {site.tagline}
            </h1>

            <p className="mt-8 max-w-[42ch] text-lg leading-relaxed text-navy/85">
              Fans order food and drinks directly from their seats using their smartphones. Your stadium concession
              staff prepares and delivers orders to the exact section, row, and seat.
            </p>

            {/* Core Capability Pillars in Clear Technical English */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
              <div className="border-l-2 border-orange pl-3">
                <p className="font-display text-base font-bold uppercase tracking-wide text-navy">
                  Venue-Operated
                </p>
                <p className="mt-1 text-xs text-[color:var(--muted-on-cream)]">
                  Use your existing concession staff and menus.
                </p>
              </div>
              <div className="border-l-2 border-navy pl-3">
                <p className="font-display text-base font-bold uppercase tracking-wide text-navy">
                  No App Install
                </p>
                <p className="mt-1 text-xs text-[color:var(--muted-on-cream)]">
                  Fans open mobile menus via seat QR codes or web links.
                </p>
              </div>
              <div className="border-l-2 border-green pl-3">
                <p className="font-display text-base font-bold uppercase tracking-wide text-navy">
                  POS Integrated
                </p>
                <p className="mt-1 text-xs text-[color:var(--muted-on-cream)]">
                  Orders print directly to your kitchen terminals.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-4">
            <Link
              href="/demo/"
              className="group flex items-center justify-between bg-orange px-6 py-4 text-navy transition-all duration-150 hover:bg-orange-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy"
            >
              <span className="font-display text-sm font-semibold uppercase tracking-[0.18em]">
                Request a Product Demonstration
              </span>
              <span className="transition-transform duration-150 group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </Link>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[color:var(--muted-on-cream)]">
              <span>Designed for baseball stadiums and multi-tiered venues.</span>
              <a
                href={site.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-navy underline decoration-orange underline-offset-4 hover:text-orange"
              >
                Open Live Interactive Demo &rarr;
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



