"use client";

import { useState } from "react";

export interface SeatZone {
  id: string;
  name: string;
  section: string;
  tier: string;
  seatCoord: { x: number; y: number };
  pathD: string;
  arrowPoints: string;
  runnerAssignment: string;
  concourseRoute: string;
}

export const SEAT_ZONES: SeatZone[] = [
  {
    id: "field-108",
    name: "Field Box 108",
    section: "Section 108 · Row G · Seat 12",
    tier: "1B Lower Field Tier",
    seatCoord: { x: 420, y: 350 },
    pathD: "M 320 500 C 360 495, 395 440, 420 350",
    arrowPoints: "414,358 420,344 428,356",
    runnerAssignment: "1B Lower Concourse Queue",
    concourseRoute: "Main Concourse → 1B Portal → Sec 108 Aisle",
  },
  {
    id: "dugout-14",
    name: "Dugout Club 14",
    section: "Dugout Club 14 · Row C · Seat 4",
    tier: "VIP Home Plate Tier",
    seatCoord: { x: 320, y: 430 },
    pathD: "M 320 500 L 320 430",
    arrowPoints: "314,438 320,424 326,438",
    runnerAssignment: "Home Plate VIP Runner",
    concourseRoute: "Home Concourse → Club Tunnel → Row C",
  },
  {
    id: "baseline-116",
    name: "Baseline Box 116",
    section: "Section 116 · Row M · Seat 18",
    tier: "Right Field Baseline",
    seatCoord: { x: 475, y: 275 },
    pathD: "M 320 500 C 380 495, 470 450, 485 365 C 492 325, 485 295, 475 275",
    arrowPoints: "472,284 475,270 482,282",
    runnerAssignment: "RF Gate Runner Station",
    concourseRoute: "1B Outer Concourse → RF Portal 6 → Row M",
  },
  {
    id: "terrace-204",
    name: "Terrace Deck 204",
    section: "Section 204 · Row E · Seat 8",
    tier: "3B Club Mezzanine",
    seatCoord: { x: 185, y: 305 },
    pathD: "M 320 500 C 260 495, 175 450, 160 380 C 150 335, 170 315, 185 305",
    arrowPoints: "178,312 188,302 185,316",
    runnerAssignment: "3B Mezzanine Runner Queue",
    concourseRoute: "3B Concourse → Ramp B → Terrace Portal 4",
  },
  {
    id: "upper-312",
    name: "Upper Deck 312",
    section: "Section 312 · Row J · Seat 15",
    tier: "Grandstand Upper Deck",
    seatCoord: { x: 505, y: 195 },
    pathD: "M 320 500 C 400 500, 510 440, 535 340 C 550 260, 525 215, 505 195",
    arrowPoints: "512,204 502,192 518,198",
    runnerAssignment: "Upper Deck Portal Runner",
    concourseRoute: "Grand Escalator → Portal 312 → Upper Aisle",
  },
];

