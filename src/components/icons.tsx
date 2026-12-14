type IconProps = { className?: string };

function Stroke({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M5 12l5 5 9-10" />
    </Stroke>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Stroke>
  );
}

export function RunnerIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <circle cx="14" cy="4" r="2" />
      <path d="M10 21l2-6 3 3v3M8 11l3-3 3 1 2 3h3M11 8l-1 5" />
    </Stroke>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M11 18h2" />
    </Stroke>
  );
}

export function RouteIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M4 12h6l4-6h6M14 18h6M10 12l4 6" />
    </Stroke>
  );
}

export function QueueIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M8 6h12M8 12h12M8 18h12" />
      <circle cx="4" cy="6" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="18" r="1" />
    </Stroke>
  );
}

export function SlidersIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </Stroke>
  );
}

export function ChartIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </Stroke>
  );
}

export function NoKioskIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M3 3l18 18" />
    </Stroke>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </Stroke>
  );
}
