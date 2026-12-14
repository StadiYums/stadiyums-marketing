import { container, sectionHeading, sectionLead } from "./styles";

const venues = [
  {
    title: "Minor League Baseball",
    levels: ["Single-A", "High-A", "Double-A", "Triple-A"],
    body: "Grow in-seat concession sales on home game days with the staff you already have.",
  },
  {
    title: "Collegiate and independent parks",
    levels: ["NCAA Division I", "Independent leagues"],
    body: "Quick software setup. No permanent installs and no kiosk leases.",
  },
  {
    title: "Soccer and multi-sport stadiums",
    levels: ["Professional", "Semi-pro", "Municipal"],
    body: "Spread the halftime rush across the match by sending orders straight to seats.",
  },
];

export function Venues() {
  return (
    <section id="venues" aria-labelledby="venues-heading" className="py-20 sm:py-28">
      <div className={container}>
        <h2 id="venues-heading" className={`${sectionHeading} max-w-[48rem]`}>
          Built for any venue with numbered seats.
        </h2>
        <p className={`${sectionLead} mt-5 max-w-[40rem]`}>
          If you have concession kitchens and concourse runners, StadiYums maps every seat to its nearest stand.
          Baseball first, and ready for more.
        </p>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {venues.map((v) => (
            <li key={v.title} className="rounded-[28px] border border-line p-8">
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-navy">{v.title}</h3>
              <ul className="mt-3.5 flex flex-wrap gap-1.5 text-[13px] font-bold text-orange-deep">
                {v.levels.map((l) => (
                  <li key={l} className="rounded-full bg-orange-tint px-3 py-1.5">
                    {l}
                  </li>
                ))}
              </ul>
              <p className="mt-4 leading-relaxed text-muted">{v.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
