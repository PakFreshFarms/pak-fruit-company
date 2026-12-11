# The Walter Method: website

Website for The Walter Method, a private wellness consultancy run by Ben Walter (London, available globally).

**Stack:** Astro 7 · Tailwind CSS 4 · TypeScript · MDX content collection · Netlify (hosting and forms)
Self-hosted fonts (Cormorant Garamond and DM Sans), optimised AVIF/WebP images, no base64, no third-party scripts by default.

---

## 1. Run it locally

Requires Node.js 22 or newer.

```bash
cd walter-method
npm install
npm run dev        # http://localhost:4321
```

```bash
npm run build      # type check + production build into dist/
npm run preview    # serve the production build locally
```

> The enquiry form only sends on Netlify. Locally it shows the error message, which is expected.

## 2. Deploy to Netlify

1. Push this repository to GitHub.
2. In Netlify: **Add new site → Import an existing project →** choose the repository.
3. Settings (also defined in `netlify.toml`):
   - **Base directory:** `walter-method` (the site lives in this sub-folder)
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy, then add the domain `thewaltermethod.co.uk` under **Domain management** and enable HTTPS.
5. **Forms:** Netlify detects the `enquiry` form automatically on the first deploy. Under **Forms → Form notifications**, add an email notification to `ben@thewaltermethod.co.uk`. Spam is filtered with a honeypot field.
6. Submit the sitemap (`https://thewaltermethod.co.uk/sitemap-index.xml`) in Google Search Console.

## 3. Where to edit things

| What | Where |
|---|---|
| Contact details, WhatsApp, Calendly, social links, analytics | `src/data/site.ts` (top of file) |
| Services (copy, inclusions, how it works, FAQs) | `src/data/site.ts` → `services` |
| Testimonials, case studies, credentials, portfolio, itineraries | `src/data/site.ts` |
| Journal articles | `src/content/journal/*.md` (copy an existing file; front matter is validated) |
| Photos | `src/images/` (see `src/images/README.md`) |
| Colours and fonts | `src/styles/global.css` (`@theme`) |
| Privacy policy / Terms | `src/pages/privacy-policy.astro`, `src/pages/terms.astro` |

### Project structure

```
src/
  components/   Button, SectionHeader, ServiceCard, TestimonialCarousel, ProcessSteps,
                CTABanner, Header, Footer, PageHero, Marquee, StatsStrip, CredentialsStrip,
                EnquiryForm, WhatsAppButton, Analytics, Icon, Logo
  content/      journal articles (Markdown/MDX)
  data/         site.ts (all business content), schema.ts (JSON-LD)
  images/       all photography, in one folder
  layouts/      BaseLayout (SEO, schema, header/footer), LegalLayout
  pages/        one file per page; services/[slug] and journal/[...slug] are templates
  scripts/      motion.ts (subtle reveal and parallax)
public/         fonts, favicon, robots.txt, og-default.jpg
```

## 4. Analytics

Off by default. In `src/data/site.ts` set **one** of:

- `analytics.plausibleDomain: 'thewaltermethod.co.uk'` (recommended: cookie-free, no consent banner needed), or
- `analytics.ga4Id: 'G-XXXXXXXXXX'` (GA4 uses cookies, so add a consent banner first).

Events sent: `enquiry_submitted` (successful form submission, with the selected service), `calendly_click`, `whatsapp_click`.

## 5. SEO included

- Unique title and meta description on every page, canonical URLs, Open Graph and Twitter cards
- JSON-LD: `ProfessionalService`, `WebSite`, `Person` (Ben Walter), `Service` per service, `Review` per testimonial, `FAQPage` on service pages, `BlogPosting` on articles, `BreadcrumbList`
- `sitemap-index.xml` (auto-generated), `robots.txt`, one H1 per page, semantic landmarks, descriptive alt text
- Target keywords used naturally across pages: superyacht personal trainer, private personal trainer London, residential personal trainer, private gym design, luxury wellness retreats, family office wellness

## 6. Placeholders Ben needs to replace before launch

- [ ] **WhatsApp number**: `site.whatsapp` in `src/data/site.ts` (digits only, international format, e.g. `447700900000`)
- [ ] **Calendly link**: `site.calendly` in `src/data/site.ts`
- [ ] **All photography** in `src/images/` (see `src/images/README.md`), especially **Ben's portrait** (`coach-portrait.jpg`)
- [ ] **Portfolio projects**: titles, locations and images in `portfolio` (`src/data/site.ts`), only with client permission
- [ ] **Case studies**: the three cards marked PLACEHOLDER in `caseStudies` (`src/data/site.ts`), anonymised and client-approved
- [ ] **Sample retreat itineraries**: check they match retreats Ben actually offers (`itineraries`)
- [ ] **Reply time** promised on the form success message ("within two working days"): `src/components/EnquiryForm.astro` and `src/pages/enquire/thank-you.astro`
- [ ] **Privacy policy**: legal entity name, registered address, ICO registration number, list of providers (marked in the page). Have it reviewed
- [ ] **Terms**: legal entity name and address. Have it reviewed
- [ ] **Analytics**: choose Plausible or GA4 (section 4)
- [ ] **Journal articles**: review the three sample articles and their dates
- [ ] **Netlify form notification** email (section 2, step 5)

## 7. Quality results (last run)

Production build: 0 errors, 0 warnings, 0 hints (`astro check` + `astro build`).

Lighthouse 13, **mobile** emulation, served with compression:

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Home | 100 | 100 | 100 | 100 |
| The Method | 100 | 100 | 100 | 100 |
| Services | 100 | 100 | 100 | 100 |
| Each of the 4 service pages | 100 | 100 | 100 | 100 |
| About | 100 | 100 | 100 | 100 |
| Client Stories | 100 | 100 | 100 | 100 |
| Journal + article | 100 | 100 | 100 | 100 |
| Enquire | 100 | 100 | 100 | 100 |
| Privacy / Terms | 100 | 100 | 100 | 100 |

Homepage on mobile: about 110 KB in total after scrolling the whole page (target: under 1.5 MB). LCP about 0.8 s, CLS 0.
Scores were measured with the placeholder images. Real photographs will be larger, but they are compressed and resized automatically. Re-run Lighthouse after swapping them in.

## 8. Design and accessibility notes

- Palette: ivory `#F4F2ED`, black `#111111`, stone grey, brushed brass `#A88B5A`. Brass text on light backgrounds uses a deeper tone (`#5E4B2A`) so it passes WCAG AA.
- Motion is subtle: content fades from 85% opacity (never invisible), there is a slow parallax on hero images and a marquee of service keywords. All of it is switched off for visitors who prefer reduced motion.
- Skip link, visible focus states, keyboard-accessible mobile menu (Esc closes), accessible carousel and form labels.
