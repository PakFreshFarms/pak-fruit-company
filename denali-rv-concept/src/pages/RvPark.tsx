import { useState } from 'react'
import { ArrowRight, Check, Clock, Dog, Download, Flame, Gauge, Maximize2, Ruler, ShieldCheck, Trash2, Volume2, Zap } from 'lucide-react'
import { BOOKING_URL, rvSites, site } from '../data/site'
import { PageHero } from '../components/PageHero'
import { Img } from '../components/Img'
import { Reveal, SectionHeading } from '../components/Reveal'
import { AmenityGrid } from '../components/Amenities'
import { FinalCta, MapContact } from '../components/Blocks'
import { Lightbox } from '../components/Lightbox'

const breakdown = [
  { n: 67, label: 'Water, electric & sewer sites' },
  { n: 8, label: 'Pull-through water, electric & sewer' },
  { n: 5, label: 'Electric & water sites' },
  { n: 2, label: 'Pull-through electric & water' },
]

const legend = [
  { color: 'bg-[#a9c8e8]', label: 'Back-in full hookup' },
  { color: 'bg-[#f7df8f]', label: 'Pull-through full hookup' },
  { color: 'bg-[#e6f2ea]', label: 'Back-in water & electric' },
  { color: 'bg-[#f08a63]', label: 'Motel' },
]

// From the park's guest brochure
const guidelines = [
  { Icon: Clock, title: 'Check-out', text: 'RV sites by 11:00 AM, motel rooms by 10:00 AM.' },
  { Icon: Volume2, title: 'Quiet hours', text: '10:00 PM to 7:00 AM, so everyone wakes up rested.' },
  { Icon: Dog, title: 'Pets welcome', text: 'Keep them leashed, never leave them alone, and pick up after them. Use the fenced dog park to let them run.' },
  { Icon: Gauge, title: '5 mph speed limit', text: 'Kids and dogs are about. Please take it slow and keep bikes parked in the campground.' },
  { Icon: Trash2, title: 'Trash & recycling', text: 'Bag and tie trash securely, because wildlife can smell it from far away. Blue bins take paper, plastic and aluminum.' },
  { Icon: ShieldCheck, title: 'Safety first', text: 'No firearms or fireworks on the property. Children under 8 should be with an adult.' },
]

