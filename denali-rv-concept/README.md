# Denali RV Park & Motel: redesign concept

Private design concept. Every page has `<meta name="robots" content="noindex, nofollow">`, and `vercel.json` also sends an `X-Robots-Tag: noindex, nofollow` header.

Stack: React 19, Vite, TypeScript, Tailwind CSS v4, Framer Motion, React Router, lucide icons, self-hosted Fraunces and Inter fonts.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build && npm run preview   # production build on http://localhost:4173
```

## Deploy on Vercel

1. Import the GitHub repo in Vercel (Add New → Project).
2. Set **Root Directory** to `denali-rv-concept`.
3. Framework preset: **Vite** (build `npm run build`, output `dist`). These are detected automatically.
4. Deploy. `vercel.json` handles SPA routing, the noindex header and long-term image caching.

## Content to confirm with the owner (search for `TODO` in `src/`)

- RV rates: all four site types show `$XX` (`src/data/site.ts`, `src/pages/RvPark.tsx`)
- Motel room prices: the current site is inconsistent (`src/data/site.ts`)
- Star ratings on the three reviews
- About page family story is a placeholder (`src/pages/About.tsx`)
- FAQ: check-in time, cancellation policy, exact season dates, pets in motel rooms, 50 amp availability (`src/pages/Faq.tsx`)
- Booking bar: pass dates and guests to Webrez once its query parameters are known (`src/components/BookingBar.tsx`)

## Images

The real photos, logo and park map come from denalirvpark.com and live in `public/images` as WebP at 800px and 1600px wide. The park map was rendered from the official PDF.

Fill-in photos from Unsplash (Unsplash License), used where no real photo existed:
`wild-aurora` (photo-1531366936337), `wild-rafting` (photo-1530866495561), `wild-hikers` (photo-1551632811), `wild-bear` (photo-1525869916826), `wild-fox` (photo-1474511320723), `wild-valley` (photo-1464822759023).
