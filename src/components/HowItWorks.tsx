import { container, sectionHeading, sectionLead } from "./styles";

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5 text-[13px] font-semibold text-navy">
      {items.map((item) => (
        <li key={item} className="rounded-full bg-surface px-3 py-1.5">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Arrow() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center text-3xl font-extrabold text-orange lg:px-1">
      <span className="rotate-90 lg:rotate-0">→</span>
    </div>
  );
}

const cardClass = "flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-line";
const stageClass = "flex h-60 items-center justify-center p-7";

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="py-20 sm:py-28">
      <div className={container}>
        <h2 id="how-heading" className={`${sectionHeading} max-w-[48rem]`}>
          One order. Three screens. Zero lines.
        </h2>
        <p className={`${sectionLead} mt-5 max-w-[38rem]`}>
          StadiYums connects fan phones, your concession kitchens and your concourse runners in one software layer.
        </p>

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          <article className={cardClass}>
            <div className={`${stageClass} bg-orange-tint`} aria-hidden="true">
              <div className="w-full max-w-[260px] rounded-[18px] bg-paper p-4 shadow-[0_16px_32px_-18px_rgba(11,29,51,0.35)]">
                <p className="text-xs font-semibold text-muted">Seat found from QR code</p>
                <p className="mt-1 font-extrabold text-navy">Sec 108 · Row G · Seat 12</p>
                <p className="mt-3 flex justify-between text-[13px] font-semibold text-navy">
                  <span>Total</span>
                  <span>$34.00</span>
                </p>
                <p className="mt-3 rounded-[10px] bg-navy p-2.5 text-center text-[13px] font-bold text-white">
                  Pay with Apple Pay
                </p>
              </div>
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-navy">Fans order from their seat</h3>
              <p className="mt-2.5 leading-relaxed text-muted">
                Scan the code on the seat or open your stadium&apos;s link, pick from the menu, pay with Apple Pay,
                Google Pay or card.
              </p>
              <Chips items={["No app download", "Seat auto-detected", "Live menu"]} />
            </div>
          </article>

          <Arrow />

          <article className={cardClass}>
            <div className={`${stageClass} bg-surface`} aria-hidden="true">
              <div className="w-full max-w-[260px] rounded-md bg-paper p-4 font-mono text-navy shadow-[0_16px_32px_-18px_rgba(11,29,51,0.35)]">
                <p className="flex justify-between text-[11px] font-bold">
                  <span>STAND 4</span>
                  <span>#4829</span>
                </p>
                <p className="mt-2 text-2xl font-bold">108 · G · 12</p>
                <div className="mt-2 border-t-[1.5px] border-dashed border-navy pt-2 text-[11px] leading-[1.7]">
                  <p>1× Loaded nachos</p>
                  <p>2× Craft soda</p>
                  <p>1× Churro bag</p>
                </div>
              </div>
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-navy">Your kitchen gets the ticket</h3>
              <p className="mt-2.5 leading-relaxed text-muted">
                Orders print on the kitchen printers you already have, or show on your display screens, with the
                seat on every ticket.
              </p>
              <Chips items={["Existing printers", "Seat on every ticket", "Sorted by stand"]} />
            </div>
          </article>

          <Arrow />

          <article className={cardClass}>
            <div className={`${stageClass} bg-navy`} aria-hidden="true">
              <div className="flex w-full max-w-[260px] flex-col gap-2 text-white">
                <div className="flex items-center justify-between rounded-xl bg-orange px-3.5 py-3 text-navy">
                  <div>
                    <p className="font-mono text-[15px] font-bold">108 · G · 12</p>
                    <p className="mt-0.5 text-[11px] font-semibold">4 items · Stand 4</p>
                  </div>
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-extrabold">Picked up</span>
                </div>
                <div className="flex justify-between rounded-xl bg-navy-2 px-3.5 py-3">
                  <span className="font-mono text-sm font-bold">116 · M · 18</span>
                  <span className="text-[11px] text-on-navy">2 items</span>
                </div>
                <div className="flex justify-between rounded-xl bg-navy-2 px-3.5 py-3">
                  <span className="font-mono text-sm font-bold">14 · C · 4</span>
                  <span className="text-[11px] text-on-navy">1 item</span>
                </div>
              </div>
            </div>
            <div className="p-7">
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-navy">Your runners deliver it</h3>
              <p className="mt-2.5 leading-relaxed text-muted">
                Runners see a live queue with aisle directions and hand off food and cold drinks right at the seat.
                Fans never miss a pitch.
              </p>
              <Chips items={["Aisle directions", "Hand-off confirmation", "Your staff"]} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
