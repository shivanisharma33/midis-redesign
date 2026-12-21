# Starvora Solutions — Website

Multi-page site for Starvora Solutions, a web design and development company, built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Framer Motion and Lucide. Colours and typography follow the Starvora brand guidelines (Starvora Orange `#FF6A00`, Deep Orange `#E44D00`, Charcoal `#1F2124`; Montserrat + Inter).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Pages

`/` · `/service` · `/work` · `/work/[slug]` · `/about` · `/pricing` (Packages) · `/blog` · `/blog/[slug]` · `/career` · `/contact` · `/style-guide` · `/licenses` · `/changelog` · `/coming-soon` · `/instructions` · `/401` (password) · `/privacy-policy` · custom 404

## Where things live

| What | Where |
| --- | --- |
| All copy and data (services, projects, posts, packages, FAQ, contact details) | `lib/content.ts` |
| Design tokens (colours, fonts, container, gutters) | `app/globals.css` |
| Header / footer | `components/layout/` |
| Page sections | `components/sections/` |
| Buttons, forms, logo | `components/ui/` |
| Scroll animation engine (`data-reveal`, `data-split`, `data-text-fill`, `data-parallax`) | `components/providers/ScrollAnimations.tsx` |
| Form handling (server actions) | `app/actions.ts` |
| Images | `public/assets/` |

## Forms

The contact, newsletter, career application and password forms run as server actions. Input is checked on the server, and each form has a honeypot field to catch spam bots. Submissions are logged to the server console. To send them somewhere real, set `FORM_WEBHOOK_URL`, for example to a Zapier, Make, Resend or CRM webhook. The `/401` password defaults to `nexora`. Change it with `SITE_PASSWORD`.

## Content & images

- `public/assets/brand/`: the Starvora Solutions logo — `starvora-logo.png` / `starvora-logo-white.png` (stacked), `starvora-horizontal.png` / `starvora-horizontal-white.png` (header and footer lockups; white versions for dark backgrounds) and `starvora-mark.png` (star icon). `app/icon.png` and `app/apple-icon.png` are the favicons; `public/assets/og-starvora.jpg` is the social share image.
- `public/assets/abstract/`: abstract orange-gradient section artwork rendered from code by `node scripts/generate-abstract.mjs` (WebP).

## QA scripts

- `node scripts/qa.mjs [baseUrl]` loads every route at 10 viewport widths (1920 down to 320). It reports horizontal overflow, console errors, failed requests, broken images and broken internal links.
- `node scripts/shot.mjs <url> <outDir> [width]` takes sliced full-page screenshots.
