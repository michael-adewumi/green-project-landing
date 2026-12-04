import { useState, type FormEvent } from 'react'
import { EMAIL_RE, subscribe } from '../lib/subscribe'

interface Props {
  variant: 'band' | 'modal'
  onClose?: () => void
}

type Status = 'idle' | 'sending' | 'sent' | 'already'

/** One email form used in the Guidelist band and in the pop-up. */
export default function SubscribeForm({ variant, onClose }: Props) {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('') // hidden spam trap: real people never fill it
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const modal = variant === 'modal'

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const v = email.trim()
    if (!EMAIL_RE.test(v) || v.length > 254) {
      setError('Enter a valid email address, like name@company.com.')
      return
    }
    setError('')
    setStatus('sending')
    const result = await subscribe(v, company)
    if (result === 'ok') setStatus('sent')
    else if (result === 'already') setStatus('already')
    else {
      setStatus('idle')
      setError('Something went wrong. Please try again in a moment.')
    }
  }

  if (status === 'sent' || status === 'already') {
    const title = status === 'sent' ? 'Check your inbox.' : 'You’re already on the list.'
    const body =
      status === 'sent'
        ? `We sent a confirmation link to ${email.trim()}. Click it to join the Guidelist. If you don’t see it, check your spam folder.`
        : 'Your next Guidelist will arrive in your inbox.'
    return (
      <div id={modal ? 'pop-box' : undefined} role="status">
        <div className={modal ? 'pop-ok' : 'rounded-xl border-l-4 border-[#f4b63f] bg-white/10 px-5 py-4 max-w-lg text-white'}>
          <b className="block text-xl font-medium">{title}</b>
          {body}
        </div>
        {modal && onClose && (
          <button type="button" className="pop-btn" style={{ marginTop: 16 }} onClick={onClose}>
            Close
          </button>
        )}
      </div>
    )
  }

  const sending = status === 'sending'
  return (
    <div id={modal ? 'pop-box' : undefined}>
      <form
        id={modal ? 'pop-f' : undefined}
        className={modal ? undefined : 'relative flex flex-col sm:flex-row gap-3 max-w-lg'}
        onSubmit={onSubmit}
        noValidate
      >
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (error) setError('') }}
          placeholder="Your work email"
          aria-label="Email address"
          aria-invalid={error ? true : undefined}
          autoComplete="email"
          required
          className={modal ? 'pop-in' : `w-full sm:flex-1 min-w-0 sm:min-w-[200px] rounded-full bg-white px-5 sm:px-6 py-3.5 text-base border-2 ${error ? 'border-[#ff8a7a]' : 'border-transparent'}`}
          style={modal ? undefined : { color: '#14201b' }}
        />
        <input
          type="text"
          name="company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }}
        />
        <button
          type="submit"
          disabled={sending}
          className={modal ? 'pop-btn' : 'w-full sm:w-auto min-h-12 bg-[#f4b63f] text-black text-base font-medium px-8 py-3.5 rounded-full hover:bg-[#ffc95a] transition-colors duration-200 disabled:opacity-60'}
          style={modal ? undefined : { color: '#1b1503' }}
        >
          {sending ? 'Sending…' : modal ? 'Subscribe to the Guidelist' : 'Subscribe'}
        </button>
      </form>
      <p
        className={modal ? 'pop-note' : 'text-white/60 text-sm mt-3 min-h-[1.4em]'}
        style={error ? { color: modal ? '#d9543f' : '#ffc2b8' } : undefined}
        aria-live="polite"
      >
        {error || 'One email a month. Unsubscribe any time.'}
      </p>
    </div>
  )
}
