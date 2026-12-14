import { container } from "./styles";

const systems = ["Toast", "Appetize (Shift4)", "Clover Sport", "Square"];

export function PosStrip() {
  return (
    <section aria-label="Point of sale compatibility" className="border-y border-line">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-7`}>
        <p className="text-[15px] font-semibold text-muted">Plugs into the point of sale you already run</p>
        <ul className="flex flex-wrap gap-x-11 gap-y-3 text-2xl font-extrabold tracking-[-0.03em] text-[#5F6675]">
          {systems.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
