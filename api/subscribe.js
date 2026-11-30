// Vercel serverless function: POST /api/subscribe
// Adds a subscriber to your Brevo list using Brevo's double opt-in flow:
// Brevo emails them a confirmation link and only adds them once they click it.
// Docs: https://developers.brevo.com/reference/create-doi-contact

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {}
  const email = String(body.email || '').trim().toLowerCase()

  // Spam trap: the hidden "company" field is empty for real visitors.
  if (body.company) return res.status(200).json({ ok: true })

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Invalid email address' })
  }

  const { BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID, SITE_URL } = process.env
  if (!BREVO_API_KEY || !BREVO_LIST_ID || !BREVO_DOI_TEMPLATE_ID) {
    console.error('Missing Brevo environment variables')
    return res.status(500).json({ error: 'Server is not configured' })
  }

  // Where people land after clicking the confirmation link (this same site).
  const host = req.headers['x-forwarded-host'] || req.headers.host
  const proto = String(host).startsWith('localhost') ? 'http' : 'https'
  const origin = (SITE_URL || `${proto}://${host}`).replace(/\/$/, '')

  try {
    const r = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
      method: 'POST',
      headers: { 'api-key': BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        email,
        includeListIds: [Number(BREVO_LIST_ID)],
        templateId: Number(BREVO_DOI_TEMPLATE_ID),
        redirectionUrl: `${origin}/?confirmed=1`,
      }),
    })

    if (r.ok) return res.status(200).json({ ok: true })

    const detail = await r.text()
    console.error('Brevo error', r.status, detail)
    // Brevo reports an existing contact as a duplicate; tell the visitor kindly.
    if (r.status === 400 && /duplicate_parameter/i.test(detail)) {
      return res.status(409).json({ error: 'Already subscribed' })
    }
    return res.status(502).json({ error: 'Could not subscribe right now' })
  } catch (err) {
    console.error('Brevo request failed', err)
    return res.status(502).json({ error: 'Could not subscribe right now' })
  }
}

function safeParse(s) {
  try { return JSON.parse(s) } catch { return {} }
}
