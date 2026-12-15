# Perception & Behavior Lab™ (concept site)

One-page concept site. Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion.
The page is pre-rendered to static HTML at build time and hydrated in the browser.

```bash
npm install
npm run dev      # local dev at http://localhost:5173
npm run build    # outputs dist/
npm run preview  # serve the production build
```

## Before launch: placeholders to replace

All in `src/lib/site.ts` unless noted:

- `bookingUrl`: currently scrolls to the final CTA. Swap for a Calendly / Cal.com link.
- `email`: `hello@yourdomain.com` (also shown as "Placeholder email" in the footer).
- Founder bio: `src/components/Founder.tsx` (dashed "Placeholder bio" block).
- Founder photo: `public/founder.webp` + `public/founder.jpg`.

## Social preview

`public/og-image.png` (1200x630). The absolute URL in the meta tags is filled in at
build time from Vercel's production domain. With a custom domain, set the env var
`SITE_URL=https://yourdomain.com` in Vercel and redeploy.
