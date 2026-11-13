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
| `CONTACT_TO_EMAIL` | For direct email | Hasan's receiving address |
| `CONTACT_FROM_EMAIL` | For direct email | Sender address on a verified Resend domain |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL and allowed contact-form origin |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis REST endpoint for distributed rate limits |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST token; set together with the URL |
| `CONTACT_AUTOREPLY` | Optional | Set to `true` to send an honest confirmation email |

Without the three Resend values, the API returns `NOT_CONFIGURED` and the contact form offers a user-initiated mailto fallback. It does not claim that a message was sent.

To send production email, create a Resend account, verify the sending domain, publish its SPF and DKIM DNS records, create an API key, then set the three email variables. Resend's test sender is limited to testing. Optionally, create an Upstash Redis database and set both REST variables for rate limits that work across serverless instances. Without Upstash, limits are best-effort and per instance.

## Customize

- Replace the obvious placeholders in `src/data/site.ts`: live domain, email, LinkedIn/GitHub handles, optional profile image, availability, and the editable About text.
- Replace the five example concepts in `src/data/projects.ts`, set `isExample: false` for real work, and add real project, source, demo, or image URLs.
- Review the toolkit labels in `src/data/toolkit.ts` for accuracy.
- Edit contact budget choices and the success message in `src/data/site.ts`.
- Adjust the generated social card in `src/app/opengraph-image.tsx` and the mark in `src/app/icon.svg` if desired.
- Set `site.url` and `NEXT_PUBLIC_SITE_URL` to the canonical production URL before deployment.

## Deploy

Vercel is the recommended host. Import the repository, add the environment variables above in **Project Settings → Environment Variables**, and redeploy. After deployment, send a real test inquiry, check the spam folder, and confirm the email's Reply-To address works.

Security headers are configured in `next.config.mjs`; the CSP nonce is created by the Next.js 16 `src/proxy.ts` convention. The contact and health endpoints use `Cache-Control: no-store`.
