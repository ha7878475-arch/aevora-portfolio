# AEVORA

AEVORA is Hasan's personal portfolio as an AI Developer & Automation Engineer. It uses Next.js App Router, React, TypeScript, Tailwind CSS, and Framer Motion. Personal details and portfolio content are centralized under `src/data/`.

## Run locally

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Validate and run in production

```bash
npm run lint
npx tsc --noEmit
npm run test
npm run build
npm start
```

`npm start` serves the production build at [http://localhost:3000](http://localhost:3000).

## Contact email setup

Copy `.env.example` to `.env.local` and set:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For direct email | Server-side Resend API key |
| `CONTACT_TO_EMAIL` | For direct email | Receiving address; for Resend testing, use the email associated with your Resend account |
| `CONTACT_FROM_EMAIL` | For direct email | Temporary testing sender `onboarding@resend.dev`; use a verified sender for production |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL and allowed contact-form origin |
| `CONTACT_AUTOREPLY` | Optional | Keep `false` during testing so only the configured receiving address gets an email |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis REST endpoint for distributed rate limits |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST token; set together with the URL |

For temporary Resend testing, set `CONTACT_FROM_EMAIL` to `onboarding@resend.dev` and `CONTACT_TO_EMAIL` to the email address associated with your Resend account. Resend restricts its test sender to that account address. Keep `CONTACT_AUTOREPLY=false`; the visitor's email is used only as `Reply-To`, not as the sender or recipient. Set `NEXT_PUBLIC_SITE_URL` to the production site's canonical origin; the current Vercel URL is accepted alongside that configured origin.

Without the three Resend values, the API returns `NOT_CONFIGURED` and the contact form offers a user-initiated mailto fallback. It does not claim that a message was sent.

To send production email, create a Resend account, verify the sending domain, publish its SPF and DKIM DNS records, create an API key, then set `CONTACT_FROM_EMAIL` to a sender on that domain. Resend's test sender is limited to testing. Optionally, create an Upstash Redis database and set both REST variables for rate limits that work across serverless instances. Without Upstash, limits are best-effort and per instance.

## Customize

- Review `src/data/site.ts`: the current live domain and contact email are set; update LinkedIn/GitHub handles, optional profile image, availability, and editable About text as needed.
- Replace the five example concepts in `src/data/projects.ts`, set `isExample: false` for real work, and add real project, source, demo, or image URLs.
- The AI Invoice Fraud Detector case study is at `/projects/ai-invoice-fraud-detector`; its live dashboard URL is defined in `src/data/projects.ts`, and supplied screenshots are stored in `public/invoice-fraud-detector/`. Replace or add dashboard captures there as the Invoices and in-dashboard Fraud Alerts screenshots become available.
- Review the toolkit labels in `src/data/toolkit.ts` for accuracy.
- Edit contact budget choices and the success message in `src/data/site.ts`.
- Adjust the generated social card in `src/app/opengraph-image.tsx` and the mark in `src/app/icon.svg` if desired.
- Set `site.url` and `NEXT_PUBLIC_SITE_URL` to the canonical production URL before deployment.

## Deploy

Vercel is the recommended host. Import the repository, add the environment variables above in **Project Settings → Environment Variables**, and redeploy. After deployment, send a real test inquiry, check the spam folder, and confirm the email's Reply-To address works.

Security headers are configured in `next.config.mjs`; the CSP nonce is created by the Next.js 16 `src/proxy.ts` convention. The contact and health endpoints use `Cache-Control: no-store`.
