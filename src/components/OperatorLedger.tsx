"use client";

import Link from "next/link";
import { ArrowIcon } from "./ArrowIcon";

export function OperatorLedger() {
  const offerings = [
    {
      title: "Mobile In-Seat Ordering",
      description:
        "Customized web app for your venue. Fans scan a QR code on their seat to view menus and pay with Apple Pay, Google Pay, or credit cards.",
      tag: "Fan Experience",
    },
    {
      title: "Kitchen and Stand Routing",
      description:
        "Sends menu items to the correct preparation stand. Connects directly to existing kitchen display screens and thermal POS receipt printers.",
      tag: "Kitchen Operations",
    },
    {
      title: "Runner Queue Application",
      description:
        "Handheld queue app for stadium runners. Shows exact section, row, and seat coordinates with direct concourse aisle directions.",
      tag: "Fulfillment",
    },
    {
      title: "Live Menu and Stand Controls",
      description:
        "Concession managers can remove out-of-stock items, update prices, or pause orders during high-volume periods to maintain kitchen flow.",
      tag: "Operations Control",
    },
    {
      title: "Live Operations Reporting",
      description:
        "Track sales volume, popular concession items, and runner delivery times across every inning and seating area in your stadium.",
      tag: "Analytics",
    },
    {
      title: "No Kiosk Hardware",
      description:
        "Does not require physical kiosk purchases or new electrical wiring. Operates on standard mobile devices and stadium Wi-Fi or cellular networks.",
      tag: "Infrastructure",
    },
  ];

  return (
    <section id="offerings" className="border-b border-line bg-cream" aria-labelledby="offerings-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20">
        {/* Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Platform Features
            </span>
            <h2
              id="offerings-heading"
              className="font-display mt-3 max-w-[18ch] text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-navy"
            >
              Software for stadium concession operations.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[color:var(--muted-on-cream)]">
            A complete software platform that manages mobile ordering, kitchen routing, and seat delivery.
          </p>
        </div>

        {/* Offerings Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map((item) => (
            <div
              key={item.title}
              className="border border-line bg-cream p-6 transition-all hover:border-navy hover:shadow-xs flex flex-col justify-between"
            >
              <div>
                <span className="bg-navy px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-cream">
                  {item.tag}
                </span>
                <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--muted-on-cream)]">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 border-t border-line pt-3 text-xs font-semibold text-orange uppercase tracking-wider">
                Included Feature
              </div>
            </div>
          ))}
        </div>

        {/* Callout Box */}
        <div className="mt-12 bg-navy p-6 text-cream sm:p-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-orange">
              Venue Setup
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-cream">
              See how StadiYums works in your stadium.
            </h3>
            <p className="mt-2 text-sm text-[color:var(--muted-on-navy)] max-w-xl">
              We map your seating sections, concession stands, and runner routes for a live demonstration.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/demo/"
              className="group inline-flex items-center gap-3 bg-orange px-6 py-4 font-display text-sm font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:bg-orange-2"
            >
              <span>Request a Demo</span>
              <span className="transition-transform duration-150 group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

