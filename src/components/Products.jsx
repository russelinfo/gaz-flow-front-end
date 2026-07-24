import GasBottle from './GasBottle.jsx'
import { PRODUCTS } from '../data/site.js'
import { IconCheck, IconArrowRight } from './icons.jsx'

export default function Products() {
  return (
    <section id="produits" className="section bg-white">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="eyebrow">Notre gamme</span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
            Une bouteille pour chaque besoin
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Du foyer étudiant au grand restaurant, Pleingaz propose une gamme complète, certifiée et
            disponible partout.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <article
              key={p.name}
              className={`group card reveal relative flex flex-col overflow-hidden p-6 hover:-translate-y-2 hover:shadow-glow ${
                p.featured ? 'ring-2 ring-brand-600' : ''
              }`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {p.featured && (
                <span className="absolute right-4 top-4 rounded-full bg-brand-gradient px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white shadow-soft">
                  ★ {p.tag}
                </span>
              )}

              <div className="relative mx-auto flex h-44 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-brand-50/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105">
                  <GasBottle tone={p.tone} label={`Pleingaz — ${p.name}`} className="h-44 w-auto" />
                </div>
              </div>

              {!p.featured && (
                <span className="mt-2 self-start rounded-full bg-brand-50 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brand-700">
                  {p.tag}
                </span>
              )}

              <h3 className="mt-3 text-xl font-bold text-ink">{p.name}</h3>
              <p className="mt-1 text-sm font-semibold text-brand-600">{p.price}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.text}</p>

              <ul className="mt-4 space-y-2">
                {p.specs.map((s) => (
                  <li key={s} className="flex items-center gap-2 text-sm text-ink-soft">
                    <IconCheck className="h-4 w-4 shrink-0 text-brand-600" />
                    {s}
                  </li>
                ))}
              </ul>

              <a
                href="#commander"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-800"
              >
                Commander
                <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
