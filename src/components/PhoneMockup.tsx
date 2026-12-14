const menu = [
  {
    name: "Loaded ballpark nachos",
    meta: "Stand 4 · $14.50",
    tint: "bg-[#FFE3C2]",
    qty: null,
    art: (
      <>
        <path d="M4 24h24l-3 4H7z" fill="#C7772E" />
        <path d="M7 23l5-12 4 12zM13 23l5-14 5 14zM19 23l4-10 4 10z" fill="#F2B640" />
        <circle cx="16" cy="18" r="2" fill="#D9452B" />
      </>
    ),
  },
  {
    name: "Stadium craft soda",
    meta: "Stand 4 · $6.50",
    tint: "bg-[#DDEBFF]",
    qty: 2,
    art: (
      <>
        <path d="M9 9h14l-2 19H11z" fill="#3D7BE0" />
        <path d="M9 9h14v3H9z" fill="#2A5DB4" />
        <path d="M17 9l3-6" stroke="#D9452B" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Warm churro bag",
    meta: "Stand 4 · $6.50",
    tint: "bg-[#F7E6D2]",
    qty: 1,
    art: (
      <>
        <path d="M8 28l8-22 3 1-8 22z" fill="#C9822F" />
        <path d="M14 28l6-21 3 1-6 21z" fill="#E09B45" />
        <path d="M6 20h20v8H6z" fill="#E8D3B5" />
      </>
    ),
  },
];

/** Illustrative fan menu. Sample items and prices, not a real venue's menu. */
export function PhoneMockup() {
  return (
    <div
      role="img"
      aria-label="Phone showing the StadiYums fan menu, delivering to Section 108, Row G, Seat 12"
      className="relative h-[580px] w-[292px] shrink-0 rounded-[46px] bg-navy p-2.5 shadow-[0_40px_80px_-30px_rgba(60,20,0,0.6)]"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-[37px] bg-paper px-4 pb-3.5 pt-6">
        <p className="text-[11px] font-semibold text-muted">Delivering to</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-base font-extrabold tracking-[-0.02em] text-navy">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#FD490A" aria-hidden="true">
            <path d="M12 22s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z" />
          </svg>
          Sec 108 · Row G · Seat 12
        </p>
        <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-surface px-3 py-2.5 text-xs text-muted">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          Search nachos, drinks and more
        </div>
        <div className="mt-3 flex gap-1.5 text-[11px] font-bold text-navy">
          <span className="rounded-full bg-navy px-2.5 py-1.5 text-white">Popular</span>
          <span className="rounded-full bg-surface px-2.5 py-1.5">Mains</span>
          <span className="rounded-full bg-surface px-2.5 py-1.5">Snacks</span>
          <span className="rounded-full bg-surface px-2.5 py-1.5">Drinks</span>
        </div>
        <p className="mt-4 text-sm font-extrabold text-navy">Closest to your seat</p>
        <ul className="mt-2.5 space-y-2.5">
          {menu.map((item) => (
            <li key={item.name} className="flex items-center gap-2.5">
              <span className={`flex h-[54px] w-[54px] items-center justify-center rounded-[14px] ${item.tint}`}>
                <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
                  {item.art}
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold text-navy">{item.name}</span>
                <span className="mt-0.5 block text-[11px] text-muted">{item.meta}</span>
              </span>
              {item.qty ? (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange text-xs font-extrabold text-navy">
                  {item.qty}
                </span>
              ) : (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy font-bold text-white">+</span>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between rounded-2xl bg-orange px-4 py-3.5 text-sm font-extrabold text-navy">
          <span>View cart · 4 items</span>
          <span>$34.00</span>
        </div>
      </div>
    </div>
  );
}
