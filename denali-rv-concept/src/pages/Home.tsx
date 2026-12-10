import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, ArrowDown, Binoculars, Bus, Caravan, CalendarHeart, Footprints, HeartHandshake, MapPinned, Mountain, Sun,
} from 'lucide-react'
import { BOOKING_URL, site } from '../data/site'
import { Img } from '../components/Img'
import { Reveal, SectionHeading } from '../components/Reveal'
import { BookingBar } from '../components/BookingBar'
import { RoomSlider } from '../components/RoomSlider'
import { AmenityGrid } from '../components/Amenities'
import { FinalCta, Gallery, MapContact, Reviews, TextLink } from '../components/Blocks'

const galleryImages = [
  { name: 'view-valley', alt: 'Green valley and distant Alaska Range under big summer clouds' },
  { name: 'mountain-suite-living', alt: 'Bright living room in the Mountain Suite' },
  { name: 'sunset-park', alt: 'Pink and orange midnight sun sky over the RV park' },
  { name: 'rv-row', alt: 'RVs lined up on full hookup sites under a blue sky' },
  { name: 'trail-walk', alt: 'Guest walking the gravel path toward the mountains' },
  { name: 'motel-porch', alt: 'Wooden motel porch with hanging flower baskets' },
  { name: 'denali-peak', alt: 'Snowy summit of Denali rising above the clouds' },
  { name: 'family-suite-room', alt: 'Family Suite with three quilted beds and wood panelling' },
  { name: 'rv-mountains', alt: 'Motorhome at a site with green mountains behind' },
  { name: 'view-spruce', alt: 'Spruce forest rolling toward snowy peaks' },
  { name: 'mountain-suite-kitchen', alt: 'Mountain Suite kitchen with breakfast bar' },
  { name: 'rv-picnic-trail', alt: 'Picnic tables at the edge of the spruce forest' },
]

const experiences = [
  { Icon: Footprints, image: 'trail-walk', alt: 'Gravel trail leading from the park toward Mount Healy', title: 'Hike from your door', text: 'Our own trails and the Antler Creek Trail start right at the edge of camp.' },
  { Icon: Binoculars, image: 'wild-bear', alt: 'Young brown bear in the brush', title: 'Wildlife country', text: 'Moose, bears, caribou and wolves roam the land around the park road.' },
  { Icon: Bus, image: 'wild-valley', alt: 'Wide river valley surrounded by spruce and snowy mountains', title: 'Into the park', text: 'Hop on a park bus or drive the first 15 miles of the park road yourself.' },
  { Icon: MapPinned, image: 'wild-rafting', alt: 'Rafters paddling through white water', title: 'Our tour desk', text: 'Rafting, flightseeing, ATV and Jeep tours. We know who to call.' },
]

