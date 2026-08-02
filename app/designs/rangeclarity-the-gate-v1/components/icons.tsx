/**
 * The Gate v1 — custom icon set.
 * One family: 20×20 grid, 1.6 stroke, round caps, currentColor.
 * No emoji, no mixed libraries (brief §15).
 */

type P = { className?: string; size?: number };

function Base({ children, className, size = 18 }: P & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* hero micro-features + how-it-works */

export function IconScan(p: P) {
  return (
    <Base {...p}>
      <path d="M3 6.5V4.2A1.2 1.2 0 0 1 4.2 3h2.3M13.5 3h2.3A1.2 1.2 0 0 1 17 4.2v2.3M17 13.5v2.3a1.2 1.2 0 0 1-1.2 1.2h-2.3M6.5 17H4.2A1.2 1.2 0 0 1 3 15.8v-2.3" />
      <path d="M6 12.2 8.6 9.4l2 1.8 3.4-4" />
    </Base>
  );
}

export function IconScore(p: P) {
  return (
    <Base {...p}>
      <circle cx="10" cy="10" r="6.8" />
      <path d="M10 5.8V10l3 1.8" />
    </Base>
  );
}

export function IconNoise(p: P) {
  return (
    <Base {...p}>
      <path d="M3.5 10h2.2l1.6-4 2.4 8 1.8-5.6 1 1.6h4" />
      <path d="M14.6 5.4l2.8 2.8M17.4 5.4l-2.8 2.8" strokeWidth="1.4" />
    </Base>
  );
}

export function IconFocus(p: P) {
  return (
    <Base {...p}>
      <circle cx="10" cy="10" r="6.6" />
      <circle cx="10" cy="10" r="2.4" />
      <path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2" />
    </Base>
  );
}

export function IconEngine(p: P) {
  return (
    <Base {...p}>
      <rect x="5.4" y="5.4" width="9.2" height="9.2" rx="1.4" />
      <path d="M8 2.6v2.2M12 2.6v2.2M8 15.2v2.2M12 15.2v2.2M2.6 8h2.2M2.6 12h2.2M15.2 8h2.2M15.2 12h2.2" />
      <path d="M8.4 11.4 10 8.6l1.6 2.8" strokeWidth="1.4" />
    </Base>
  );
}

export function IconReport(p: P) {
  return (
    <Base {...p}>
      <rect x="4" y="2.8" width="12" height="14.4" rx="1.4" />
      <path d="M7 7h6M7 10h6M7 13h3.4" />
    </Base>
  );
}

/* verdict + list marks */

export function IconX(p: P) {
  return (
    <Base {...p}>
      <circle cx="10" cy="10" r="6.8" />
      <path d="M7.6 7.6l4.8 4.8M12.4 7.6l-4.8 4.8" />
    </Base>
  );
}

export function IconCheck(p: P) {
  return (
    <Base {...p}>
      <path d="M4.2 10.6 8 14.2l7.8-8.4" />
    </Base>
  );
}

export function IconPlay(p: P) {
  return (
    <Base {...p}>
      <circle cx="10" cy="10" r="6.8" />
      <path d="M8.4 7.4v5.2L12.8 10Z" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function IconArrow(p: P) {
  return (
    <Base {...p}>
      <path d="M3.5 10h12M11.5 6l4 4-4 4" />
    </Base>
  );
}

export function IconChevron(p: P) {
  return (
    <Base {...p}>
      <path d="M5.5 8l4.5 4.5L14.5 8" />
    </Base>
  );
}

/* demo panel chrome */

export function IconShare(p: P) {
  return (
    <Base {...p}>
      <circle cx="5.5" cy="10" r="2" />
      <circle cx="14.5" cy="5" r="2" />
      <circle cx="14.5" cy="15" r="2" />
      <path d="M7.3 9.1l5.4-3.2M7.3 10.9l5.4 3.2" />
    </Base>
  );
}

export function IconExport(p: P) {
  return (
    <Base {...p}>
      <path d="M10 12.6V3.4M6.8 6.4 10 3.2l3.2 3.2" />
      <path d="M4 12.6v2.6A1.4 1.4 0 0 0 5.4 16.6h9.2A1.4 1.4 0 0 0 16 15.2v-2.6" />
    </Base>
  );
}

export function IconStar(p: P) {
  return (
    <Base {...p}>
      <path d="m10 3 2 4.3 4.7.5-3.5 3.2 1 4.6L10 13.2 5.8 15.6l1-4.6L3.3 7.8 8 7.3Z" />
    </Base>
  );
}

export function IconExpand(p: P) {
  return (
    <Base {...p}>
      <rect x="3.6" y="3.6" width="12.8" height="12.8" rx="1.4" />
    </Base>
  );
}

export function IconRows(p: P) {
  return (
    <Base {...p}>
      <path d="M4 6h12M4 10h12M4 14h12" />
    </Base>
  );
}

export function IconClose(p: P) {
  return (
    <Base {...p}>
      <path d="M5 5l10 10M15 5 5 15" />
    </Base>
  );
}

export function IconFilter(p: P) {
  return (
    <Base {...p}>
      <path d="M3 5h14L12.2 10.6v4.6l-4.4 2v-6.6Z" />
    </Base>
  );
}

export function IconMenu(p: P) {
  return (
    <Base {...p}>
      <path d="M3.5 6.4h13M3.5 10h13M3.5 13.6h13" />
    </Base>
  );
}

/* footer trust */

export function IconTraders(p: P) {
  return (
    <Base {...p}>
      <circle cx="7" cy="7.4" r="2.6" />
      <path d="M2.8 16c.5-2.8 2.1-4.2 4.2-4.2s3.7 1.4 4.2 4.2" />
      <path d="M13.2 8.4h4M15.2 6.4v4M12.6 16c.3-1.9 1.3-3 2.9-3.3" />
    </Base>
  );
}

export function IconData(p: P) {
  return (
    <Base {...p}>
      <path d="M3.5 16.5v-5M8 16.5V8M12.5 16.5v-6.5M17 16.5V4.5" />
      <path d="M3 3.5h3.4v3.4" strokeWidth="0" />
    </Base>
  );
}

export function IconPrivacy(p: P) {
  return (
    <Base {...p}>
      <rect x="4.6" y="9" width="10.8" height="7.6" rx="1.4" />
      <path d="M7 9V6.6a3 3 0 0 1 6 0V9" />
      <path d="M10 12.2v1.8" />
    </Base>
  );
}

export function IconNoSignals(p: P) {
  return (
    <Base {...p}>
      <path d="M4 12.8 8 8.6l2.4 2.2 4-4.6" />
      <path d="M3.4 3.4l13.2 13.2" />
    </Base>
  );
}

export function IconShield(p: P) {
  return (
    <Base {...p}>
      <path d="M10 2.6 16.4 5v5c0 4.2-2.7 6.7-6.4 8-3.7-1.3-6.4-3.8-6.4-8V5Z" />
      <path d="M6.8 12.4l2-4.8 1.6 2.6 1.4-3.4 1.4 3.2" strokeWidth="1.3" />
    </Base>
  );
}

export const MICRO_ICON = {
  scan: IconScan,
  score: IconScore,
  noise: IconNoise,
  focus: IconFocus,
  engine: IconEngine,
  report: IconReport,
} as const;

export const TRUST_ICON = {
  traders: IconTraders,
  data: IconData,
  privacy: IconPrivacy,
  nosignals: IconNoSignals,
} as const;
