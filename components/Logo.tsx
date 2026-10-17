// Sellwright mark: a parcel with a strip of packing tape and an upward arrow.
export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="7" fill="var(--ink)" />
      <path d="M10 18 L24 11 L38 18 L38 34 L24 41 L10 34 Z" fill="none" stroke="var(--bg)" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M10 18 L24 25 L38 18 M24 25 L24 41" fill="none" stroke="var(--bg)" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M17 14.5 L31 21.5" stroke="var(--tape)" strokeWidth="4.5" />
      <path d="M28.5 33.5 L33 29 M33 29 L33 32.6 M33 29 L29.4 29" stroke="var(--tape)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
