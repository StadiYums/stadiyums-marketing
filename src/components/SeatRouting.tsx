"use client";

import { useState } from "react";
import { container, sectionHeading, sectionLead } from "./styles";

type SeatZone = {
  id: string;
  name: string;
  code: string;
  runnerStation: string;
  concourseRoute: string;
  seat: { x: number; y: number };
  path: string;
};

/** Sample seat zones for the illustrative map. Not a real venue layout. */
const SEAT_ZONES: SeatZone[] = [
  {
    id: "field-108",
    name: "Field Box 108",
    code: "108 · G · 12",
    runnerStation: "1B lower concourse queue",
    concourseRoute: "Main concourse → 1B portal → Section 108 aisle",
    seat: { x: 380, y: 400 },
    path: "M410 474 Q405 440 380 400",
  },
  {
    id: "dugout-14",
    name: "Dugout Club 14",
    code: "14 · C · 4",
    runnerStation: "Home plate club runner",
    concourseRoute: "Home concourse → Club tunnel → Row C",
    seat: { x: 300, y: 445 },
    path: "M410 474 Q350 485 300 445",
  },
  {
    id: "baseline-116",
    name: "Baseline Box 116",
    code: "116 · M · 18",
    runnerStation: "RF gate runner station",
    concourseRoute: "1B outer concourse → RF portal 6 → Row M",
    seat: { x: 420, y: 337 },
    path: "M410 474 Q460 410 420 337",
  },
  {
    id: "terrace-204",
    name: "Terrace Deck 204",
    code: "204 · E · 8",
    runnerStation: "3B mezzanine runner queue",
    concourseRoute: "3B concourse → Ramp B → Terrace portal 4",
    seat: { x: 70, y: 380 },
    path: "M410 474 C300 525 110 480 70 380",
  },
  {
    id: "upper-312",
    name: "Upper Deck 312",
    code: "312 · J · 15",
    runnerStation: "Upper deck portal runner",
    concourseRoute: "Grand escalator → Portal 312 → Upper aisle",
    seat: { x: 450, y: 380 },
    path: "M410 474 Q470 440 450 380",
  },
];

function SeatMap({ zone }: { zone: SeatZone }) {
  return (
    <svg viewBox="0 0 520 500" className="block h-auto w-full" role="img" aria-labelledby="seat-map-title">
      <title id="seat-map-title">{`Ballpark map with the runner route from Stand 4 to ${zone.name}`}</title>
      <rect width="520" height="500" rx="20" fill="#F5F5F7" />
      <path d="M20 231 A245 245 0 1 0 500 231" fill="none" stroke="#C9CDD6" strokeWidth="2" strokeDasharray="4 6" />
      <path d="M49 240 A215 215 0 1 0 471 240" fill="none" stroke="#DADDE4" strokeWidth="34" strokeDasharray="52 3" />
      <path d="M95 240 A170 170 0 1 0 425 240" fill="none" stroke="#CDD1DA" strokeWidth="40" strokeDasharray="46 3" />
      <path d="M260 380 L60 180 A283 283 0 0 1 460 180 Z" fill="var(--grass)" />
      <path d="M260 380 L330 310 L260 240 L190 310 Z" fill="var(--dirt)" />
      <path d="M260 364 L314 310 L260 256 L206 310 Z" fill="var(--grass)" />
      <path d="M260 380 L60 180 M260 380 L460 180" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="260" cy="310" r="7" fill="var(--dirt)" />
      <rect x="326" y="306" width="8" height="8" fill="#FFFFFF" transform="rotate(45 330 310)" />
      <rect x="256" y="236" width="8" height="8" fill="#FFFFFF" transform="rotate(45 260 240)" />
      <rect x="186" y="306" width="8" height="8" fill="#FFFFFF" transform="rotate(45 190 310)" />
      <path
        key={zone.id}
        d={zone.path}
        fill="none"
        stroke="var(--orange)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1 10"
        className="route-flow"
      />
      <circle cx={zone.seat.x} cy={zone.seat.y} r="18" fill="var(--orange)" opacity="0.22" className="seat-pulse" />
      <circle cx={zone.seat.x} cy={zone.seat.y} r="8" fill="var(--orange)" stroke="#FFFFFF" strokeWidth="3" />
      <rect x="394" y="458" width="32" height="30" rx="8" fill="var(--navy)" />
      <text x="410" y="478" fill="#FFFFFF" fontSize="14" fontWeight="700" textAnchor="middle">
        4
      </text>
      <text x="434" y="478" fill="var(--navy)" fontSize="12" fontWeight="600">
        Stand 4
      </text>
    </svg>
  );
}

export function SeatRouting() {
  const [zoneId, setZoneId] = useState(SEAT_ZONES[0].id);
  const zone = SEAT_ZONES.find((z) => z.id === zoneId) ?? SEAT_ZONES[0];

  return (
    <section aria-labelledby="routing-heading" className="bg-surface py-20 sm:py-28">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16`}>
        <figure className="rounded-[32px] bg-paper p-4 shadow-[0_30px_60px_-40px_rgba(11,29,51,0.4)] sm:p-5">
          <figcaption className="flex flex-wrap justify-between gap-2 px-1.5 pb-3.5 text-sm font-bold text-navy">
            <span>Live delivery routing</span>
            <span className="font-semibold text-muted">Stand 4 → {zone.name}</span>
          </figcaption>
          <SeatMap zone={zone} />
          <div className="grid gap-3 px-1.5 pt-4 sm:grid-cols-2" aria-live="polite">
            <div className="rounded-2xl bg-surface px-4 py-3.5">
              <p className="text-xs font-semibold text-muted">Deliver to</p>
              <p className="mt-1 font-mono text-2xl font-bold text-navy">{zone.code}</p>
            </div>
            <div className="rounded-2xl bg-surface px-4 py-3.5">
              <p className="text-xs font-semibold text-muted">Runner station</p>
              <p className="mt-2 text-[15px] font-bold text-navy">{zone.runnerStation}</p>
            </div>
          </div>
          <p className="px-1.5 pt-3 text-xs text-muted">Sample ballpark layout for illustration.</p>
        </figure>

        <div>
          <h2 id="routing-heading" className={sectionHeading}>
            The seat is the address.
          </h2>
          <p className={`${sectionLead} mt-5`}>
            Every order carries the exact section, row and seat, so runners take the fastest concourse path from the
            nearest stand. Pick a section to see the route.
          </p>
          <div role="group" aria-label="Choose a seating section" className="mt-6 flex flex-wrap gap-2">
            {SEAT_ZONES.map((z) => {
              const active = z.id === zone.id;
              return (
                <button
                  key={z.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setZoneId(z.id)}
                  className={`min-h-11 cursor-pointer rounded-full border px-[18px] text-sm transition-colors ${
                    active
                      ? "border-navy bg-navy font-bold text-white"
                      : "border-line-strong bg-paper font-semibold text-navy hover:border-navy"
                  }`}
                >
                  {z.name}
                </button>
              );
            })}
          </div>
          <p className="mt-5 text-[15px] font-semibold text-navy">{zone.concourseRoute}</p>
        </div>
      </div>
    </section>
  );
}
