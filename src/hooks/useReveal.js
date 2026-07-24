import { useEffect } from 'react'

/**
 * Adds an IntersectionObserver that reveals any element carrying the
 * `.reveal` class once it scrolls into view. Elements can opt into a
 * stagger by setting `style={{ transitionDelay: '120ms' }}`.
 *
 * Cleans itself up on unmount and no-ops gracefully if IntersectionObserver
 * is unavailable (very old browsers / SSR).
 */
export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}
