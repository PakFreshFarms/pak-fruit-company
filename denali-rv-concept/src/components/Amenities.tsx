import {
  Coffee, Dog, Footprints, MapPinned, ShowerHead, Store, Utensils, WashingMachine, Wifi, Trees,
} from 'lucide-react'
import { Reveal } from './Reveal'

export const propertyAmenities = [
  { Icon: Wifi, title: 'Free WiFi', text: 'Stay in touch from your site or room. Out here, speeds can vary.' },
  { Icon: Utensils, title: 'Gas grills & picnic tables', text: 'Cook dinner outside and watch the light change on the hills.' },
  { Icon: WashingMachine, title: 'On-site laundromat', text: 'Open around the clock, so trail clothes never pile up.' },
  { Icon: ShowerHead, title: 'Private bathrooms with showers', text: 'Your own room with sink, toilet and a hot shower.' },
  { Icon: Coffee, title: 'Coffee & tea in the lodge', text: 'A warm cup and a friendly chat before you head out.' },
  { Icon: Store, title: 'Gift shop & camp store', text: 'Alaska-made gifts, snacks and the things you forgot to pack.' },
  { Icon: Footprints, title: 'On-site hiking trails', text: 'Walk straight from camp onto trails with mountain views.' },
  { Icon: MapPinned, title: 'Full-service tour desk', text: 'Bus tickets, rafting, flightseeing. We help you book it all.' },
  { Icon: Dog, title: 'Pet friendly', text: 'A fenced dog park and walking area for your four-legged crew.' },
  { Icon: Trees, title: 'Quiet, away from the crowds', text: 'Far enough from the entrance strip to hear the wind in the spruce.' },
]

export function AmenityGrid({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-current/10 sm:grid-cols-2 lg:grid-cols-5">
      {propertyAmenities.map(({ Icon, title, text }, i) => (
        <li key={title} className={dark ? 'bg-forest-900' : 'bg-cream-50'}>
          <Reveal delay={(i % 5) * 0.06} className="group h-full p-5 sm:p-7">
            <span
              className={`grid size-12 place-items-center rounded-2xl transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg] ${
                dark ? 'bg-forest-800 text-amber-300' : 'bg-glacier-50 text-glacier-600'
              }`}
            >
              <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className={`mt-4 font-sans text-[0.92rem] leading-snug font-semibold sm:mt-5 sm:text-base ${dark ? 'text-cream-50' : 'text-forest-900'}`}>{title}</h3>
            <p className={`mt-2 text-[0.82rem] leading-relaxed sm:text-[0.92rem] ${dark ? 'text-cream-100/65' : 'text-ink/65'}`}>{text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
