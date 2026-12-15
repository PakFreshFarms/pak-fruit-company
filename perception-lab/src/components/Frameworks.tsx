import { FocusIn } from './Focus'

function PerceptualArt() {
  // Overlapping lenses: the same scene seen through different experiences.
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fill="none" aria-hidden="true">
      <g className="transition-transform duration-[1.2s] ease-lens group-hover:translate-x-3">
        <circle cx="130" cy="100" r="70" stroke="#5B5F97" strokeOpacity="0.55" />
        <circle cx="130" cy="100" r="46" stroke="#5B5F97" strokeOpacity="0.3" />
      </g>
      <g className="transition-transform duration-[1.2s] ease-lens group-hover:-translate-x-3">
        <circle cx="190" cy="100" r="70" stroke="#C98B6B" strokeOpacity="0.7" />
        <circle cx="190" cy="100" r="46" stroke="#C98B6B" strokeOpacity="0.35" />
      </g>
      <circle cx="160" cy="100" r="7" fill="#1C1B22" />
      <path d="M20 100h280" stroke="#1C1B22" strokeOpacity="0.12" strokeDasharray="2 5" />
    </svg>
  )
}

function ImpulseArt() {
  // Trigger, the pause, then a chosen response.
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M20 110 L70 110 L84 60 L98 150 L112 110 L140 110" stroke="#1C1B22" strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="146" y="70" width="40" height="80" rx="20" fill="#5B5F97" fillOpacity="0.08" stroke="#5B5F97" strokeOpacity="0.4" strokeDasharray="3 4" className="origin-center transition-all duration-[1.2s] ease-lens group-hover:fill-opacity-20" />
      <path d="M192 110 C 225 110, 240 80, 300 80" stroke="#C98B6B" strokeWidth="1.4" />
      <path d="M192 110 C 225 110, 240 140, 300 140" stroke="#5B5F97" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="300" cy="80" r="4" fill="#C98B6B" />
      <circle cx="300" cy="140" r="3" fill="#5B5F97" fillOpacity="0.6" />
      <text x="166" y="172" textAnchor="middle" fontSize="9" letterSpacing="2" fill="#7A7680" fontFamily="Inter Variable, sans-serif">THE MOMENT</text>
    </svg>
  )
}

const CARDS = [
  {
    name: 'Perceptual Intelligence',
    tag: 'Framework 01',
    body: 'Understanding how your experiences shape what you see and how you react. A way to recognize the lens you are looking through, and to choose it more deliberately.',
    Art: PerceptualArt,
    tone: 'from-indigo/10',
  },
  {
    name: 'Impulse',
    tag: 'Framework 02',
    body: 'Working with the moment between trigger and response. That small space is where new choices live, and it can be practiced.',
    Art: ImpulseArt,
    tone: 'from-clay/15',
  },
]

export default function Frameworks() {
  return (
    <section id="frameworks" className="bg-paper py-28 sm:py-36">
      <div className="container-lab">
        <FocusIn className="mb-16 max-w-2xl sm:mb-20">
          <p className="eyebrow mb-5">Proprietary frameworks, in development</p>
          <h2 className="font-display text-4xl leading-tight font-light sm:text-5xl">
            Two lenses for understanding <span className="italic text-indigo">why we respond</span> the way we do.
          </h2>
        </FocusIn>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {CARDS.map(({ name, tag, body, Art, tone }, i) => (
            <FocusIn key={name} delay={0.15 * i}>
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br ${tone} to-transparent p-8 transition-all duration-700 ease-lens hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_40px_80px_-40px_rgba(28,27,34,0.25)] sm:p-10`}
              >
                <div className="flex items-center justify-between text-xs tracking-[0.2em] text-mute uppercase">
                  <span>{tag}</span>
                  <span className="h-2 w-2 rounded-full bg-clay/70" />
                </div>
                <div className="my-8 aspect-[16/10] w-full">
                  <Art />
                </div>
                <h3 className="font-display text-3xl font-light sm:text-4xl">
                  {name}
                  <sup className="ml-0.5 text-sm text-mute">™</sup>
                </h3>
                <p className="mt-4 flex-1 leading-relaxed text-ink-soft">{body}</p>
                <a
                  href="#work-with-us"
                  className="mt-8 inline-flex items-center gap-2 self-start text-sm font-medium text-ink"
                  aria-label={`Learn more about ${name}`}
                >
                  <span className="link-underline">Learn more</span>
                  <span aria-hidden="true" className="transition-transform duration-500 ease-lens group-hover:translate-x-1">→</span>
                </a>
              </article>
            </FocusIn>
          ))}
        </div>
      </div>
    </section>
  )
}
