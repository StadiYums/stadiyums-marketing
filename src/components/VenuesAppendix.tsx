export function VenuesAppendix() {
  const venues = [
    {
      category: "Minor League Baseball",
      profile: "Single-A, High-A, Double-A, Triple-A",
      benefit: "Increase in-seat concession sales during regular season home games using your existing gameday staff.",
    },
    {
      category: "Collegiate and Independent Parks",
      profile: "NCAA Division 1 and Independent Leagues",
      benefit: "Fast software setup with zero permanent hardware installation or kiosk terminal leasing costs.",
    },
    {
      category: "Soccer and Multi-Sport Stadiums",
      profile: "Professional, Semi-Pro, and Municipal Venues",
      benefit: "Reduces peak halftime concourse congestion by distributing orders directly to seats throughout the match.",
    },
  ];

  const posIntegrations = [
    { name: "Toast POS", status: "Supported" },
    { name: "Appetize (Shift4)", status: "Supported" },
    { name: "Clover Sport", status: "Supported" },
    { name: "Square / Bypass", status: "Supported" },
  ];

  return (
    <section id="venues" className="border-b border-line bg-cream" aria-labelledby="venues-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20">
        {/* Section Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Stadium Compatibility
            </span>
            <h2
              id="venues-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-navy"
            >
              Built for stadiums with numbered seating.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-navy/85">
              Baseball stadiums have fixed seating sections, concourse corridors, and multiple innings. StadiYums maps
              these exact physical seat locations to your nearest concession stands.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-navy bg-cream p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold uppercase tracking-wider text-navy">
                Deploy in Any Numbered Seating Venue
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[color:var(--muted-on-cream)]">
                StadiYums operates in ballparks, collegiate stadiums, soccer facilities, and municipal arenas. If your
                venue has concession kitchens and concourse runners, the platform manages customer orders and routing.
              </p>

              {/* Venue Archetypes Grid */}
              <div className="mt-8 space-y-4">
                {venues.map((v) => (
                  <div key={v.category} className="border-l-2 border-orange bg-navy/5 p-4">
                    <p className="font-display text-sm font-bold uppercase tracking-wider text-navy">
                      {v.category}
                    </p>
                    <p className="font-display text-xs font-semibold text-orange mt-0.5">
                      {v.profile}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[color:var(--muted-on-cream)]">
                      {v.benefit}
                    </p>
                  </div>
                ))}
              </div>

              {/* POS & Hardware Ecosystem Matrix */}
              <div className="mt-8 border-t border-line pt-6">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                  Point-of-Sale System Compatibility:
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {posIntegrations.map((pos) => (
                    <div key={pos.name} className="border border-line bg-cream p-2.5 text-center">
                      <p className="font-display text-xs font-bold text-navy">{pos.name}</p>
                      <span className="font-display text-[10px] font-semibold uppercase text-green mt-0.5 inline-block">
                        ● {pos.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


