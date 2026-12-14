import { site } from "@/lib/site";
import { CheckIcon, PinIcon, RunnerIcon } from "./icons";
import { PhoneMockup } from "./PhoneMockup";
import { container } from "./styles";

const promises = ["No app for fans", "No new hardware", "Your staff delivers"];

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="pb-16 pt-10 sm:pt-14 lg:pb-20">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]`}>
        <div>
          <h1
            id="hero-heading"
            className="text-[clamp(2.75rem,6.4vw,5rem)] font-extrabold leading-[1] tracking-[-0.045em] text-navy"
          >
            Stadium food, straight to <span className="text-orange">the seat.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted sm:text-[19px]">
            In-seat concession ordering for ballparks. Fans scan a QR code, order from their phone, and your own
            runners bring it to the exact section, row and seat.
          </p>

          <form
            action="/demo/"
            method="get"
            className="mt-8 flex max-w-[35rem] flex-col gap-2 rounded-[28px] border border-line bg-paper p-2 shadow-[0_12px_32px_-12px_rgba(11,29,51,0.18)] sm:flex-row sm:rounded-full"
          >
            <label className="flex min-h-13 flex-1 items-center gap-2.5 px-4">
              <PinIcon className="h-5 w-5 shrink-0 text-orange" />
              <span className="sr-only">Your stadium or ballpark</span>
              <input
                name="venue"
                type="text"
                autoComplete="organization"
                placeholder="Enter your stadium or ballpark"
                className="min-w-0 flex-1 bg-transparent text-base font-medium text-navy outline-none placeholder:text-[#6B7380]"
              />
            </label>
            <button
              type="submit"
              className="min-h-13 cursor-pointer rounded-full bg-navy px-7 font-bold text-white transition-colors hover:bg-navy-2"
            >
              Get a demo →
            </button>
          </form>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-semibold text-navy">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckIcon className="h-[18px] w-[18px] text-green" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-7 text-[15px] text-muted">
            Want to see it first?{" "}
            <a href={site.demoUrl} target="_blank" rel="noreferrer" className="font-bold text-orange-deep hover:underline">
              Try the live demo ↗
            </a>
          </p>
        </div>

        <div className="relative flex min-h-[640px] items-center justify-center overflow-hidden rounded-[40px] bg-orange px-6 py-10 sm:justify-end sm:px-12">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[60px] border-orange-ring"
          />
          <PhoneMockup />

          <div
            aria-hidden="true"
            className="absolute left-7 top-[72px] hidden w-[210px] rounded-[20px] bg-paper p-4 shadow-[0_24px_48px_-20px_rgba(60,20,0,0.45)] sm:block"
          >
            <div className="flex justify-between text-xs font-bold text-navy">
              <span>New order #4829</span>
              <span className="text-green">Printed</span>
            </div>
            <p className="mt-2 font-mono text-[22px] font-bold tracking-[-0.02em] text-navy">108 · G · 12</p>
            <p className="mt-1 text-xs text-muted">Stand 4 kitchen · 4 items</p>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-[72px] left-7 hidden w-[220px] rounded-[20px] bg-navy p-4 text-white sm:block"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange text-navy">
                <RunnerIcon className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-[13px] font-bold">Runner #04 is on the way</p>
                <p className="mt-0.5 text-xs text-on-navy">1B portal → Section 108</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-navy-soft">
              <div className="h-1.5 w-[70%] rounded-full bg-orange" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
