import GasBottle from './GasBottle.jsx'
import Flame from './Flame.jsx'
import { IconArrowRight, IconCheck, IconWhatsapp } from './icons.jsx'
import { CONTACT } from '../data/site.js'

const BULLETS = ['Livraison le jour même', 'Bouteilles scellées & pesées', 'Paiement à la livraison']

export default function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden bg-white pt-28 sm:pt-32 lg:pt-36">
      {/* decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl" />
        <div className="absolute -left-32 top-40 h-80 w-80 rounded-full bg-flame-yellow/20 blur-3xl" />
      </div>

      <div className="container grid items-center gap-12 pb-16 lg:grid-cols-2 lg:gap-8 lg:pb-24">
        {/* Copy */}
        <div className="animate-fade-up">
          <span className="eyebrow">
            <Flame className="h-4 w-4" /> Bouteilles toujours pleines
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            L’énergie qui ne vous laisse{' '}
            <span className="relative whitespace-nowrap text-brand-600">
              jamais à sec
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-brand-300"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9C60 3 240 3 298 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Pleingaz livre du gaz domestique et professionnel, propre et certifié, directement chez vous.
            Commandez en un clic, nous nous occupons du reste.
          </p>

          <ul className="mt-7 grid gap-2 sm:grid-cols-2">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm font-medium text-ink">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#commander" className="btn-primary">
              Commander maintenant
              <IconArrowRight />
            </a>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              <IconWhatsapp className="h-5 w-5" />
              Commander sur WhatsApp
            </a>
          </div>

          <p className="mt-6 text-sm text-ink-muted">
            Déjà <span className="font-bold text-brand-600">+1,2 million</span> de foyers nous font confiance.
          </p>
        </div>

        {/* Visual */}
        <div className="relative animate-fade-in" style={{ animationDelay: '150ms' }}>
          <div className="relative mx-auto flex max-w-md items-end justify-center gap-4 rounded-[2rem] bg-brand-radial p-8 shadow-glow sm:p-10">
            <div aria-hidden="true" className="absolute inset-0 grid-pattern rounded-[2rem] opacity-60" />

            {/* Floating flame badge */}
            <div className="absolute -right-4 top-6 z-20 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-card sm:-right-6">
              <Flame className="h-8 w-7" />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-ink-muted">Remplissage</p>
                <p className="text-sm font-extrabold text-brand-600">100% du poids</p>
              </div>
            </div>

            <div className="relative z-10 animate-float" style={{ animationDelay: '0.4s' }}>
              <GasBottle tone="red" label="Bouteille de gaz Pleingaz 12,5 kg" className="h-56 w-auto drop-shadow-2xl sm:h-64" />
            </div>
            <div className="relative z-10 animate-float">
              <GasBottle tone="amber" label="Bouteille de gaz Pleingaz 6 kg" className="h-40 w-auto drop-shadow-2xl sm:h-48" />
            </div>

            {/* Delivery badge */}
            <div className="absolute -bottom-5 left-4 z-20 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-card">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-600">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <circle cx="7" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="18" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-ink-muted">Livraison</p>
                <p className="text-sm font-extrabold text-brand-600">le jour même</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div aria-hidden="true" className="text-brand-50">
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="h-12 w-full sm:h-16">
          <path d="M0 40C240 80 480 80 720 50 960 20 1200 20 1440 40V80H0V40Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  )
}
