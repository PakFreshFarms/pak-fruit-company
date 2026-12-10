import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { FinalCta } from '../components/Blocks'

type QA = { q: string; a: React.ReactNode }

const groups: { title: string; items: QA[] }[] = [
  {
    title: 'Your stay',
    items: [
      {
        q: 'What are the check-in and check-out times?',
        // TODO: confirm check-in time with owner (not listed on the current site or brochure)
        a: 'Check-out is 11:00 AM for RV sites and 10:00 AM for motel rooms. Your check-in time is shown on your booking confirmation. Arriving late? Just give us a call so we can have everything ready.',
      },
      {
        q: 'When are you open?',
        // TODO: confirm exact opening and closing dates for the coming season
        a: (
          <>
            We're open for the summer season, May to September. Exact opening and closing dates can shift a little each year, so check availability online or call us. Planning next summer? <a className="underline" href={`mailto:${site.email}`}>Email us anytime</a>.
          </>
        ),
      },
      {
        q: 'What is your cancellation policy?',
        // TODO: add the real cancellation policy
        a: 'Cancellation terms are shown when you book through our secure reservation page, before you confirm. If you have questions about a booking, call or email us and we will be happy to help.',
      },
      {
        q: 'What are the office hours?',
        a: 'The office and gift shop are open 8:00 AM to 8:00 PM. Hours may change during peak season and are always posted on the office door. After hours, emergency numbers are posted there too.',
      },
      {
        q: 'Are there quiet hours?',
        a: 'Yes, quiet hours run from 10:00 PM to 7:00 AM.',
      },
    ],
  },
  {
    title: 'RV park',
    items: [
      {
        q: 'Can you fit big rigs?',
        // TODO: confirm whether any 50 amp sites are available
        a: 'Yes. Our pull-through sites take rigs up to 60 ft, and full hookup back-in sites range from 28 to 60 ft. All sites have 30 amp service. Not sure which site fits? Call us with your length and we will point you to the right one.',
      },
      {
        q: 'Can I have a campfire?',
        a: 'There are no open fire pits, and ground fires are not allowed because of strong winds. Small, covered, self-contained fire pits are welcome, and gas grills are available for cooking.',
      },
      {
        q: 'Is there a dump station?',
        a: (
          <>
            Yes, there is a dump station on site. You'll find it on the <Link className="underline" to="/rv-park#park-map">park map</Link>.
          </>
        ),
      },
      {
        q: 'How do the showers and laundry work?',
        a: 'Each bathroom is a private room with a sink, toilet and shower. Showers use tokens (six minutes each), available at the office. Peak shower times are 7 to 10 AM and 6 to 10 PM. The laundromat is open 24 hours.',
      },
    ],
  },
  {
    title: 'Good to know',
    items: [
      {
        q: 'Are pets allowed?',
        // TODO: confirm pet policy for motel rooms (brochure covers the RV park)
        a: 'Friendly pets are welcome in the RV park. Please keep them leashed, never leave them unattended and clean up after them. We have a fenced dog park and a dog walk area. If you would like to bring a pet into a motel room, please call ahead.',
      },
      {
        q: 'Do you have WiFi?',
        a: 'Yes, free WiFi is included. Because we are in a remote part of Alaska, it may not always be available and speeds can vary. It is perfect for messages and maps, less so for streaming.',
      },
      {
        q: 'Can you help us book tours?',
        a: 'Absolutely. Our full-service tour and activity desk can help with park buses, rafting, flightseeing, ATV and Jeep tours and more. Stop by or give us a call.',
      },
      {
        q: 'How far are you from the park entrance?',
        a: 'About 7 miles north of the Denali National Park entrance, at Mile 245.1 on the Parks Highway in Healy. Fairbanks is 112 miles north and Anchorage is 245 miles south.',
      },
    ],
  },
]

function Item({ qa, id }: { qa: QA; id: string }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="border-b border-forest-900/10">
      <h3 className="font-sans">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-forest-900 transition hover:text-forest-700"
        >
          {qa.q}
          <span className={`grid size-9 shrink-0 place-items-center rounded-full border border-forest-900/15 transition-transform duration-300 ${open ? 'rotate-45 bg-forest-900 text-cream-50' : ''}`}>
            <Plus className="size-4" aria-hidden="true" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 leading-relaxed text-ink/75">{qa.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Faq() {
  return (
    <>
      <PageHero
        image="rv-picnic-trail"
        alt="Picnic tables at a gravel RV site at the edge of the spruce forest"
        eyebrow="FAQ"
        title="Good questions, honest answers"
        intro="Everything you need to know before you pull in. Can't find your answer? We're only a call away."
        position="center 60%"
      />
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="rounded-3xl bg-forest-900 p-8 text-cream-100 lg:sticky lg:top-32">
              <h2 className="text-2xl text-cream-50">Still wondering?</h2>
              <p className="mt-3 text-cream-100/75">Our team is happy to help with anything from rig sizes to bus tickets.</p>
              <a href={site.phoneHref} className="btn-amber mt-6 w-full">{site.phone}</a>
              <a href={`mailto:${site.email}`} className="mt-4 block text-center text-sm text-cream-100/75 underline-offset-4 hover:underline">{site.email}</a>
            </div>
          </aside>
          <div className="space-y-14 lg:col-span-8">
            {groups.map((g, gi) => (
              <Reveal key={g.title}>
                <h2 className="eyebrow font-sans text-glacier-600">{g.title}</h2>
                <ul className="mt-3 border-t border-forest-900/10">
                  {g.items.map((qa, i) => (
                    <Item key={qa.q} qa={qa} id={`faq-${gi}-${i}`} />
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCta image="rv-row" />
    </>
  )
}
