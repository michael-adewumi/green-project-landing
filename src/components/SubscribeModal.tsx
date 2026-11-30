import { useCallback, useEffect, useRef, useState } from 'react'
import SubscribeForm from './SubscribeForm'
import { isSubscribed, markPopupDismissed, popupDismissed } from '../lib/storage'

const DELAY_MS = 20_000 // the pop-up opens after one minute on the page

export default function SubscribeModal() {
  const [open, setOpen] = useState(false)
  const prev = useRef<HTMLElement | null>(null)
  const root = useRef<HTMLDivElement>(null)

  const show = useCallback((force: boolean) => {
    if (!force && (isSubscribed() || popupDismissed())) return
    prev.current = document.activeElement as HTMLElement | null
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    markPopupDismissed()
    prev.current?.focus?.()
  }, [])

  // Timer: wait a minute, but don't interrupt someone typing in the page form.
  useEffect(() => {
    let retry: number | undefined
    const t = window.setTimeout(() => {
      const a = document.activeElement
      if (a instanceof HTMLInputElement && a.type === 'email') retry = window.setTimeout(() => show(false), 10_000)
      else show(false)
    }, DELAY_MS)
    return () => { window.clearTimeout(t); window.clearTimeout(retry) }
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
    const f = window.setTimeout(() => root.current?.querySelector<HTMLInputElement>('input[type=email]')?.focus(), 50)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); return }
      if (e.key !== 'Tab' || !root.current) return
      const els = Array.from(root.current.querySelectorAll<HTMLElement>('button,input[type=email]'))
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
        <h2 id="pop-t">Get one practical tech guide every month</h2>
        <p>Join the Guidelist from The Green Project: short, plain-language steps to cut manual work, choose better tools and read your numbers with confidence.</p>
        <SubscribeForm variant="modal" onClose={close} />
      </div>
    </div>
  )
}
