type MonogramProps = {
  size?: number;
  className?: string;
  title?: string;
};

/**
 * Custom MH mark: an M and an H on one optical grid, drawn with strokes so it
 * stays crisp at favicon scale. The H crossbar carries the accent.
 */
export function Monogram({ size = 38, className = "", title }: MonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="1" y="1" width="62" height="62" rx="9" fill="#0D1117" stroke="#202833" strokeWidth="1.5" />
      <g stroke="#F0F3F6" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M14 45V19l9 16 9-16v26" />
        <path d="M39 19v26M53 19v26" />
      </g>
      <path d="M39 32h14" stroke="#00E5A0" strokeWidth="3" strokeLinecap="square" />
    </svg>
  );
}
