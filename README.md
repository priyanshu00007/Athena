# Victorize

Premium brand growth studio — a high-fidelity landing page for a creative agency specializing in organic social media scaling, retention editing, and visual strategy.

Built with React 19, TypeScript, and Vite.

## Tech Stack

- **React 19** + **TypeScript** (`~6.0`)
- **Vite 8** — build tool and dev server
- **Tailwind CSS v4** — utility-first styling (`@tailwindcss/vite`)
- **Framer Motion 12** — page transitions (`<AnimatePresence>`), nav pill layout animation
- **GSAP 3** + **ScrollTrigger** — scroll-triggered section reveals (`.reveal` targets)
- **Lenis 1.x** — smooth scrolling with custom easing
- **Lucide React** — icon library

## Features

- Lenis-powered smooth scrolling
- Animated page transitions with Framer Motion (`mode="wait"`)
- GSAP ScrollTrigger fade-up reveals on scroll
- AI tools brand marquee (CSS `@keyframes marquee`, auto-play, pause on hover)
- Interactive showreel with simulated live view counter
- Before/after slider for portfolio comparison
- Revenue calculator (sliders for followers, video frequency, conversion rate, AOV)
- AI viral thumbnail scorer (mock analysis)
- Portfolio filter by category (Reels, Ads, Branding)
- Pricing toggle (monthly / annual)
- FAQ accordion
- AI chatbot widget (mock assistant)
- Neon/pink/purple gradient visual theme with particle effects
- Calendly meeting booking integration

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start Vite dev server           |
| `npm run build`   | TypeScript check + Vite build   |
| `npm run preview` | Preview the production build    |
| `npm run lint`    | Run ESLint                      |

## Project Structure

```
src/
├── App.tsx          — monolithic single-page app (~2200 lines)
├── index.css        — Tailwind import + marquee keyframe animation
└── main.tsx         — React DOM entry point
```

All sections (hero, services, showreel, portfolio, calculator, pricing, contact, footer, etc.) are defined inline in `App.tsx` as tab-based pages with shared navigation.

## Configuration

- **Calendly link** — all CTA buttons point to `https://calendly.com/victorize/consultation`. Update this URL across `App.tsx` to change the booking destination.
- **GSAP reveals** — add the `reveal` class to any element inside a `<section>` to trigger a fade-up animation on scroll.
- **Marquee speed** — adjust the `animation: marquee 40s` duration in `src/index.css`.
