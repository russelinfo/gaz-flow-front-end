/**
 * Reusable animated flame — the Pleingaz signature mark.
 * The inner cone flickers subtly; pausing on hover intensifies it.
 */
export default function Flame({ className = 'h-6 w-6', animate = true }) {
  return (
    <svg
      viewBox="0 0 48 64"
      className={className}
      role="img"
      aria-label="Flamme Pleingaz"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="flameOuter" x1="24" y1="4" x2="24" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffd23f" />
          <stop offset="0.5" stopColor="#ff7a00" />
          <stop offset="1" stopColor="#e30613" />
        </linearGradient>
        <linearGradient id="flameInner" x1="24" y1="24" x2="24" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset="1" stopColor="#ffb200" />
        </linearGradient>
      </defs>
      <g className={animate ? 'origin-bottom animate-flicker' : ''} style={{ transformBox: 'fill-box' }}>
        <path
          d="M24 2c2 10-6 13-6 22 0 0-5-3-5-9C6 22 4 34 4 42c0 12 9 20 20 20s20-8 20-20c0-14-11-20-14-30-1.5-5-4-8-6-10Z"
          fill="url(#flameOuter)"
        />
        <path
          d="M24 28c1.5 6-4 8-4 14 0 5 4 8 4 8s4-3 4-8c0-4-3-6-4-10-.4-1.6-.6-2.7 0-4Z"
          fill="url(#flameInner)"
        />
      </g>
    </svg>
  )
}
