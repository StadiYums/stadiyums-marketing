import { ReplyForm } from "./ReplyForm";

export function ReplySection() {
  return (
    <section id="request-demo" className="bg-cream border-b border-line" aria-labelledby="reply-heading">
      <div className="mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        {/* Left Navy Column */}
        <div className="bg-navy px-4 py-16 text-cream sm:px-8 sm:py-20">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            Get in Touch
          </span>
          <h2
            id="reply-heading"
            className="font-display mt-3 text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-cream"
          >
            Launch in-seat ordering in your venue.
          </h2>
          <p className="mt-6 max-w-[38ch] text-base leading-relaxed text-[color:var(--muted-on-navy)]">
            Send us your stadium details. We will prepare a live demonstration showing your seating map, kitchen
            stations, and runner routing.
          </p>

          <div className="mt-10 space-y-4 border-t border-cream/20 pt-6 text-xs text-[color:var(--muted-on-navy)]">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              <span>Live product demonstration of fan ordering and runner queue</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" />
              <span>Custom concourse routing tailored to your building</span>
            </div>
          </div>
        </div>

        {/* Right Ruled Form Column */}
        <div className="border-t border-dashed border-navy px-4 py-14 sm:px-8 sm:py-16 lg:border-t-0 lg:border-l lg:border-dashed">
          <ReplyForm />
        </div>
      </div>
    </section>
  );
}


