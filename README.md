# Marwan ZX — Online Coaching Website

Bilingual (English / Arabic, full RTL) website for **Coach Marwan Abozaid** and the Marwan ZX coaching app.

## Stack

- React 19 + TypeScript + Vite
- GSAP (ScrollTrigger, SplitText) + Lenis smooth scroll
- Self-hosted fonts: Big Shoulders Display, Sora, Alexandria (Arabic), JetBrains Mono
- No UI kit — every component is custom

## Pages

| Route | What it does |
| --- | --- |
| `/` | Intro preloader, kinetic hero, proof rail (pinned horizontal scroll), ZX system with live app screens, process, pricing, stage spotlight, coach, FAQ, CTA |
| `/programs` | Pricing (1/3/6-month terms, EGP/USD), comparison table, add-ons, promise, payment methods |
| `/results` | Every transformation in one frame system: before/after sliders, filters, lightbox |
| `/app` | Marwan ZX app features using the real store screens |
| `/coach` | Coach story, principles and physique gallery |
| `/apply` | Multi-step application funnel → package recommendation → WhatsApp message |

## Sales funnel

Hook (hero) → problem → proof → mechanism (ZX system) → process → offer stack (3 tiers, middle anchored as "most chosen", term discounts) → authority (coach + stage story) → objections (FAQ) → scarcity (monthly intake meter) → application quiz → WhatsApp close.

## Editing business details

Everything changeable lives in [`src/config.ts`](src/config.ts):

- `CONTACT.whatsapp` — **replace the placeholder number** before going live
- `CONTACT.instagram`, `CONTACT.email`, `CONTACT.playStore`
- `INTAKE` — monthly spots total / taken
- `PRICES`, `TERM_DISCOUNT`, `ADDONS`

Copy is in [`src/i18n/en.ts`](src/i18n/en.ts) and [`src/i18n/ar.ts`](src/i18n/ar.ts). Transformations are listed in [`src/data/transformations.ts`](src/data/transformations.ts) (pairs get a slider, singles get the "Result" frame).

**Testimonials:** add real client messages to [`src/data/testimonials.ts`](src/data/testimonials.ts) (format is documented at the top of the file). Chat screenshots go in `public/img/voices/`. The "In their words" section appears on Home (after the transformations) and on Results once the list has at least one entry; it stays hidden while empty.

## Run

```bash
npm install
npm run dev
npm run build   # outputs dist/
```

Deploys as a static SPA. `vercel.json` and `public/_redirects` (Netlify) include the SPA fallback.

## Accessibility & performance

- `prefers-reduced-motion` disables the intro, smooth scroll and heavy motion
- Keyboard-operable sliders, menu, lightbox (Esc / arrows), skip link, focus styles
- WebP images, lazy loading, code-split routes, Arabic font subset loads only when needed