export default function RvPark() {
  const [mapOpen, setMapOpen] = useState<number | null>(null)

  return (
    <>
      <PageHero
        image="rv-row"
        alt="Row of RVs parked at full hookup sites under a blue Alaska sky"
        eyebrow="RV Park · 82 sites"
        title="Park it at the foot of Mount Healy"
        intro="Full hookup and pull-through sites, 7 miles from the Denali entrance, away from the busy strip and close to everything that matters."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber px-7 py-4">Book an RV Site</a>
          <a href="#sites" className="btn-ghost-light px-7 py-4">Compare sites</a>
        </div>
      </PageHero>

      {/* Intro */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="Locally owned and family operated"
            title="A calmer kind of RV park"
          />
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-ink/75">
            <p>
              We've been welcoming RVers since {site.established}. Being away from the hustle and bustle of the entrance shopping district, our park offers a more tranquil stay than most in the area, with spruce trees, mountain views and trails just steps from your door.
            </p>
            <p>
              Our friendly local staff are here to share the best things to see and do, from the first bus into the park to the quiet viewpoint only locals know about.
            </p>
          </Reveal>
        </div>
        <div className="container-x mt-16">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-forest-900/10 lg:grid-cols-4">
            {breakdown.map((b, i) => (
              <li key={b.label} className="bg-cream-100 p-6 sm:p-8">
                <Reveal delay={i * 0.06}>
                  <p className="font-serif text-5xl text-forest-900 sm:text-6xl">{b.n}</p>
                  <p className="mt-2 text-sm text-ink/65 sm:text-base">{b.label}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Site types */}
      <section id="sites" className="scroll-mt-28 bg-cream-100 py-24 lg:py-32" aria-labelledby="sites-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Site types"
            title={<span id="sites-title">Find the right spot for your rig</span>}
            intro="Every site has 30 amp service. Pull-through sites fit rigs up to 60 ft."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {rvSites.map((s, i) => (
              <Reveal key={s.name} delay={(i % 4) * 0.08} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-cream-50 ring-1 ring-forest-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(20,41,31,0.4)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-forest-100">
                    <Img name={s.image} alt={s.alt} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="size-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.06]" />
                    <span className={`absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur ${s.pullThrough ? 'bg-amber-400 text-forest-950' : 'bg-cream-50/90 text-forest-900'}`}>
                      {s.pullThrough ? 'Pull-through' : 'Back-in'}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl leading-snug text-forest-900">{s.name}</h3>
                    <dl className="mt-5 space-y-3 text-sm">
                      <div className="flex items-center justify-between gap-3 border-b border-forest-900/10 pb-3">
                        <dt className="flex items-center gap-2 text-ink/60"><Ruler className="size-4" aria-hidden="true" />Length</dt>
                        <dd className="font-semibold text-forest-900">{s.length}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-b border-forest-900/10 pb-3">
                        <dt className="flex items-center gap-2 text-ink/60"><Zap className="size-4" aria-hidden="true" />Service</dt>
                        <dd className="font-semibold text-forest-900">30 amp</dd>
                      </div>
                      <div className="flex items-start justify-between gap-3">
                        <dt className="flex items-center gap-2 text-ink/60"><Check className="size-4" aria-hidden="true" />Hookups</dt>
                        <dd className="text-right font-semibold text-forest-900">{['Electric', ...s.hookups.slice(1)].join(' · ')}</dd>
                      </div>
                    </dl>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-7">
                      <p>
                        <span className="block text-[0.65rem] font-semibold tracking-[0.18em] text-ink/50 uppercase">Rates from</span>
                        {/* TODO: real rate */}
                        <span className="font-serif text-3xl text-forest-900">{s.rate}</span>
                        <span className="text-sm text-ink/55">/night</span>
                      </p>
                      <a href={s.bookingUrl} target="_blank" rel="noopener" className="btn-forest px-4 py-2.5 text-sm" aria-label={`Book ${s.name}`}>
                        Book <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Compact comparison table */}
          <Reveal className="mt-12 hidden overflow-x-auto rounded-3xl bg-cream-50 md:block ring-1 ring-forest-900/5">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">RV site comparison</caption>
              <thead>
                <tr className="border-b border-forest-900/10 text-xs tracking-[0.14em] text-ink/55 uppercase">
                  <th scope="col" className="px-6 py-4 font-semibold">Site type</th>
                  <th scope="col" className="px-4 py-4 font-semibold">Sites</th>
                  <th scope="col" className="px-4 py-4 font-semibold">Max length</th>
                  <th scope="col" className="px-4 py-4 font-semibold">Water</th>
                  <th scope="col" className="px-4 py-4 font-semibold">Sewer</th>
                  <th scope="col" className="px-6 py-4 font-semibold">From</th>
                </tr>
              </thead>
              <tbody>
                {rvSites.map((s) => (
                  <tr key={s.name} className="border-b border-forest-900/5 last:border-0">
                    <th scope="row" className="px-6 py-4 font-semibold text-forest-900">{s.name}</th>
                    <td className="px-4 py-4">{s.count}</td>
                    <td className="px-4 py-4">{s.length}</td>
                    <td className="px-4 py-4"><Check className="size-4 text-forest-600" aria-label="Yes" /></td>
                    <td className="px-4 py-4">{s.hookups.includes('Sewer') ? <Check className="size-4 text-forest-600" aria-label="Yes" /> : <span className="text-ink/35" aria-label="No">–</span>}</td>
                    {/* TODO: real rate */}
                    <td className="px-6 py-4 font-semibold text-forest-900">{s.rate}/night</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 lg:py-32" aria-labelledby="rv-amenities">
        <div className="container-x">
          <SectionHeading eyebrow="Amenities" title={<span id="rv-amenities">Comforts that make a long trip easy</span>} />
          <div className="mt-14 text-forest-900">
            <AmenityGrid />
          </div>
          <p className="mt-5 text-sm text-ink/55">Due to our remote location, WiFi may not always be available and speeds can vary.</p>
        </div>
      </section>

      {/* Park map */}
      <section id="park-map" className="grain scroll-mt-28 bg-forest-900 py-24 lg:py-32" aria-labelledby="map-title">
        <div className="container-x relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              tone="light"
              eyebrow="Park map"
              title={<span id="map-title">Find your way around</span>}
              intro="Sites are grouped in rows A to J, with the lodge, office and gift shop at the center and the Antler Creek Trail just beyond the entrance."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3">
                {legend.map((l) => (
                  <li key={l.label} className="flex items-center gap-3 text-cream-100/85">
                    <span className={`size-4 rounded ${l.color}`} aria-hidden="true" />
                    {l.label}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => setMapOpen(0)} className="btn-amber">
                  <Maximize2 className="size-4" aria-hidden="true" /> View full size
                </button>
                <a href={site.parkMapPdf} target="_blank" rel="noopener" className="btn-ghost-light">
                  <Download className="size-4" aria-hidden="true" /> Print PDF
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-8">
            <button
              type="button"
              onClick={() => setMapOpen(0)}
              className="group relative block w-full overflow-hidden rounded-3xl bg-cream-50 p-2 shadow-2xl"
              aria-label="Open the park map full size"
            >
              <Img name="park-map" alt="Illustrated map of Denali RV Park showing site rows A to J, the lodge, office, restrooms, laundry, dump station, dog park, playground and walking path" sizes="(min-width: 1024px) 60vw, 100vw" className="w-full rounded-2xl" />
              <span className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full bg-forest-900/85 px-4 py-2 text-sm font-semibold text-cream-50 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <Maximize2 className="size-4" aria-hidden="true" /> Zoom
              </span>
            </button>
          </Reveal>
        </div>
        <Lightbox
          images={[{ name: 'park-map', alt: 'Denali RV Park site map' }]}
          index={mapOpen}
          onChange={setMapOpen}
        />
      </section>

      {/* Guidelines */}
      <section id="guidelines" className="scroll-mt-28 py-24 lg:py-32" aria-labelledby="rules-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Park guidelines"
            title={<span id="rules-title">A few simple rules for a great stay</span>}
            intro="Help us keep the park safe, quiet and friendly for everyone."
          />

          {/* Campfire rule, stated clearly once */}
          <Reveal className="mt-12 flex flex-col gap-5 rounded-3xl bg-amber-300/25 p-7 ring-1 ring-amber-500/30 sm:flex-row sm:items-start sm:p-9">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-amber-500 text-forest-950">
              <Flame className="size-7" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-2xl text-forest-900">About campfires</h3>
              <p className="mt-2 max-w-3xl text-lg leading-relaxed text-ink/80">
                There are no open fire pits at the park. Because of the strong winds here, ground fires and makeshift pits are not allowed. You're welcome to bring a small, covered, self-contained fire pit, and gas grills are always available.
              </p>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guidelines.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.06} className="h-full">
                <div className="h-full rounded-3xl bg-cream-100 p-7">
                  <Icon className="size-6 text-glacier-600" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mt-4 font-sans text-base font-semibold text-forest-900">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-cream-100"><MapContact title="Pull in at Mile 245.1" /></div>
      <FinalCta image="wild-valley" />
    </>
  )
}
