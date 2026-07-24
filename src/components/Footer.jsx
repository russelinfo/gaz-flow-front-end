import Logo from './Logo.jsx'
import { FOOTER_LINKS, CONTACT } from '../data/site.js'
import {
  IconFacebook,
  IconInstagram,
  IconLinkedin,
  IconPhone,
  IconMail,
  IconArrowRight,
} from './icons.jsx'

const SOCIALS = [
  { icon: IconFacebook, label: 'Facebook', href: '#' },
  { icon: IconInstagram, label: 'Instagram', href: '#' },
  { icon: IconLinkedin, label: 'LinkedIn', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container flex flex-col items-center justify-between gap-6 py-12 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Prêt à ne plus jamais manquer de gaz&nbsp;?</h2>
            <p className="mt-2 text-white/70">Commandez en quelques minutes, on s’occupe de la livraison.</p>
          </div>
          <a href="#commander" className="btn-primary shrink-0">
            Commander maintenant
            <IconArrowRight />
          </a>
        </div>
      </div>

      {/* Main */}
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo variant="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Pleingaz, votre fournisseur d’énergie de confiance. Des bouteilles certifiées, toujours pleines,
            livrées où vous êtes.
          </p>

          <div className="mt-6 space-y-2 text-sm">
            <a href={CONTACT.phoneHref} className="flex items-center gap-2 transition-colors hover:text-white">
              <IconPhone className="h-4 w-4 text-brand-400" />
              {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
              <IconMail className="h-4 w-4 text-brand-400" />
              {CONTACT.email}
            </a>
          </div>

          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600 hover:text-white"
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>

        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">{title}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-brand-500 transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Pleingaz — Bouteilles toujours pleines. Tous droits réservés.</p>
          <div className="flex gap-5">
            <a href="#" className="transition-colors hover:text-white">
              Mentions légales
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
