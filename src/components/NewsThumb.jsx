import { Icon } from './iconMap.jsx'

/**
 * Self-contained, crisp SVG thumbnail for a news card — no network needed,
 * so it never shows a broken image. Each category gets its own accent + motif.
 * Carries a descriptive `aria-label`/`title` for accessibility.
 */
const THEMES = {
  Réseau: { from: '#e30613', to: '#830e16', icon: 'truck' },
  Sécurité: { from: '#ff7a00', to: '#e30613', icon: 'shield' },
  Engagement: { from: '#bf0410', to: '#480105', icon: 'leaf' },
}

export default function NewsThumb({ category, title, className = '' }) {
  const t = THEMES[category] ?? THEMES.Réseau
  const uid = `nt-${t.icon}`
  return (
    <div className={`relative h-full w-full ${className}`}>
      <svg
        viewBox="0 0 640 400"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Illustration de l’actualité : ${title}`}
      >
        <title>{`Illustration de l’actualité : ${title}`}</title>
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={t.from} />
            <stop offset="1" stopColor={t.to} />
          </linearGradient>
          <pattern id={`${uid}-dots`} width="26" height="26" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="rgba(255,255,255,0.14)" />
          </pattern>
        </defs>
        <rect width="640" height="400" fill={`url(#${uid}-bg)`} />
        <rect width="640" height="400" fill={`url(#${uid}-dots)`} />
        {/* soft flame arc */}
        <path d="M-40 320c160-80 320-40 460-140 120-84 260-60 300-40v300H-40Z" fill="rgba(0,0,0,0.12)" />
        <circle cx="520" cy="90" r="120" fill="rgba(255,255,255,0.08)" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-20 w-20 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm">
          <Icon name={t.icon} className="h-10 w-10" />
        </span>
      </div>
    </div>
  )
}
