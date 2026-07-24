import { STEPS } from '../data/site.js'
import { Icon } from './iconMap.jsx'

export default function HowItWorks() {
  return (
    <section id="commander" className="section bg-brand-50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="eyebrow">Simple & rapide</span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">Commander en 3 étapes</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Pas de file d’attente, pas de bouteille à porter. On s’occupe de tout, de la commande à votre cuisine.
          </p>
        </div>

        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          {/* connecting line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-transparent via-brand-300 to-transparent md:block"
          />
          {STEPS.map((s, i) => (
            <div
              key={s.step}
              className="group relative reveal text-center"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative z-10 mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-gradient text-white shadow-soft transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                <Icon name={s.icon} className="h-8 w-8" />
                <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-white text-xs font-extrabold text-brand-600 shadow-card">
                  {s.step}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-soft">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center reveal">
          <a href="#contact" className="btn-primary">
            Passer commande
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
