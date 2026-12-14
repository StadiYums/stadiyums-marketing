import { ChartIcon, NoKioskIcon, PhoneIcon, QueueIcon, RouteIcon, SlidersIcon } from "./icons";
import { container, sectionHeading, sectionLead } from "./styles";

const features = [
  {
    icon: PhoneIcon,
    title: "Mobile in-seat ordering",
    body: "A web app branded for your venue. Fans scan, browse and pay with Apple Pay, Google Pay or card.",
  },
  {
    icon: RouteIcon,
    title: "Kitchen and stand routing",
    body: "Each item goes to the right prep stand, on your existing kitchen displays and thermal printers.",
  },
  {
    icon: QueueIcon,
    title: "Runner queue app",
    body: "A handheld queue with section, row and seat, plus aisle directions through the concourse.",
  },
  {
    icon: SlidersIcon,
    title: "Live menu and stand controls",
    body: "Pull sold-out items, change prices or pause ordering when a stand gets slammed.",
  },
  {
    icon: ChartIcon,
    title: "Live operations reporting",
    body: "Sales volume, top sellers and delivery times, by inning and by seating area.",
  },
  {
    icon: NoKioskIcon,
    title: "No kiosk hardware",
    body: "No kiosks to buy and no new wiring. Runs on standard devices over Wi-Fi or cellular.",
  },
];

export function Features() {
  return (
    <section id="platform" aria-labelledby="platform-heading" className="py-20 sm:py-28">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="platform-heading" className={`${sectionHeading} max-w-[40rem]`}>
            Everything your concessions team needs.
          </h2>
          <p className={`${sectionLead} max-w-[22rem]`}>
            Ordering, routing, delivery and reporting in one platform. All of it is included.
          </p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-[28px] bg-surface p-8">
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-orange-tint text-orange-deep">
                <Icon className="h-[26px] w-[26px]" />
              </span>
              <h3 className="mt-6 text-[21px] font-extrabold tracking-[-0.02em] text-navy">{title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
