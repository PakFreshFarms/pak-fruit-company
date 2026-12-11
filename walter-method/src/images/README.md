# Images

Every photo on the site lives in this one folder. The current files are **tonal placeholders** (each has "PLACEHOLDER" printed on it).
To swap a photo, replace the file with a real photo **of the same file name** (JPG, at least the size listed). Astro automatically
creates AVIF/WebP versions at several sizes, with lazy loading, when the site is built.

| File | Min. size | Suggested shot (search Unsplash, or use your own) |
|---|---|---|
| hero-superyacht.jpg | 2400×1500 | Superyacht at anchor, evening light (homepage hero) |
| yacht-deck.jpg | 1800×1200 | Superyacht aft deck / sun deck |
| private-gym.jpg | 1800×1200 | Dark, moody private residence gym |
| estate-gym.jpg | 1800×1200 | Light, airy estate or home gym |
| training-session.jpg | 1600×2000 (portrait) | Close detail of a coaching session |
| alpine-hiking.jpg | 1800×1200 | Alpine hiking trail |
| coastal-cycling.jpg | 1800×1200 | Coastal road cycling |
| trail-running.jpg | 1800×1200 | Trail running, open high ground |
| spa-interior.jpg | 1800×1200 | Private spa interior, stone finishes |
| recovery-suite.jpg | 1800×1200 | Sauna / cold plunge recovery suite |
| coach-portrait.jpg | 1200×1500 (portrait) | **Professional portrait of Ben** |
| travel-residence.jpg | 1800×1200 | Terrace of a coastal residence |
| portfolio-01 … 06.jpg | 1400×1050 | Real wellness design projects (with client permission) |

Social share image: `public/og-default.jpg` (1200×630). Service and journal pages generate their own share image from their main photo.
Run `npm run images` only if you want to regenerate the placeholders (it overwrites these files).
