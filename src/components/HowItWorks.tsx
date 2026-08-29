export function HowItWorks() {
  const phases = [
    {
      step: "01",
      phase: "STEP 1 · ORDERING",
      title: "Fans order from their seats.",
      copy: "Fans scan a QR code at their seat or open your stadium's mobile web link. They select menu items and pay securely using Apple Pay, Google Pay, or a credit card.",
      features: [
        "No app download required",
        "Automatic seat location from QR code",
        "Live menu availability",
      ],
    },
    {
      step: "02",
      phase: "STEP 2 · PREPARATION",
      title: "Concession staff prepares the order.",
      copy: "The system sends the order directly to your concession kitchen printers or display screens. Staff members pack the order with an itemized ticket showing section, row, and seat coordinates.",
      features: [
        "Prints to existing POS kitchen printers",
        "Includes seat coordinates on every ticket",
        "Sorted by concession stand",
      ],
    },
    {
      step: "03",
      phase: "STEP 3 · DELIVERY",
      title: "Stadium runners deliver to the seat.",
      copy: "Concourse runners view orders on handheld devices with direct aisle routing. Runners bring food and cold drinks straight to the seat, so fans never leave the game.",
      features: [
        "Concourse navigation directions",
        "Direct seat hand-off confirmation",
        "Operated by stadium personnel",
      ],
    },
  ];

  return (
    <section id="how-it-works" className="border-b border-line bg-navy text-cream" aria-labelledby="how-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20">
        {/* Section Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Operations Workflow
            </span>
            <h2
              id="how-heading"
              className="font-display mt-3 max-w-[18ch] text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-cream"
            >
              How StadiYums operates during games.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[color:var(--muted-on-navy)]">
            A direct fulfillment workflow designed for stadium staff and existing concession equipment.
          </p>
        </div>

        {/* 3-Phase Cards */}
        <div className="mt-14 space-y-6">
          {phases.map((item) => (
            <article
              key={item.step}
              className="border border-cream/20 bg-navy-2 p-6 transition-colors hover:border-cream/40 sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                {/* Step Indicator */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="bg-orange px-2.5 py-1 font-display text-xs font-bold uppercase tracking-widest text-navy">
                      {item.step}
                    </span>
                    <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-orange">
                      {item.phase}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-cream sm:text-2xl">
                    {item.title}
                  </h3>
                </div>

                {/* Narrative Copy */}
                <div className="lg:col-span-4">
                  <p className="text-base leading-relaxed text-[color:var(--muted-on-navy)]">
                    {item.copy}
                  </p>
                </div>

                {/* Key Capabilities */}
                <div className="border-t border-cream/15 pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-cream/70 mb-3">
                    Key Features:
                  </p>
                  <ul className="space-y-2 text-xs text-[color:var(--muted-on-navy)]">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-orange shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


