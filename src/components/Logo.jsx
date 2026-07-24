import Flame from './Flame.jsx'

/**
 * Pleingaz wordmark: "PLE〔flame〕NGAZ" with the tagline underneath.
 * `variant="light"` renders white text for dark backgrounds.
 */
export default function Logo({ className = '', variant = 'brand', withTagline = true }) {
  const isLight = variant === 'light'
  return (
    <span className={`inline-flex select-none flex-col leading-none ${className}`} aria-label="Pleingaz">
      <span className="flex items-center">
        <span
          className={`font-display text-2xl font-extrabold tracking-tight sm:text-[1.75rem] ${
            isLight ? 'text-white' : 'text-brand-600'
          }`}
        >
          PLE
        </span>
        <Flame className="mx-[1px] h-7 w-6 sm:h-8 sm:w-7" />
        <span
          className={`font-display text-2xl font-extrabold tracking-tight sm:text-[1.75rem] ${
            isLight ? 'text-white' : 'text-brand-600'
          }`}
        >
          NGAZ
        </span>
      </span>
      {withTagline && (
        <span
          className={`mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] sm:text-[0.65rem] ${
            isLight ? 'text-white/80' : 'text-brand-700'
          }`}
        >
          Bouteilles toujours pleines
        </span>
      )}
    </span>
  )
}
