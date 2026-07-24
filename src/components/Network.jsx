import { REGIONS } from '../data/site.js'
import { IconPin, IconArrowRight } from './icons.jsx'

// Decorative pin coordinates over the stylised map (viewBox 0 0 400 360).
const PINS = [
  { x: 120, y: 250, delay: '0s' },
  { x: 175, y: 200, delay: '0.4s' },
  { x: 230, y: 150, delay: '0.8s' },
  { x: 300, y: 110, delay: '1.2s' },
  { x: 90, y: 170, delay: '1.6s' },
]

export default function Network() {
  return (
    <section id="reseau" className="section bg-white">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        {/* Copy + regions */}
        <div className="reveal">
          <span className="eyebrow">
            <IconPin className="h-4 w-4" /> Réseau de proximité
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
            Un revendeur Pleingaz près de chez vous
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Notre maillage de points de vente et de livreurs couvre les grandes villes comme les quartiers,
            pour un gaz toujours disponible, à quelques minutes de votre porte.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {REGIONS.map((r) => (
              <span
                key={r}
                className="group inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700 transition-all duration-300 hover:border-brand-600 hover:bg-brand-600 hover:text-white"
              >
                <IconPin className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                {r}
              </span>
            ))}
          </div>

          <a href="#contact" className="btn-outline mt-9">
            Trouver un point de vente
            <IconArrowRight />
          </a>
        </div>

        {/* Map */}
        <div className="reveal" style={{ transitionDelay: '120ms' }}>
          <div className="relative mx-auto max-w-md rounded-3xl bg-brand-50 p-6 shadow-card sm:p-8">
            <svg viewBox="0 0 400 360" className="h-auto w-full" role="img" aria-label="Carte de couverture du réseau Pleingaz">
              <title>Carte de couverture du réseau Pleingaz</title>
              {/* abstract landmass */}
              <path
                d="M70 120c20-40 70-60 120-55s90 20 130 50 30 90 5 130-90 55-140 45-100-30-120-70-15-60 5-100Z"
                fill="#ffffff"
                stroke="#ffc5c5"
                strokeWidth="2"
              />
              {/* route lines */}
              <g stroke="#ff9d9d" strokeWidth="2" strokeDasharray="4 6" fill="none">
                <path d="M120 250 175 200 230 150 300 110" />
                <path d="M90 170 175 200" />
              </g>
              {/* pins */}
              {PINS.map((p, i) => (
                <g key={i} transform={`translate(${p.x} ${p.y})`}>
                  <circle r="18" fill="#e30613" opacity="0.12">
                    <animate attributeName="r" values="10;22;10" dur="2.4s" begin={p.delay} repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.22;0;0.22" dur="2.4s" begin={p.delay} repeatCount="indefinite" />
                  </circle>
                  <path d="M0 -14C7 -14 12 -9 12 -2 12 6 0 16 0 16S-12 6-12 -2C-12 -9-7 -14 0 -14Z" fill="#e30613" />
                  <circle cy="-2" r="4" fill="#fff" />
                </g>
              ))}
            </svg>

            <div className="pointer-events-none absolute bottom-6 left-6 rounded-2xl bg-white px-4 py-3 shadow-card">
              <p className="text-2xl font-extrabold text-brand-600">+3 500</p>
              <p className="text-xs font-medium text-ink-muted">points de vente</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
