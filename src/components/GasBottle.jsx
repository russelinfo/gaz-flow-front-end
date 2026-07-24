/**
 * Crisp, scalable SVG illustration of a Pleingaz gas cylinder.
 * Used as a lightweight "placeholder image" for the product range —
 * every instance carries a descriptive label via `title`/`aria-label`.
 *
 * `tone` swaps the body colour so the range reads as distinct products.
 */
const TONES = {
  red: { body: '#e30613', bodyDark: '#bf0410', highlight: '#ff6464' },
  crimson: { body: '#9e0813', bodyDark: '#7a0410', highlight: '#f5333a' },
  amber: { body: '#ff7a00', bodyDark: '#e35d00', highlight: '#ffb200' },
  slate: { body: '#4a3f42', bodyDark: '#2a2224', highlight: '#7a6d70' },
}

export default function GasBottle({ tone = 'red', label = 'Bouteille de gaz Pleingaz', className = 'h-40 w-auto' }) {
  const c = TONES[tone] ?? TONES.red
  const uid = `gb-${tone}`
  return (
    <svg
      viewBox="0 0 120 200"
      className={className}
      role="img"
      aria-label={label}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{label}</title>
      <defs>
        <linearGradient id={`${uid}-body`} x1="20" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c.bodyDark} />
          <stop offset="0.32" stopColor={c.body} />
          <stop offset="0.5" stopColor={c.highlight} />
          <stop offset="0.68" stopColor={c.body} />
          <stop offset="1" stopColor={c.bodyDark} />
        </linearGradient>
        <linearGradient id={`${uid}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f7f7" />
          <stop offset="1" stopColor="#cfcfcf" />
        </linearGradient>
      </defs>

      {/* soft shadow */}
      <ellipse cx="60" cy="190" rx="40" ry="7" fill="rgba(26,20,22,0.14)" />

      {/* valve + collar */}
      <rect x="52" y="8" width="16" height="14" rx="3" fill={`url(#${uid}-cap)`} stroke="#b8b8b8" strokeWidth="1" />
      <path d="M40 22h40a4 4 0 0 1 4 4v10H36V26a4 4 0 0 1 4-4Z" fill="#d8d8d8" />
      <rect x="34" y="34" width="52" height="8" rx="3" fill="#c2c2c2" />

      {/* body */}
      <path
        d="M30 46c0-3 2-5 5-5h50c3 0 5 2 5 5v122c0 8-7 14-16 14H46c-9 0-16-6-16-14V46Z"
        fill={`url(#${uid}-body)`}
      />
      {/* glossy highlight */}
      <path d="M40 50c0-2 1-3 3-3h6c2 0 3 1 3 3v120c0 3-2 5-5 5s-7-2-7-6V50Z" fill="rgba(255,255,255,0.22)" />

      {/* label band */}
      <rect x="30" y="86" width="60" height="44" fill="#ffffff" opacity="0.96" />
      <text
        x="60"
        y="104"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="13"
        fill={c.body}
        letterSpacing="0.5"
      >
        PLEIN
      </text>
      <text
        x="60"
        y="120"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="13"
        fill={c.body}
        letterSpacing="0.5"
      >
        GAZ
      </text>
    </svg>
  )
}
