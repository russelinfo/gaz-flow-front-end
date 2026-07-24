import { NEWS } from '../data/site.js'
import { IconArrowRight } from './icons.jsx'
import NewsThumb from './NewsThumb.jsx'

export default function News() {
  return (
    <section id="actualites" className="section bg-brand-50">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 reveal sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="eyebrow">Actualités</span>
            <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">Les dernières nouvelles</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Suivez l’actualité de Pleingaz : réseau, sécurité et engagements pour une énergie plus accessible.
            </p>
          </div>
          <a href="#actualites" className="btn-ghost shrink-0">
            Toutes les actualités
            <IconArrowRight />
          </a>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {NEWS.map((n, i) => (
            <article
              key={n.title}
              className="group card reveal flex flex-col overflow-hidden hover:-translate-y-1.5 hover:shadow-soft"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <NewsThumb category={n.category} title={n.title} />
                </div>
                <span className="absolute left-4 top-4 z-10 rounded-full bg-brand-600 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-white shadow-soft">
                  {n.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <time className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{n.date}</time>
                <h3 className="mt-2 text-lg font-bold leading-snug text-ink transition-colors group-hover:text-brand-600">
                  {n.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{n.excerpt}</p>
                <a
                  href="#actualites"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600"
                >
                  Lire la suite
                  <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
