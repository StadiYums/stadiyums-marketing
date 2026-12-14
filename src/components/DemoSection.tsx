import { ReplyForm } from "./ReplyForm";

export function DemoSection() {
  return (
    <section id="request-demo" aria-labelledby="demo-heading" className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[73.5rem] overflow-hidden rounded-[40px] border border-line lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col bg-orange px-8 py-12 text-navy sm:px-12 sm:py-14">
          <h2
            id="demo-heading"
            className="text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-white"
          >
            See it running in your stadium.
          </h2>
          <p className="mt-5 text-lg font-semibold leading-relaxed">
            We&apos;ll build a live demo with your seating map, kitchen stations and runner routes.
          </p>
          <p className="mt-auto pt-10 font-semibold leading-relaxed">
            You&apos;ll talk directly with founders Marco and Alex.
          </p>
        </div>
        <div className="bg-paper px-6 py-10 sm:px-12 sm:py-12">
          <ReplyForm />
        </div>
      </div>
    </section>
  );
}
