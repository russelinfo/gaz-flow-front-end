import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { NAV_LINKS, CONTACT } from '../data/site.js'
import { IconMenu, IconClose, IconPhone, IconArrowRight } from './icons.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-card backdrop-blur-md' : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <a
        href="#produits"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Aller au contenu
      </a>

      <nav className="container flex h-20 items-center justify-between" aria-label="Navigation principale">
        <a href="#accueil" className="shrink-0" aria-label="Pleingaz — accueil">
          <Logo />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-brand-600"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-brand-600 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={CONTACT.phoneHref} className="hidden items-center gap-2 whitespace-nowrap text-sm font-semibold text-ink xl:flex">
            <IconPhone className="h-5 w-5 text-brand-600" />
            {CONTACT.phone}
          </a>
          <a href="#commander" className="btn-primary hidden sm:inline-flex">
            Commander
            <IconArrowRight />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 text-ink transition-colors hover:bg-brand-50 lg:hidden"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`fixed inset-0 top-20 bg-ink/40 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute inset-x-0 top-20 origin-top border-t border-black/5 bg-white px-5 pb-8 pt-4 shadow-card transition-all duration-300 ${
            open ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-brand-50 hover:text-brand-600"
                >
                  {link.label}
                  <IconArrowRight className="h-4 w-4 text-brand-400" />
                </a>
              </li>
            ))}
          </ul>
          <a href="#commander" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
            Commander du gaz
            <IconArrowRight />
          </a>
          <a href={CONTACT.phoneHref} className="btn-outline mt-3 w-full">
            <IconPhone className="h-5 w-5" />
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </header>
  )
}
