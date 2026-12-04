import { useEffect } from 'react'

/** Fades sections in as they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.rv')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      })
    }, { threshold: 0.15 })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
}

/** Light/dark switch. The CSS reads the data-theme attribute set in index.html. */
export function toggleTheme() {
  const r = document.documentElement
  const next = r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
  r.setAttribute('data-theme', next)
  try { localStorage.setItem('tgp-theme', next) } catch { /* ignore */ }
}

/** Open the Guidelist subscribe modal from any call to action. */
export function openSubscribeModal() {
  window.dispatchEvent(new Event('tgp:open-subscribe-modal'))
}
