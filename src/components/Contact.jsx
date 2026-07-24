import { useState } from 'react'
import { CONTACT, PRODUCTS } from '../data/site.js'
import { IconPhone, IconMail, IconPin, IconWhatsapp, IconCheck, IconArrowRight } from './icons.jsx'

const CHANNELS = [
  { icon: IconPhone, label: 'Appelez-nous', value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: IconMail, label: 'Écrivez-nous', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: IconPin, label: 'Rendez-nous visite', value: CONTACT.address, href: '#reseau' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Front-end only: no backend wired up. Show a friendly confirmation.
    setSent(true)
  }

  return (
    <section id="contact" className="section bg-white">
      <div className="container">
        <div className="overflow-hidden rounded-3xl border border-black/5 shadow-card lg:grid lg:grid-cols-2">
          {/* Info side */}
          <div className="relative overflow-hidden bg-brand-gradient p-8 text-white sm:p-10 lg:p-12">
            <div aria-hidden="true" className="absolute inset-0 grid-pattern opacity-40" />
            <div className="relative reveal">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]">
                Contact
              </span>
              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">Commandez votre gaz</h2>
              <p className="mt-4 max-w-md text-white/85">
                Une question, une livraison ou l’envie de devenir revendeur&nbsp;? Notre équipe vous répond
                rapidement, 7j/7.
              </p>

              <ul className="mt-9 space-y-5">
                {CHANNELS.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} className="group flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15 transition-colors group-hover:bg-white group-hover:text-brand-600">
                        <c.icon className="h-6 w-6" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-white/70">{c.label}</span>
                        <span className="block font-semibold">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn mt-9 bg-white text-brand-600 hover:-translate-y-0.5 hover:shadow-glow"
              >
                <IconWhatsapp className="h-5 w-5" />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>

          {/* Form side */}
          <div className="p-8 sm:p-10 lg:p-12">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center reveal">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <IconCheck className="h-8 w-8" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-ink">Demande envoyée&nbsp;!</h3>
                <p className="mt-2 max-w-sm text-ink-soft">
                  Merci pour votre confiance. Un conseiller Pleingaz vous rappelle dans les plus brefs délais
                  pour confirmer votre livraison.
                </p>
                <button type="button" onClick={() => setSent(false)} className="btn-outline mt-6">
                  Nouvelle demande
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="reveal space-y-5">
                <h3 className="text-2xl font-bold text-ink">Demande de livraison</h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Nom complet" placeholder="Jean Mbarga" autoComplete="name" />
                  <Field
                    id="phone"
                    label="Téléphone"
                    type="tel"
                    placeholder="+237 6 90 00 00 00"
                    autoComplete="tel"
                  />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="product" className="text-sm font-medium text-ink">
                      Produit souhaité
                    </label>
                    <select
                      id="product"
                      name="product"
                      className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Choisir…
                      </option>
                      {PRODUCTS.map((p) => (
                        <option key={p.name} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Field id="city" label="Ville / Quartier" placeholder="Douala, Akwa" autoComplete="address-level2" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-medium text-ink">
                    Message <span className="font-normal text-ink-muted">(facultatif)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Précisez l’adresse ou l’horaire de livraison…"
                    className="resize-none rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15"
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Envoyer ma demande
                  <IconArrowRight />
                </button>
                <p className="text-center text-xs text-ink-muted">
                  En envoyant, vous acceptez d’être recontacté par Pleingaz au sujet de votre commande.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, type = 'text', placeholder, autoComplete }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15"
      />
    </div>
  )
}
