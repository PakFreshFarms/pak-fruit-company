import { ArrowRight, Mail, MapPin, Phone, Star } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BOOKING_URL, reviews, site } from '../data/site'
import { Img } from './Img'
import { Lightbox, type LightboxImage } from './Lightbox'
import { Reveal, SectionHeading } from './Reveal'
import { TripadvisorIcon } from './SocialIcons'

/* ------------------------------------------------------------ Masonry gallery */

export function Gallery({ images }: { images: LightboxImage[] }) {
  const [index, setIndex] = useState<number | null>(null)
  return (
    <>
      <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {images.map((img, i) => (
          <Reveal key={img.name} delay={(i % 3) * 0.08} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-forest-100"
              aria-label={`Open photo: ${img.alt}`}
            >
              <Img
                name={img.name}
                alt={img.alt}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="w-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 bg-forest-950/0 transition-colors duration-500 group-hover:bg-forest-950/20" aria-hidden="true" />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={images} index={index} onChange={setIndex} />
    </>
  )
}

/* ------------------------------------------------------------ Reviews */

export function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5 text-amber-500" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`size-4 ${i < n ? 'fill-current' : 'opacity-30'}`} aria-hidden="true" />
      ))}
    </div>
  )
}

export function Reviews() {
  return (
    <section className="bg-cream-100 py-24 lg:py-32" aria-labelledby="reviews-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Guest stories" title={<span id="reviews-title">Kind words from the road</span>} />
          <Reveal>
            <a href={site.social.tripadvisor} target="_blank" rel="noopener" className="btn-outline">
              <TripadvisorIcon /> Read more on TripAdvisor
            </a>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl bg-cream-50 p-8 shadow-[0_1px_0_rgba(20,41,31,0.06)] ring-1 ring-forest-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,41,31,0.35)]">
                <Stars n={r.rating} />
                <h3 className="mt-5 text-xl leading-snug text-forest-900">“{r.title}”</h3>
                <blockquote className="mt-4 flex-1 leading-relaxed text-ink/75">{r.body}</blockquote>
                <figcaption className="mt-7 flex items-center gap-3 border-t border-forest-900/10 pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-forest-900 font-serif text-cream-50" aria-hidden="true">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold text-forest-900">{r.name}</span>
                    <span className="block text-sm text-ink/55">{r.from}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Map + contact */

export function MapContact({ title = 'Easy to find, hard to leave' }: { title?: string }) {
  return (
    <section className="py-24 lg:py-32" aria-labelledby="find-us">
      <div className="container-x grid items-stretch gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow="Find us"
            title={<span id="find-us">{title}</span>}
            intro="Right on the Parks Highway in Healy, at the base of Mount Healy. Look for our sign at Mile 245.1, about 7 miles north of the park entrance."
          />
          <Reveal delay={0.1} className="mt-10 space-y-5">
            <a href={site.mapsLink} target="_blank" rel="noopener" className="group flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest-900 text-amber-300"><MapPin className="size-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-semibold text-forest-900 group-hover:underline">{site.address}</span>
                <span className="text-ink/65">{site.city}</span>
              </span>
            </a>
            <a href={site.phoneHref} className="group flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest-900 text-amber-300"><Phone className="size-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-semibold text-forest-900 group-hover:underline">{site.phone}</span>
                <span className="text-ink/65">{site.phoneNote}</span>
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="group flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest-900 text-amber-300"><Mail className="size-5" aria-hidden="true" /></span>
              <span>
                <span className="block font-semibold text-forest-900 group-hover:underline">{site.email}</span>
                <span className="text-ink/65">Email us anytime</span>
              </span>
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="min-h-[360px] overflow-hidden rounded-3xl bg-forest-100 ring-1 ring-forest-900/10 lg:col-span-3">
          <iframe
            title="Map showing Denali RV Park & Motel on the Parks Highway in Healy, Alaska"
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full min-h-[360px] border-0 grayscale-[35%] contrast-[1.05]"
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Final CTA */

export function FinalCta({ image = 'wild-valley' }: { image?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 py-28 text-center lg:py-40">
      <Img name={image} alt="" sizes="100vw" className="absolute inset-0 -z-10 size-full object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/70 via-forest-950/40 to-forest-950/80" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow text-amber-300">Summer fills up fast</p>
          <h2 className="mt-5 text-[2.5rem] leading-[1.05] font-medium text-cream-50 sm:text-6xl">Your Denali basecamp is waiting.</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream-100/80">
            Pick your dates, choose a site or a room, and leave the rest to us. We'll have the coffee on and the trail tips ready.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber px-8 py-4">
              Check availability <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={site.phoneHref} className="btn-ghost-light px-8 py-4">
              <Phone className="size-4" aria-hidden="true" /> {site.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Small helpers */

export function TextLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 font-semibold text-forest-900">
      <span className="link-underline">{children}</span>
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}
