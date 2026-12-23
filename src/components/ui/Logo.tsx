/**
 * The star cup, the same drawing as the app icons. The cup takes the text
 * colour; pass the surface colour so the star reads as cut out of it.
 */
export function Logo({
  starColor = 'var(--bg)',
  className = 'size-16',
}: {
  starColor?: string
  className?: string
}) {
  return (
    <svg viewBox="36 36 120 126" aria-hidden="true" className={className}>
      <path
        d="M56 58H42V66C42 83 52 94 68 96M136 58H150V66C150 83 140 94 124 96"
        fill="none"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M54 44H138V80C138 104 119 122 96 122C73 122 54 104 54 80Z" fill="currentColor" />
      <path
        d="M96 56L101.6 70.3L116.9 71.2L105 80.9L108.9 95.8L96 87.5L83.1 95.8L87 80.9L75.1 71.2L90.4 70.3Z"
        fill={starColor}
      />
      <rect x="86" y="120" width="20" height="22" fill="currentColor" />
      <rect x="62" y="140" width="68" height="14" rx="7" fill="currentColor" />
    </svg>
  )
}
