/**
 * Minimal geometric fox line-glyph — intelligence seal, not mascot.
 * Angular mask drawn with strokes; the two amber diamond eyes are the
 * only color. Inherits line color via currentColor so contexts can
 * render it as faint watermark, gate aperture, or card stamp.
 */
export default function FoxSeal({
  className,
  size = 44,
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
      {/* head + ears, one angular outline */}
      <path
        d="M32 11 L15 4 L8 21 L14 35 L32 57 L50 35 L56 21 L49 4 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      {/* muzzle chevron */}
      <path d="M22 32 L32 45 L42 32" stroke="currentColor" strokeWidth="2" />
      {/* inner ear notches */}
      <path d="M18 9 L20 19" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      <path d="M46 9 L44 19" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      {/* amber eyes — the fox-eye accent */}
      <path d="M23 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="var(--gAmber, #E8A13D)" />
      <path d="M41 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="var(--gAmber, #E8A13D)" />
    </svg>
  );
}
