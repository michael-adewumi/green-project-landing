import { markSubscribed } from './storage'

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export type SubscribeResult = 'ok' | 'already' | 'error'

/** Sends the email to our /api/subscribe function (which talks to Brevo). */
export async function subscribe(email: string, company = ''): Promise<SubscribeResult> {
  try {
    const r = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, company }),
    })
    if (r.ok) { markSubscribed(); return 'ok' }
    if (r.status === 409) { markSubscribed(); return 'already' }
    return 'error'
  } catch {
    return 'error'
  }
}
