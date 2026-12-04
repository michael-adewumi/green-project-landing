import { useCallback, useEffect, useRef, useState } from 'react'
import SubscribeForm from './SubscribeForm'
import { isSubscribed, markPopupDismissed, popupDismissed } from '../lib/storage'

const DELAY_MS = 10_000

export default function SubscribeModal() {
  const [open, setOpen] = useState(false)
  const prev = useRef<HTMLElement | null>(null)
  const root = useRef<HTMLDivElement>(null)

  const show = useCallback((force: boolean) => {
    if (!force && (isSubscribed() || popupDismissed())) return
    setOpen((wasOpen) => {
      if (!wasOpen) prev.current = document.activeElement as HTMLElement | null
      return true
    })
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    markPopupDismissed()
    prev.current?.focus?.()
  }, [])

  // Show the modal 10 seconds after the page loads.
  useEffect(() => {
    const t = window.setTimeout(() => show(false), DELAY_MS)
    return () => window.clearTimeout(t)
  }, [show])

  // Allow the page's Guidelist calls to action to open the modal directly.
  useEffect(() => {
    const open = () => show(true)
    window.addEventListener('tgp:open-subscribe-modal', open)
    return () => window.removeEventListener('tgp:open-subscribe-modal', open)
  }, [show])

  // Preview helper: add #popup to the address to open it straight away.
  useEffect(() => {
    const check = () => { if (window.location.hash === '#popup') show(true) }
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [show])

  // While open: lock scroll, focus the email field, Esc closes, Tab stays inside.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const f = window.setTimeout(() => root.current?.querySelector<HTMLInputElement>('input[type=email]')?.focus(), 10)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); return }
      if (e.key !== 'Tab' || !root.current) return
      const els = Array.from(root.current.querySelectorAll<HTMLElement>('button:not([disabled]),input[type=email]:not([disabled])'))
      const first = els[0]
      const last = els[els.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.clearTimeout(f)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  return (
    <div
      id="pop"
      ref={root}
      className={`pop${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pop-t"
      aria-hidden={!open}
      onMouseDown={(e) => { if (e.target === e.currentTarget) close() }}
    >
      <div className="pop-card">
        <button type="button" className="pop-x" aria-label="Close" onClick={close}>×</button>
        <span className="pop-tag">The monthly Guidelist</span>
        <h2 id="pop-t">Make running your stores a little simpler.</h2>
        <p>Get a free monthly guide with practical ways to manage stock, understand sales and reduce manual work.</p>
        <SubscribeForm variant="modal" onClose={close} />
      </div>
    </div>
  )
}
