/**
 * Shared geometric fox seal — the RangeClarity intelligence mark.
 * Angular line glyph with two amber fox-eye diamonds. The line color
 * inherits currentColor; the eyes are the constant fox-eye amber
 * (#E8A13D) regardless of the page's --accent, so the seal reads
 * identically across the homepage, beta funnel, and setup pages.
 * Server-safe (pure SVG, no client hooks).
 */
export default function FoxSeal({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 11 L15 4 L8 21 L14 35 L32 57 L50 35 L56 21 L49 4 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="miter"
      />
      <path d="M22 32 L32 45 L42 32" stroke="currentColor" strokeWidth="2.4" />
      <path d="M23 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="#E8A13D" />
      <path d="M41 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="#E8A13D" />
    </svg>
  );
}
