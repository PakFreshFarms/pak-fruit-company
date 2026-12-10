import {
  Bike, Car, Dice5, Dog, Fish, Footprints, House, Landmark, MapPinned, Mountain, Plane, Sailboat, Sun, Waves,
} from 'lucide-react'
import { BOOKING_URL, site } from '../data/site'
import { PageHero } from '../components/PageHero'
import { Img } from '../components/Img'
import { Reveal, SectionHeading } from '../components/Reveal'
import { FinalCta } from '../components/Blocks'

const onProperty = [
  { Icon: Footprints, title: 'Antler Creek Trail', text: 'A 1-mile accessible loop that branches up the ridge toward Black Diamond Peak, starting right by the park.' },
  { Icon: Sun, title: 'Playground', text: 'Room for the kids to burn off energy while dinner is on the grill.' },
  { Icon: Dice5, title: 'Horseshoes & corn hole', text: 'Friendly lawn games for long, bright evenings.' },
  { Icon: Dog, title: 'Fenced dog park', text: 'A safe spot for your dog to stretch their legs off leash.' },
  { Icon: House, title: 'Game night in the clubhouse', text: 'Cards and board games for rainy afternoons.' },
]

const adventures = [
  { Icon: Waves, title: 'Whitewater rafting', text: 'Paddle the glacial Nenana River, from gentle floats to splashy canyon runs.', image: 'wild-rafting', alt: 'Rafters in white water' },
  { Icon: Plane, title: 'Flightseeing', text: 'See Denali\'s peaks from the air, with glacier landings from the Healy River Airport nearby.', image: 'denali-peak', alt: 'Snow-covered summit of Denali above the clouds' },
  { Icon: Car, title: 'ATV & Jeep tours', text: 'Guided side-by-side tours and Jeep trips along the wild, gravel Denali Highway.', image: 'wild-valley', alt: 'River valley with spruce forest and snowy mountains' },
  { Icon: Bike, title: 'E-bikes in the park', text: 'Ride the paved stretch of the park road to Savage River and back.', image: 'wild-hikers', alt: 'Two hikers on a mountain trail' },
  { Icon: Fish, title: 'Fly fishing', text: 'Guided catch-and-release trips for native Arctic grayling.', image: 'view-spruce', alt: 'Spruce forest rolling toward snowy peaks' },
  { Icon: Sailboat, title: 'Otto Lake', text: 'A local favorite for kayaking, paddleboarding, fishing and a lakeside picnic.', image: 'view-valley', alt: 'Green valley under summer clouds' },
]

// Distances by road from the park, approximate
const distances = [
  { place: 'Denali National Park entrance', miles: 'About 7 mi' },
  { place: 'Denali Visitor Center', miles: 'About 9 mi' },
  { place: 'Savage River (Mile 15, end of private driving)', miles: 'About 22 mi' },
  { place: 'Fairbanks', miles: '112 mi' },
  { place: 'Anchorage', miles: '245 mi' },
]