export function BowlExhibit({
  activeZoneId,
  onSelectZone,
}: {
  activeZoneId?: string;
  onSelectZone?: (zone: SeatZone) => void;
}) {
  const [internalZoneId, setInternalZoneId] = useState("field-108");
  const currentId = activeZoneId ?? internalZoneId;
  const currentZone = SEAT_ZONES.find((z) => z.id === currentId) ?? SEAT_ZONES[0];

  function handleSelect(zone: SeatZone) {
    setInternalZoneId(zone.id);
    if (onSelectZone) {
      onSelectZone(zone);
    }
  }

  return (
    <figure className="relative flex h-full flex-col justify-between bg-green text-cream">
      {/* Exhibit Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream/20 bg-green px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 rounded-full bg-orange animate-pulse" />
          <span className="font-display text-xs font-bold uppercase tracking-[0.16em] text-cream">
            Live Delivery Routing Simulator
          </span>
        </div>
        <span className="font-display text-xs font-semibold uppercase tracking-wider text-orange">
          Stand 4 Concessions &rarr; Target Seat
        </span>
      </div>

      {/* SVG Ballpark Architectural Blueprint */}
      <div className="relative flex-1 p-2 sm:p-4">
        <svg
          viewBox="0 0 640 560"
          className="h-full w-full max-h-[440px] select-none"
          role="img"
          aria-labelledby="bowl-title bowl-desc"
        >
          <title id="bowl-title">Ballpark seating bowl map with in-seat runner dispatch routing</title>
          <desc id="bowl-desc">
            A baseball stadium layout with the infield diamond, foul lines, outfield wall, and concourse seating tiers.
            Concession Stand 4 delivers directly to seats along concourse corridors.
          </desc>

          {/* Stadium Background Field Plate */}
          <rect width="640" height="560" fill="#307C27" />

          {/* Subtle Field Grid Lines */}
          <g stroke="#F7F5F0" strokeOpacity="0.08" strokeWidth="1">
            <line x1="40" y1="280" x2="600" y2="280" strokeDasharray="3 3" />
            <line x1="320" y1="40" x2="320" y2="520" strokeDasharray="3 3" />
          </g>

          {/* Outfield Grass & Warning Track Arc */}
          <path
            d="M 125 240 Q 320 120 515 240"
            fill="none"
            stroke="#286920"
            strokeWidth="28"
          />
          {/* Outfield Wall Fence */}
          <path
            d="M 125 235 Q 320 115 515 235"
            fill="none"
            stroke="#F7F5F0"
            strokeWidth="3.5"
            strokeOpacity="0.8"
          />

          {/* Foul Lines from Home Plate (320, 395) to Foul Poles */}
          <line x1="320" y1="395" x2="125" y2="235" stroke="#F7F5F0" strokeWidth="2" strokeOpacity="0.85" />
          <line x1="320" y1="395" x2="515" y2="235" stroke="#F7F5F0" strokeWidth="2" strokeOpacity="0.85" />

          {/* Foul Poles */}
          <circle cx="125" cy="235" r="4.5" fill="#FD490A" stroke="#F7F5F0" strokeWidth="1.5" />
          <text x="115" y="230" fill="#F7F5F0" fontSize="8" fontFamily="sans-serif" fontWeight="bold">LF</text>
          <circle cx="515" cy="235" r="4.5" fill="#FD490A" stroke="#F7F5F0" strokeWidth="1.5" />
          <text x="525" y="230" fill="#F7F5F0" fontSize="8" fontFamily="sans-serif" fontWeight="bold">RF</text>

          {/* Infield Dirt Diamond & Cutout */}
          <g>
            {/* Infield Dirt Arc */}
            <path
              d="M 230 350 Q 320 270 410 350 L 320 415 Z"
              fill="#265e1e"
              stroke="#F7F5F0"
              strokeWidth="1.5"
              strokeOpacity="0.5"
            />
            {/* Base Paths */}
            <path
              d="M 320 395 L 360 355 L 320 315 L 280 355 Z"
              fill="none"
              stroke="#F7F5F0"
              strokeWidth="2"
              strokeDasharray="2 2"
            />
            {/* Bases & Home Plate */}
            <polygon points="317,395 323,395 323,398 320,401 317,398" fill="#F7F5F0" />
            <rect x="357" y="352" width="6" height="6" fill="#F7F5F0" transform="rotate(45 360 355)" />
            <rect x="317" y="312" width="6" height="6" fill="#F7F5F0" transform="rotate(45 320 315)" />
            <rect x="277" y="352" width="6" height="6" fill="#F7F5F0" transform="rotate(45 280 355)" />
            {/* Pitcher's Mound */}
            <circle cx="320" cy="355" r="5" fill="#F7F5F0" />
            <line x1="-3" y1="0" x2="3" y2="0" transform="translate(320 355)" stroke="#307C27" strokeWidth="1.5" />
          </g>

          {/* Dugouts */}
          <g>
            <rect x="225" y="390" width="36" height="7" fill="#0B1D33" stroke="#F7F5F0" strokeWidth="1" />
            <text x="243" y="396" fill="#F7F5F0" fontSize="6" fontFamily="sans-serif" textAnchor="middle">3B DUGOUT</text>
            <rect x="379" y="390" width="36" height="7" fill="#0B1D33" stroke="#F7F5F0" strokeWidth="1" />
            <text x="397" y="396" fill="#F7F5F0" fontSize="6" fontFamily="sans-serif" textAnchor="middle">1B DUGOUT</text>
          </g>

          {/* Seating Bowl Tiers */}
          <g fill="none" stroke="#F7F5F0" strokeLinecap="round">
            {/* Tier 1: Lower Field Bowl */}
            <path
              d="M 120 255 C 100 375, 200 460, 320 460 C 440 460, 540 375, 520 255"
              strokeWidth="2.5"
              strokeOpacity="0.75"
            />
            {/* Tier 2: Club / Terrace Mezzanine */}
            <path
              d="M 95 240 C 75 400, 185 490, 320 490 C 455 490, 565 400, 545 240"
              strokeWidth="2.5"
              strokeOpacity="0.6"
            />
            {/* Tier 3: Upper Deck Grandstand */}
            <path
              d="M 70 220 C 48 430, 168 520, 320 520 C 472 520, 592 430, 570 220"
              strokeWidth="3.5"
              strokeOpacity="0.9"
            />

            {/* Radial Section Aisles */}
            {Array.from({ length: 11 }, (_, i) => {
              const deg = 35 + i * 11;
              const rad = (deg * Math.PI) / 180;
              const lx1 = 320 - Math.sin(rad) * 140;
              const ly1 = 390 + Math.cos(rad) * 70;
              const lx2 = 320 - Math.sin(rad) * 250;
              const ly2 = 390 + Math.cos(rad) * 130;

              const rx1 = 320 + Math.sin(rad) * 140;
              const ry1 = 390 + Math.cos(rad) * 70;
              const rx2 = 320 + Math.sin(rad) * 250;
              const ry2 = 390 + Math.cos(rad) * 130;

              return (
                <g key={`aisles-${i}`} strokeWidth="1.5" strokeOpacity="0.3">
                  <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} />
                  <line x1={rx1} y1={ry1} x2={rx2} y2={ry2} />
                </g>
              );
            })}
          </g>

          {/* Concession Stand 4 */}
          <g transform="translate(240 480)">
            <rect
              width="160"
              height="36"
              fill="#F7F5F0"
              stroke="#0B1D33"
              strokeWidth="2"
            />
            <rect x="4" y="4" width="152" height="14" fill="#0B1D33" />
            <text
              x="80"
              y="15"
              fill="#F7F5F0"
              fontSize="9"
              fontFamily="var(--font-display)"
              fontWeight="bold"
              letterSpacing="0.14em"
              textAnchor="middle"
            >
              STAND 4 · CONCESSION HUB
            </text>
            <text
              x="80"
              y="30"
              fill="#0B1D33"
              fontSize="8"
              fontFamily="var(--font-display)"
              fontWeight="600"
              letterSpacing="0.08em"
              textAnchor="middle"
            >
              RUNNER DISPATCH STATION
            </text>
          </g>

          {/* Active Animated Vendor Path */}
          <path
            key={currentZone.id}
            className="vendor-path vendor-path-draw"
            pathLength="1"
            d={currentZone.pathD}
            fill="none"
            stroke="#0B1D33"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="0.02 0.028"
          />
          <polygon
            key={`arrow-${currentZone.id}`}
            className="vendor-arrow vendor-arrow-animated"
            points={currentZone.arrowPoints}
            fill="#0B1D33"
          />

          {/* Clickable Seat Pins */}
          {SEAT_ZONES.map((zone) => {
            const isSelected = zone.id === currentZone.id;
            return (
              <g
                key={zone.id}
                onClick={() => handleSelect(zone)}
                className="cursor-pointer transition-transform duration-200 hover:scale-125"
                role="button"
                tabIndex={0}
                aria-label={`Select ${zone.name}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleSelect(zone);
                  }
                }}
              >
                {isSelected ? (
                  <>
                    <circle
                      cx={zone.seatCoord.x}
                      cy={zone.seatCoord.y}
                      r="18"
                      fill="#FD490A"
                      fillOpacity="0.3"
                      className="seat-beacon seat-beacon-pulse"
                    />
                    <circle
                      cx={zone.seatCoord.x}
                      cy={zone.seatCoord.y}
                      r="10"
                      fill="#FD490A"
                      stroke="#F7F5F0"
                      strokeWidth="2.5"
                    />
                    <circle cx={zone.seatCoord.x} cy={zone.seatCoord.y} r="3.5" fill="#0B1D33" />
                  </>
                ) : (
                  <>
                    <circle
                      cx={zone.seatCoord.x}
                      cy={zone.seatCoord.y}
                      r="8"
                      fill="#0B1D33"
                      stroke="#F7F5F0"
                      strokeWidth="1.5"
                      strokeOpacity="0.9"
                    />
                    <circle cx={zone.seatCoord.x} cy={zone.seatCoord.y} r="2.5" fill="#F7F5F0" />
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Clean Software Routing Readout */}
      <div className="border-t border-cream/20 bg-navy px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 text-cream">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange" />
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">
                Target Seat: {currentZone.tier}
              </p>
            </div>
            <p className="font-display text-base font-bold text-cream sm:text-lg">
              {currentZone.section}
            </p>
            <p className="text-xs text-cream/70 mt-0.5">
              Concourse Path: {currentZone.concourseRoute}
            </p>
          </div>
          <div className="text-right">
            <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/70">
              Runner Station
            </p>
            <p className="font-display text-sm font-bold text-orange sm:text-base">
              {currentZone.runnerAssignment}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Zone Switcher Buttons */}
      <div className="border-t border-cream/20 bg-green-2/40 p-3 sm:px-6">
        <p className="font-display mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/80">
          Select a seating section to view the delivery path:
        </p>
        <div className="flex flex-wrap gap-2">
          {SEAT_ZONES.map((zone) => {
            const isSelected = zone.id === currentZone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => handleSelect(zone)}
                className={`font-display px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isSelected
                    ? "bg-orange text-navy shadow-xs ring-1 ring-cream"
                    : "border border-cream/30 bg-navy/70 text-cream hover:bg-navy hover:border-cream"
                }`}
              >
                {zone.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exhibit Caption */}
      <figcaption className="border-t border-cream/25 bg-navy/60 px-4 py-2.5 text-xs text-cream/80 sm:px-6">
        Ballpark seating map. The software routes runners from the concession kitchen to the selected seat.
      </figcaption>
    </figure>
  );
}



