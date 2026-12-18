# GMC: website

**Live demo: https://airshock72.github.io/gmc/**

Public website for the GMC dental clinic, Tbilisi. Georgian at `/`, English at `/en`.

React 19, TypeScript, Vite 8, Tailwind CSS 4, GSAP, React Router 7 and lucide-react.

## Commands

| Command | What it does |
| --- | --- |
| `npm install --legacy-peer-deps` | Installs dependencies |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run check-all` | ESLint and type check |
| `npm run build:production` | Production build in `dist/` with the IIS `web.config` |
| `npm run deploy` | Builds for https://airshock72.github.io/gmc/ and publishes to the `gh-pages` branch |

## Structure

```
src/
├── App.tsx            # Renders the module routes for both languages
├── core/              # Shared components, i18n dictionaries, motion tokens, types, helpers
├── data/              # clinic.ts (business facts), services.ts, images.ts
├── hooks/             # useGsap, useScrollReveal, useLocale, useSeo, useScrollToHash
├── layouts/           # PublicLayout
├── modules/           # home, services, header, footer, notFound
│   └── <module>/      #   routes.ts, views/, hooks/
├── router/            # Collects every modules/**/routes.ts automatically
└── assets/styles/     # theme.css (design tokens), component CSS
```

- **New page:** add it to the module's `routes.ts` with a path relative to the language root. It gets a Georgian and an English URL.
- **Text:** `core/i18n/ka.ts` and `en.ts`. TypeScript fails if a translation is missing.
- **Animation:** put `data-reveal`, `data-reveal-image`, `data-reveal-group`, `data-parallax` or `data-tilt` on an element inside a page that uses `useScrollReveal` (the options are listed there). Section titles use `AnimatedTitle`. Nothing animates when the visitor prefers reduced motion.
- **SEO:** `core/seo` holds titles, descriptions and structured data. At build time `build/seo.ts` writes an HTML file per page and language, plus `robots.txt` and `sitemap.xml`.
- **Page transition:** `usePageTransition` closes a curtain, switches the route and opens it again. Animations that start with the page wait for it through `getEnterDelay()`.
- **Theme:** every color and gradient is a token in `theme.css`, with dark values under `data-theme='dark'`. The first visit follows the system setting, then the visitor's choice is remembered.
- **Form controls:** `AppSelect` and `AppDatePicker` replace the browser's own select and date input.

## Before launch

| Item | Where |
| --- | --- |
| Demo mode | `isDemo` in `clinic.ts`. Set to `false` to remove the footer notice and let the form open WhatsApp |
| Public site address | `VITE_SITE_URL` in `.env`. Without it the build has no sitemap, canonical or hreflang links |
| Google rating | Checked on 2026-12-18 (4.9 from 100 reviews). Recheck `rating` in `clinic.ts` before launch and from time to time |
| Patient reviews | `reviews` in `clinic.ts`. Two end in an ellipsis because the source was cut off: paste the full text. Ask the reviewers for permission |
| Clinic photos | Replace the files in `public/images`, update `src/data/images.ts`, then set `usesStockPhotos` to `false` |
| WhatsApp | `whatsAppNumber` in `clinic.ts`. Send a test request from the form and check that the clinic receives it |
| Name | The site says GMC. The Google Maps listing still says "Dental clinic GMS" (`listingName` in `clinic.ts`), and so does one quoted review |
| Logo | Traced from a photo of the sign. Replace the paths in `ToothMark.tsx` and `public/favicon.svg` with the original artwork |
| Services currently offered | `src/data/services.ts` |
