import { FEATURES } from '../data/site.js'
import { Icon } from './iconMap.jsx'

export default function Features() {
  return (
    <section id="pourquoi" className="relative z-10 -mt-2 bg-brand-50">
      <div className="container">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <article
              key={f.title}
              className="group card reveal p-6 hover:-translate-y-1 hover:shadow-soft"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                <Icon name={f.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
