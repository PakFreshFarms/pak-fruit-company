import { Coffee, HeartHandshake, Mountain, Sprout } from 'lucide-react'
import { BOOKING_URL, site } from '../data/site'
import { PageHero } from '../components/PageHero'
import { Img } from '../components/Img'
import { Reveal, SectionHeading } from '../components/Reveal'
import { FinalCta, Reviews, TextLink } from '../components/Blocks'

const values = [
  { Icon: HeartHandshake, title: 'Local and family run', text: 'Not a chain, not a franchise. The people at the desk live here and love it.' },
  { Icon: Mountain, title: 'Real local knowledge', text: 'From bus tickets to the best evening viewpoint, we share what we know.' },
  { Icon: Coffee, title: 'Simple comfort', text: 'Clean rooms, level sites, hot showers and a fresh pot of coffee.' },
  { Icon: Sprout, title: 'Care for the land', text: 'We recycle, keep wildlife wild and leave the views as we found them.' },
]

export default function About() {
  return (
    <>
      <PageHero
        image="hero-rainbow-alt"
        alt="Rainbow over the green hills and spruce forest around Healy, Alaska"
        eyebrow="About us"
        title="A family basecamp since 1994"
        intro="Locally owned and family operated, at the base of Mount Healy, about 7 miles north of the Denali National Park entrance."
      />

      {/* TODO: placeholder family story. The owner should replace this with their own words, names and photos. */}
      <section className="py-24 lg:py-32" aria-labelledby="story">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-forest-100">
                <Img name="motel-porch" alt="Wooden motel porch with hanging flower baskets and a big boulder out front" sizes="(min-width: 1024px) 40vw, 100vw" className="size-full object-cover" />
              </div>
              <div className="absolute -right-3 -bottom-6 rounded-3xl bg-amber-400 px-6 py-5 text-forest-950 shadow-xl sm:-right-6">
                <p className="font-serif text-4xl leading-none">{site.established}</p>
                <p className="mt-1 text-sm font-semibold">Welcoming travellers since</p>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Our story" title={<span id="story">It started with a love for this valley</span>} />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">
              <p>
                When our family opened Denali RV Park &amp; Motel in 1994, the idea was simple. Give travellers a clean, friendly, affordable place to rest near the park, and share the corner of Alaska we call home.
              </p>
              <p>
                We chose a spot a few miles north of the busy entrance, where the spruce trees grow right up to the sites and Mount Healy fills the view. Over the years we've added rooms, improved the sites and built trails, but the feeling hasn't changed. You'll still find a pot of coffee in the lodge and someone at the desk who's happy to talk about the best way to spend your day.
              </p>
              <p>
                Many of our guests come back summer after summer. Some arrive in big rigs after driving the whole Alaska Highway. Others fly in, rent a car and stay in a motel room for a few nights. Whoever you are and however you got here, we're glad you came.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 rounded-2xl border border-dashed border-forest-900/25 px-5 py-4 text-sm text-ink/60">
                Concept note: this story is a placeholder, ready for the family to retell in their own words, with names and photos.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream-100 py-24 lg:py-32" aria-labelledby="values">
        <div className="container-x">
          <SectionHeading eyebrow="What we care about" title={<span id="values">The way we like to host</span>} align="center" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="h-full rounded-3xl bg-cream-50 p-8 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-forest-900 text-amber-300">
                  <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl text-forest-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-forest-100">
              <Img name="rv-mountains" alt="Motorhome and Jeep at a site with green mountains behind" sizes="(min-width: 1024px) 25vw, 50vw" className="size-full object-cover" />
            </div>
            <div className="mt-12 aspect-[3/4] overflow-hidden rounded-3xl bg-forest-100">
              <Img name="sunset-park" alt="Pink midnight sun clouds above the park" sizes="(min-width: 1024px) 25vw, 50vw" className="size-full object-cover" />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Come say hello"
              title="We'd love to meet you this summer"
              intro="Whether you're here for one night on the way to Fairbanks or a whole week of exploring, we'll make you feel at home."
            />
            <Reveal delay={0.1} className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber">Book your stay</a>
              <TextLink to="/contact">Get in touch</TextLink>
            </Reveal>
          </div>
        </div>
      </section>

      <Reviews />
      <FinalCta image="wild-valley" />
    </>
  )
}