export default function Home() {
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <>
      {/* ------------------------------------------------ Hero */}
      <section ref={hero} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-950" aria-label="Welcome">
        <motion.div style={{ y }} className="absolute inset-0 -z-10">
          <Img
            name="hero-rainbow"
            alt="Rainbow arching over green spruce forest and mountains near Denali RV Park"
            priority
            className="animate-kenburns size-full object-cover object-[60%_center]"
          />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/55 via-forest-950/20 to-forest-950/85" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_60%,rgba(12,25,19,0.55),transparent_60%)]" aria-hidden="true" />

        <motion.div style={{ opacity: fade }} className="container-x flex flex-1 flex-col justify-center pt-36 pb-10 lg:pt-40">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="eyebrow flex items-center gap-3 text-amber-300"
          >
            <span className="h-px w-8 bg-amber-300/70" aria-hidden="true" />
            Healy, Alaska · Family run since {site.established}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl text-[2.9rem] leading-[0.98] font-medium text-cream-50 sm:text-7xl lg:text-[5.6rem]"
          >
            Your gateway to <em className="font-normal text-amber-200 italic">Denali</em> National Park
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-cream-100/90 sm:text-xl"
          >
            A family-run RV park and motel at the foot of Mount Healy, about 7 miles north of the park entrance. Big views, quiet nights, and locals who love helping you plan the days in between.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href={`${BOOKING_URL}`} target="_blank" rel="noopener" className="btn-amber px-7 py-4">
              <Caravan className="size-5" aria-hidden="true" /> Book an RV Site
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-ghost-light px-7 py-4">
              Book a Room <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="container-x pb-8 lg:pb-12"
        >
          <div className="mx-auto max-w-4xl">
            <BookingBar />
          </div>
          <a href="#trust" className="mx-auto mt-6 hidden w-fit items-center gap-2 text-xs tracking-[0.2em] text-cream-100/60 uppercase transition hover:text-cream-50 md:flex">
            Scroll <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </motion.div>
      </section>

      {/* ------------------------------------------------ Trust strip */}
      <section id="trust" className="border-b border-forest-900/10 bg-cream-50" aria-label="At a glance">
        <ul className="container-x grid grid-cols-2 gap-y-6 py-8 md:grid-cols-4 md:py-10">
          {[
            { Icon: Caravan, label: '82 RV sites', sub: 'Full hookup & pull-through' },
            { Icon: Mountain, label: '7 miles', sub: 'From the Denali entrance' },
            { Icon: HeartHandshake, label: 'Family owned', sub: `Local since ${site.established}` },
            { Icon: MapPinned, label: 'Full-service tour desk', sub: 'Tours, buses & tips' },
          ].map(({ Icon, label, sub }, i) => (
            <li key={label} className={`flex items-center gap-3 px-2 md:justify-center ${i > 0 ? 'md:border-l md:border-forest-900/10' : ''}`}>
              <Icon className="size-7 shrink-0 text-glacier-600" strokeWidth={1.5} aria-hidden="true" />
              <span>
                <span className="block font-serif text-lg leading-tight text-forest-900 sm:text-xl">{label}</span>
                <span className="block text-xs text-ink/55 sm:text-sm">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ Choose your stay */}
      <section className="py-24 lg:py-32" aria-labelledby="choose">
        <div className="container-x">
          <SectionHeading
            eyebrow="Choose your stay"
            title={<span id="choose">Roll in with your rig, or let us make the bed.</span>}
            intro="Whether you travel with your home on wheels or want a warm room with a real kitchen, you'll wake up to the same mountain air."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {[
              {
                to: '/rv-park', image: 'rv-row', alt: 'RVs on full hookup sites at Denali RV Park', eyebrow: 'RV Park',
                title: '82 full hookup & pull-through sites', text: 'Level gravel sites for rigs up to 60 ft, with picnic tables, gas grills and trails right next door.', cta: 'Explore RV sites',
              },
              {
                to: '/motel-rooms', image: 'mountain-suite-living', alt: 'Mountain Suite living room with sofa and smart TV', eyebrow: 'Motel Rooms',
                title: 'Six room types, from cozy to roomy', text: 'Classic Alaska motor lodge rooms and suites with kitchens. Simple, clean and comfortable.', cta: 'Explore rooms',
              },
            ].map((c, i) => (
              <Reveal key={c.to} delay={i * 0.12}>
                <Link to={c.to} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] bg-forest-900 sm:aspect-[5/4] md:aspect-[4/5] lg:aspect-[5/6]">
                  <Img
                    name={c.image}
                    alt={c.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="size-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/25 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                    <p className="eyebrow text-amber-300">{c.eyebrow}</p>
                    <h3 className="mt-3 text-3xl leading-tight font-medium text-cream-50 sm:text-4xl">{c.title}</h3>
                    <p className="mt-3 max-w-md text-cream-100/80">{c.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream-50 px-5 py-3 text-sm font-semibold text-forest-900 transition-all duration-300 group-hover:gap-3 group-hover:bg-amber-400">
                      {c.cta} <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Featured rooms */}
      <section className="overflow-hidden bg-cream-100 py-24 lg:py-32" aria-labelledby="rooms-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Motel rooms"
              title={<span id="rooms-title">A warm room after a big day</span>}
              intro="Rustic, quaint and true to the Alaska motor lodge tradition, with a few modern comforts added along the way."
            />
          </div>
          <Reveal className="mt-10">
            <RoomSlider />
          </Reveal>
          <div className="mt-8">
            <TextLink to="/motel-rooms">See every room in detail</TextLink>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Why stay with us */}
      <section className="grain bg-forest-900 py-24 text-forest-100 lg:py-32" aria-labelledby="why">
        <div className="container-x relative">
          <SectionHeading
            tone="light"
            eyebrow="Why stay with us"
            title={<span id="why">Everything a basecamp needs. Nothing it doesn't.</span>}
            intro="We keep things simple, clean and friendly, so your energy goes into the mountains."
          />
          <div className="mt-14">
            <AmenityGrid tone="dark" />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Experience Denali */}
      <section className="py-24 lg:py-32" aria-labelledby="exp">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionHeading
                  eyebrow="Experience Denali"
                  title={<span id="exp">Six million acres, right up the road</span>}
                  intro="Denali is so much more than one mountain. Ask us at the front desk and we'll help you shape the perfect day, whatever the weather is doing."
                />
                <Reveal delay={0.1} className="mt-8">
                  <TextLink to="/experience-denali">Plan your adventures</TextLink>
                </Reveal>
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
              {experiences.map(({ Icon, image, alt, title, text }, i) => (
                <Reveal key={title} delay={(i % 2) * 0.12} className={i % 2 === 1 ? 'sm:mt-16' : ''}>
                  <article className="group">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-forest-100">
                      <Img
                        name={image}
                        alt={alt}
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                        className="size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                      />
                      <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-cream-50/90 text-forest-900 backdrop-blur">
                        <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl text-forest-900">{title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/70">{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Gallery */}
      <section className="bg-cream-100 py-24 lg:py-32" aria-labelledby="gallery">
        <div className="container-x">
          <SectionHeading
            eyebrow="Life at the park"
            title={<span id="gallery">A few moments from our corner of Alaska</span>}
            align="center"
          />
          <div className="mt-14">
            <Gallery images={galleryImages} />
          </div>
          <Reveal className="mt-10 text-center">
            <a href={site.social.instagram} target="_blank" rel="noopener" className="btn-outline">
              Follow along on Instagram
            </a>
          </Reveal>
        </div>
      </section>

      <Reviews />

      {/* ------------------------------------------------ Plan your trip */}
      <section className="py-24 lg:py-32" aria-labelledby="plan">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-forest-100">
              <Img name="sunset-park" alt="Midnight sun painting the clouds pink above the RV park" sizes="(min-width: 1024px) 45vw, 100vw" className="size-full object-cover" />
            </div>
            <div className="absolute -right-3 -bottom-6 max-w-[15rem] rounded-3xl bg-forest-900 p-6 text-cream-50 shadow-2xl sm:-right-8">
              <Sun className="size-7 text-amber-300" aria-hidden="true" />
              <p className="mt-3 font-serif text-xl leading-snug">In June the sun barely sets.</p>
              <p className="mt-1 text-sm text-cream-100/70">Pack an eye mask. Our rooms have blackout curtains.</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Plan your trip"
              title={<span id="plan">Open May to September</span>}
              intro="Alaska's summer is short and glorious, and Denali's busiest weeks book up early. Lock in your site or room as soon as your dates are set."
            />
            <Reveal delay={0.1}>
              <ul className="mt-10 space-y-6">
                {[
                  { Icon: CalendarHeart, title: 'Book early for summer', text: 'June, July and early August are peak season. Reserve months ahead for the best choice of sites and rooms.' },
                  { Icon: Bus, title: 'Reserve park buses too', text: 'Private vehicles can only drive the first 15 miles of the park road. Tour and transit buses go deeper, and we can help you book them.' },
                  { Icon: Mountain, title: 'Bring layers', text: 'Sunny mornings can turn into cool, rainy afternoons. A warm layer and a rain jacket go a long way here.' },
                ].map(({ Icon, title, text }) => (
                  <li key={title} className="flex gap-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-glacier-50 text-glacier-600"><Icon className="size-6" strokeWidth={1.6} aria-hidden="true" /></span>
                    <span>
                      <span className="block text-lg font-semibold text-forest-900">{title}</span>
                      <span className="mt-1 block leading-relaxed text-ink/70">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber">Check summer dates</a>
                <Link to="/faq" className="btn-outline">Read the FAQ</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="bg-cream-100"><MapContact /></div>

      <FinalCta image="hero-rainbow-alt" />
    </>
  )
}
