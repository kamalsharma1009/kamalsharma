# Kamal Sharma — Developer Portfolio (`OPERATION KS`)

Interactive developer portfolio built with React, Vite, GSAP, Framer Motion, Lenis, and a Vercel Serverless Resend email endpoint (`/api/contact`).

## Local Development

```bash
npm install
npm run dev
```

> Note: To test `/api/contact` locally with serverless functions, run `npx vercel dev` with `.env` populated.

## Production Build

```bash
npm run build
npm run preview
```

Output directory: `dist/`

## Email System Setup (Resend + Vercel)

1. Create a [Resend](https://resend.com) account and verify your sending domain under **Domains**.
2. Create a Resend API key with sending access.
3. Copy `.env.example` to `.env` for local serverless testing (do **not** commit `.env`):
   - `RESEND_API_KEY` — Your Resend API key
   - `CONTACT_EMAIL` — `kamalsharma.100904@gmail.com`
   - `FROM_EMAIL` — Sender address on your verified domain (e.g. `Kamal Sharma <noreply@yourdomain.com>`)
   - `ALLOWED_ORIGIN` *(optional)* — Production origin URL (e.g. `https://yourdomain.com`)

## Deploying on Vercel

1. Push the repository to GitHub (never commit `.env` or API keys).
2. Import the repository in [Vercel](https://vercel.com/new).
3. `vercel.json` configures `vite` (`npm run build` → `dist/`) and preserves `/api/*` routes.
4. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, and `FROM_EMAIL` in **Project Settings → Environment Variables**.
5. Deploy and test `/api/contact` in production.
