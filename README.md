# The Green Project: landing page

React + TypeScript + Vite + Tailwind CSS (v3) landing page with a working Guidelist signup.
Emails go to **Brevo** through a Vercel serverless function (`api/subscribe.js`) using **double opt-in**:
Brevo emails the visitor a confirmation link, and they join the list only after clicking it.

No custom domain or extra hosting is needed. Vercel serves the site and runs the function.

## 1. Set up Brevo (about 15 minutes)

1. **Create a list** (for example "Guidelist subscribers") and note its **List ID**.
2. **Create a double opt-in template** in Brevo. It must contain the confirmation link tag `{{ params.DOIurl }}`. Note its **Template ID**.
3. **Add a sender**: use your own email (`thegreenprojectinc@gmail.com`) as a single verified sender.
   See "Sending without a domain" below.
4. **Create an API key** in your Brevo account (SMTP & API section).

## 2. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New > Project**, import the repo. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
3. Before deploying, open **Settings > Environment Variables** and add:

| Name | Value |
|---|---|
| `BREVO_API_KEY` | your Brevo API key |
| `BREVO_LIST_ID` | the list ID (a number) |
| `BREVO_DOI_TEMPLATE_ID` | the double opt-in template ID (a number) |

4. Deploy. Your site is live at `https://<project-name>.vercel.app`.
5. Test: subscribe with a real address, find the confirmation email (check spam), click it, and confirm the contact appears in your Brevo list. You should land back on the site with a "You're confirmed" message.

`SITE_URL` is optional. By default the function detects the site address from the request.

## Sending without a domain

You are using Vercel's free `*.vercel.app` address, so you cannot add DNS records to authenticate a sending domain in Brevo.
That means emails go out from your single verified sender address. Free-mail addresses such as Gmail can have weaker
deliverability, and confirmation emails may land in spam. This is fine for testing. Before a real launch, consider a
domain you own so Brevo can authenticate it (DKIM/DMARC) and so your emails are trusted by inbox providers.

## Run it locally

```bash
npm install
npm run dev          # site only; the signup shows an error because /api is not running
```

To test the signup locally, install the Vercel CLI (`npm i -g vercel`), copy `.env.example` to `.env.local`,
fill in the values, then run `vercel dev`.

## Where to edit things

| What | File |
|---|---|
| Services, process steps, sample issue, contact details | `src/data.ts` |
| Page sections | `src/components/*.tsx` |
| Colours, animation, dark mode | `src/index.css` |
| Signup logic | `src/components/SubscribeForm.tsx`, `api/subscribe.js` |
| Pop-up timing (10 seconds) | `src/components/SubscribeModal.tsx` (`DELAY_MS`) |

Preview the pop-up instantly by adding `#popup` to the page address.

The production build pre-renders the landing page into `dist/index.html` and hydrates it in the browser. If the public domain changes, update the canonical and social URLs in `index.html`, plus `public/robots.txt` and `public/sitemap.xml`.

## Notes

- The Brevo free plan sends up to 300 emails per day and adds a Brevo logo to emails.
- Add a short consent line and a privacy page before collecting real subscribers.
