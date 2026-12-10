import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, BedDouble, Blinds, Check, Expand, Fan, LampDesk, Microwave, ShowerHead, Tv, Users,
} from 'lucide-react'
import { BOOKING_URL, rooms, type Room } from '../data/site'
import { PageHero } from '../components/PageHero'
import { Img } from '../components/Img'
import { Reveal, SectionHeading } from '../components/Reveal'
import { Lightbox } from '../components/Lightbox'
import { FinalCta, Reviews } from '../components/Blocks'

const amenityIcons = [
  { Icon: Blinds, label: 'Blackout curtains' },
  { Icon: Tv, label: 'Smart TV' },
  { Icon: ShowerHead, label: 'Private bathroom with shower' },
  { Icon: Fan, label: 'Heater and fan' },
  { Icon: LampDesk, label: 'Desk' },
  { Icon: Microwave, label: 'Fridge & microwave in select rooms' },
]

function RoomCard({ room, index }: { room: Room; index: number }) {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const flip = index % 2 === 1

  return (
    <article id={room.slug} className="scroll-mt-44 grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      {/* Gallery */}
      <Reveal className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-forest-100">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Img
                name={room.images[active].name}
                alt={room.images[active].alt}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="size-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          {room.badge && (
            <span className="absolute top-5 left-5 rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold text-forest-950">{room.badge}</span>
          )}
          <button
            type="button"
            onClick={() => setLightbox(active)}
            className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-forest-950/70 px-4 py-2 text-sm font-semibold text-cream-50 backdrop-blur transition hover:bg-forest-950/90"
          >
            <Expand className="size-4" aria-hidden="true" /> {room.images.length} photos
          </button>
        </div>
        {room.images.length > 1 && (
          <div className="mt-3 grid grid-cols-5 gap-2 sm:flex sm:gap-3" role="group" aria-label={`${room.name} photos`}>
            {room.images.map((img, i) => (
              <button
                key={img.name + i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}: ${img.alt}`}
                aria-pressed={i === active}
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl transition sm:w-24 ${
                  i === active ? 'ring-2 ring-amber-500 ring-offset-2 ring-offset-cream-50' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Img name={img.name} alt="" sizes="96px" className="size-full object-cover" />
              </button>
            ))}
          </div>
        )}
        <Lightbox images={room.images} index={lightbox} onChange={setLightbox} />
      </Reveal>

      {/* Details */}
      <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="eyebrow text-glacier-600">Room {String(index + 1).padStart(2, '0')}</p>
        <h2 className="mt-3 text-4xl font-medium text-forest-900 sm:text-5xl">{room.name}</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink/75">{room.description}</p>

        <dl className="mt-7 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-cream-100 p-4">
            <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-ink/55 uppercase"><Users className="size-4" aria-hidden="true" />Guests</dt>
            <dd className="mt-1 font-serif text-2xl text-forest-900">Up to {room.guests}</dd>
          </div>
          <div className="rounded-2xl bg-cream-100 p-4">
            <dt className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-ink/55 uppercase"><BedDouble className="size-4" aria-hidden="true" />Beds</dt>
            <dd className="mt-1 font-serif text-xl leading-tight text-forest-900">{room.beds}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2">
          {room.features.map((f) => (
            <li key={f} className="flex items-center gap-1.5 rounded-full border border-forest-900/15 px-3 py-1.5 text-sm text-forest-900">
              <Check className="size-3.5 text-forest-600" aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-forest-900/10 pt-6">
          <p>
            {room.price ? (
              <>
                <span className="block text-[0.65rem] font-semibold tracking-[0.18em] text-ink/50 uppercase">From</span>
                {/* TODO: confirm prices with owner */}
                <span className="font-serif text-4xl text-forest-900">${room.price}</span>
                <span className="text-ink/55"> /night</span>
              </>
            ) : (
              <span className="font-serif text-2xl text-forest-900">Check availability</span>
            )}
          </p>
          <a href={room.bookingUrl} target="_blank" rel="noopener" className="btn-amber" aria-label={`Book the ${room.name}`}>
            Book <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </article>
  )
}

export default function Rooms() {
  return (
    <>
      <PageHero
        image="mountain-suite-living"
        alt="Mountain Suite living room with sofa, coffee table and smart TV"
        eyebrow="Motel Rooms"
        title="Rustic, quaint and made for resting"
        intro="Our rooms follow the Alaska motor lodge tradition: simple, comfortable and honest, with recent updates for today's traveller."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber px-7 py-4">Book a Room</a>
          <a href="#rooms" className="btn-ghost-light px-7 py-4">See all rooms</a>
        </div>
      </PageHero>

      {/* Quick room index */}
      <nav aria-label="Room types" className="sticky top-[calc(var(--banner-h,0px)+4rem)] z-30 border-b border-forest-900/10 bg-cream-50/90 backdrop-blur-xl lg:top-[calc(var(--banner-h,0px)+4.5rem)]">
        <ul className="no-scrollbar container-x flex gap-2 overflow-x-auto py-3">
          {rooms.map((r) => (
            <li key={r.slug} className="shrink-0">
              <a href={`#${r.slug}`} className="block rounded-full px-4 py-2 text-sm font-medium text-forest-900 transition hover:bg-forest-900 hover:text-cream-50">
                {r.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="rooms" className="scroll-mt-28 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Six ways to stay"
            title="From a simple twin room to a two-bedroom suite"
            intro="Supplies are costly this far north, so we keep things no-frills where it doesn't matter and comfortable where it does."
          />
          <div className="mt-16 space-y-24 lg:space-y-32">
            {rooms.map((room, i) => (
              <RoomCard key={room.slug} room={room} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="grain bg-forest-900 py-24 lg:py-28" aria-labelledby="room-amenities">
        <div className="container-x relative">
          <SectionHeading tone="light" eyebrow="In every room" title={<span id="room-amenities">The little things that help you sleep</span>} />
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {amenityIcons.map(({ Icon, label }, i) => (
              <li key={label}>
                <Reveal delay={i * 0.05} className="h-full rounded-3xl bg-forest-800 p-6 text-center">
                  <Icon className="mx-auto size-8 text-amber-300" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-4 text-sm leading-snug text-cream-100/85">{label}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-sm text-cream-100/60">
            Plus free WiFi, coffee and tea in the lodge, gas grills and picnic tables, an on-site laundromat and our gift shop and camp store. Due to our remote location, WiFi speeds can vary.
          </p>
        </div>
      </section>

      <Reviews />
      <FinalCta image="hero-rainbow-alt" />
    </>
  )
}
