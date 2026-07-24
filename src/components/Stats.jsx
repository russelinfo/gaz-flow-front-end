import { STATS } from '../data/site.js'
import Flame from './Flame.jsx'

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-brand-gradient py-16 text-white sm:py-20">
      <div aria-hidden="true" className="absolute inset-0 grid-pattern opacity-40" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 opacity-20">
        <Flame className="h-64 w-64 animate-spin-slow" animate={false} />
      </div>

      <div className="container relative">
        <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <p className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm font-medium text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
