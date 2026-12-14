const promises = [
  {
    title: (
      <>
        No app
        <br />
        download.
      </>
    ),
    body: "Fans order from the mobile web in seconds. Nothing to install, no account to create.",
  },
  {
    title: (
      <>
        No kiosks to
        <br />
        install.
      </>
    ),
    body: "Standard phones and tablets, your printers, your network. Nothing bolted to the concourse.",
  },
  {
    title: (
      <>
        <span className="text-orange-2">No</span> outside
        <br />
        couriers.
      </>
    ),
    body: "Your concession team cooks it and your concourse staff carries it.",
  },
];

export function Promises() {
  return (
    <section aria-label="What you don't need" className="px-5 sm:px-8">
      <ul className="mx-auto grid max-w-[73.5rem] gap-10 rounded-[40px] bg-navy px-8 py-14 text-white sm:px-14 sm:py-[72px] md:grid-cols-3 md:gap-12">
        {promises.map((p, i) => (
          <li key={i}>
            <p className="text-[clamp(2rem,3.2vw,2.5rem)] font-extrabold leading-none tracking-[-0.04em]">{p.title}</p>
            <p className="mt-4 leading-relaxed text-on-navy">{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