export default function Experience() {
  return (
    <>
      <PageHero
        image="view-valley"
        alt="Wide green valley and distant mountains under summer clouds near Denali"
        eyebrow="Experience Denali"
        title="Make it the trip of a lifetime"
        intro="Denali is so much more than a national park. The whole region is full of wild scenery, big adventures and locals happy to share their way of life."
      />

      {/* Into the park */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Denali National Park & Preserve"
              title="Six million acres, centered on North America's highest peak"
            />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">
              <p>
                Start at the Denali Visitor Center, about 2 miles into the park, for exhibits, a film and ranger talks. Bus tickets are sold at the Wilderness Access Center, 1 mile in.
              </p>
              <p>
                You can drive your own vehicle as far as Mile 15 on the park road. Beyond that, tour and transit buses take you deeper into the wilderness, where moose, bears, caribou and wolves roam. Early mornings and evenings are the best time for sightings. In August, look out for wild blueberries behind the park, and on dark late-season nights in September keep an eye on the sky for the northern lights.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
              <a href="https://www.nps.gov/dena/index.htm" target="_blank" rel="noopener" className="btn-outline">
                <Landmark className="size-4" aria-hidden="true" /> Park website
              </a>
            </Reveal>
          </div>
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-forest-100">
              <Img name="wild-bear" alt="Young brown bear exploring the brush" sizes="(min-width: 1024px) 25vw, 50vw" className="size-full object-cover" />
            </div>
            <div className="mt-12 aspect-[3/4] overflow-hidden rounded-3xl bg-forest-100">
              <Img name="wild-fox" alt="Red fox standing in the snow" sizes="(min-width: 1024px) 25vw, 50vw" className="size-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tour desk */}
      <section className="grain relative isolate overflow-hidden bg-forest-950 py-24 lg:py-32" aria-labelledby="tour-desk">
        <Img name="hero-rainbow-alt" alt="" sizes="100vw" className="absolute inset-0 -z-10 size-full object-cover opacity-35" />
        <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            tone="light"
            eyebrow="Full-service tour desk"
            title={<span id="tour-desk">Tell us what you love. We'll handle the rest.</span>}
            intro="Our local staff know what to see, where to go and who to call. Stop by the front desk for bus tickets, tour bookings, food tips and honest advice on what's worth your time."
          />
          <Reveal delay={0.1} className="rounded-3xl bg-cream-50/95 p-8 backdrop-blur sm:p-10">
            <MapPinned className="size-8 text-glacier-600" aria-hidden="true" />
            <h3 className="mt-5 text-2xl text-forest-900">We can help you book</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3 text-ink/80 sm:grid-cols-2">
              {['Park tour & transit buses', 'Whitewater rafting', 'Flightseeing & glacier landings', 'Guided ATV tours', 'Jeep excursions', 'Horseback & wagon rides', 'E-bike rentals', 'Fly fishing trips'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-amber-500" aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <a href={site.phoneHref} className="btn-forest mt-8">Call the desk: {site.phone}</a>
          </Reveal>
        </div>
      </section>

      {/* Adventures */}
      <section className="py-24 lg:py-32" aria-labelledby="adventures">
        <div className="container-x">
          <SectionHeading
            eyebrow="Things to do nearby"
            title={<span id="adventures">For thrill seekers and slow wanderers</span>}
          />
          <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {adventures.map(({ Icon, title, text, image, alt }, i) => (
              <Reveal key={title} delay={(i % 3) * 0.08}>
                <article className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-forest-100">
                    <Img name={image} alt={alt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="size-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.06]" />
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
      </section>

      {/* On property */}
      <section className="bg-cream-100 py-24 lg:py-32" aria-labelledby="on-site">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Right here at the park"
              title={<span id="on-site">Slow days at camp</span>}
              intro="Not every day needs a big plan. Some of the best moments happen right outside your door."
            />
            <Reveal delay={0.1} className="mt-8 aspect-[4/3] overflow-hidden rounded-3xl bg-forest-100">
              <Img name="trail-walk" alt="Guest walking the park trail toward the mountains" sizes="(min-width: 1024px) 40vw, 100vw" className="size-full object-cover" />
            </Reveal>
          </div>
          <ul className="space-y-4 lg:col-span-7">
            {onProperty.map(({ Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.06} className="flex gap-5 rounded-3xl bg-cream-50 p-6 transition hover:shadow-[0_20px_40px_-25px_rgba(20,41,31,0.35)]">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-glacier-50 text-glacier-600"><Icon className="size-6" strokeWidth={1.6} aria-hidden="true" /></span>
                  <span>
                    <span className="block text-lg font-semibold text-forest-900">{title}</span>
                    <span className="mt-1 block leading-relaxed text-ink/70">{text}</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Distances */}
      <section className="py-24 lg:py-32" aria-labelledby="distances">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            eyebrow="How far is it?"
            title={<span id="distances">Close to the park, far from the crowds</span>}
            intro="We sit at Mile 245.1 on the Parks Highway, between Alaska's two biggest cities."
          />
          <Reveal delay={0.1}>
            <ul className="divide-y divide-forest-900/10 border-y border-forest-900/10">
              {distances.map((d) => (
                <li key={d.place} className="flex items-center justify-between gap-6 py-5">
                  <span className="flex items-center gap-3 text-forest-900">
                    <Mountain className="size-5 shrink-0 text-glacier-500" strokeWidth={1.6} aria-hidden="true" />
                    {d.place}
                  </span>
                  <span className="shrink-0 font-serif text-xl text-forest-900">{d.miles}</span>
                </li>
              ))}
            </ul>
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber mt-10">Book your basecamp</a>
          </Reveal>
        </div>
      </section>

      <FinalCta image="wild-aurora" />
    </>
  )
}
