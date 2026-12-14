import { container, sectionHeading } from "./styles";

const faqs = [
  {
    q: "Do fans need to download an app?",
    a: "No. Fans scan the QR code at their seat and order from a mobile web menu with no sign-in.",
  },
  {
    q: "Who delivers the food?",
    a: "Your own concourse staff. StadiYums routes each order to your runners, with no third-party couriers in your building.",
  },
  {
    q: "Which POS systems do you support?",
    a: "Toast, Appetize (Shift4), Clover Sport and Square.",
  },
  {
    q: "What hardware do we need?",
    a: "Nothing new. Runners use standard phones or tablets, orders print on your existing kitchen printers, and it all runs on stadium Wi-Fi or cellular.",
  },
  {
    q: "How do we get started?",
    a: "Request a demo. We map your seating sections, concession stands and runner routes, then walk you through pricing and timing for your venue.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-surface py-20 sm:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}>
        <h2 id="faq-heading" className={sectionHeading}>
          Questions venues ask.
        </h2>
        <dl className="space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-[20px] bg-paper px-7 py-6">
              <dt className="text-lg font-extrabold text-navy">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
