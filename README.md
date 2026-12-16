# OPERATION KS — Kamal Sharma | Interactive Developer Portfolio

> *"Every great operation begins with a plan. Every great solution begins with an idea."*

A cinematic, interactive developer portfolio for **Kamal Sharma**, inspired by the visual language of *Money Heist (La Casa de Papel)*. Built with React, Vite, GSAP, Framer Motion, Lenis, HTML Canvas, and a Vercel Serverless Resend email endpoint.

---

## Key Features

- **Full-Bleed Dalí Mask & Jumpsuit Reveal (`Hero`)**
  - 100svh full-bleed landscape portrait paired with an HTML5 Canvas organic brush-reveal engine (`src/animations/maskReveal.js`) that transforms the portrait into a Money Heist counterpart on hover (desktop) or touch drag (mobile), layered over dual opposing `KAMAL SHARMA` marquees.
- **About (`01 // THE STORY`)**
  - Editorial introduction, B.Tech & Diploma education summary, and high-contrast crimson-charcoal duotone portrait framing.
- **The Professor's Operation Headquarters (`02 // OPERATION HEADQUARTERS`)**
  - Interactive neoclassical Royal Mint architectural SVG blueprint (`src/sections/Projects/HeadquartersBlueprint.jsx`) where each illuminated window maps to a real project (`OP-01`–`OP-08`), complete with animated red trace lines, `OPERATION CONTROL` quick-jump panel, operational schematic diagrams, and classified case-study modals with verified GitHub links.
- **The Technical Times (`03 // SKILLS`)**
  - Compact 4-page vintage newspaper slideshow (`Page 01–04`) with auto-advance, pause-on-hover, keyboard arrow navigation, touch swipe support, and brief `CLASSIFIED` stamp transitions.
- **The Mission Dossier (`04 // PERSONNEL ARCHIVE`)**
  - Compact 2-column classified personnel record grid covering Softspera Technology, Sunbeam Infotech (CDAC), Phoenix Computers, and Techspot Infotech, with expandable dossier modals.
- **Production Contact System (`05 // THE FINAL ESCAPE`)**
  - Full contact form backed by a Vercel Serverless Function (`/api/contact`) using **Resend** for owner notifications (`Reply-To` visitor email) and automatic visitor confirmation emails, complete with server-side validation, HTML escaping, honeypot spam protection, and IP rate limiting.
  - Direct social links (GitHub, LinkedIn, Email) and downloadable role-specific resume PDFs (`SDE`, `AI/ML`, `Data Analytics`, `Cloud & DevOps`).

---

## Tech Stack

- **Frontend:** React 19, Vite 6, CSS Modules / Modular CSS
- **Motion & Scroll:** GSAP + ScrollTrigger, Framer Motion, Lenis
- **Graphics & Icons:** HTML5 Canvas, Custom SVG Blueprints, Lucide React
- **Backend / Email:** Vercel Serverless Functions (`/api/contact`), Resend API

---

## Project Structure

```text
├── api/
│   └── contact.js              # Vercel serverless endpoint (Resend + validation + rate limit)
├── public/
│   ├── images/                 # Preloaded hero portrait layers
│   ├── resumes/                # Role-specific PDF resumes
│   └── favicon.svg
├── src/
│   ├── animations/             # Hero, Canvas MaskReveal & ScrollTrigger controllers
│   ├── components/             # Navbar, CustomCursor, MaskReveal, SocialLinks
│   ├── data/                   # Centralized personal, projects, skills & experience data
│   ├── sections/               # Hero, About, Projects, Skills, Experience, Contact
│   ├── styles/                 # Design tokens, global styles & keyframes
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── vercel.json
└── vite.config.js              # Includes local dev middleware for /api/contact
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure local environment variables (optional for /api/contact testing)
cp .env.example .env

# 3. Start the Vite development server (includes local /api/contact middleware)
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Build output is generated in `dist/`.

---

## Environment Variables

Configure these in `.env` locally (never commit `.env`) and in **Vercel → Project Settings → Environment Variables**:

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Resend API key for transactional emails |
| `CONTACT_EMAIL` | Yes | Destination inbox (`kamalsharma.100904@gmail.com`) |
| `FROM_EMAIL` | Yes | Sender address on your verified Resend domain (or `onboarding@resend.dev` for sandbox testing) |
| `ALLOWED_ORIGIN` | No | Optional CORS origin restriction in production |

---

## Deploying on Vercel

1. Push the repository to GitHub (`git push origin main`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. `vercel.json` automatically sets the framework to `vite`, build command to `npm run build`, output directory to `dist`, and preserves `/api/*` routes.
4. Add `RESEND_API_KEY`, `CONTACT_EMAIL`, and `FROM_EMAIL` in **Project Settings → Environment Variables**.
5. Click **Deploy**.
