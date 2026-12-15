import { m, useReducedMotion } from 'framer-motion'
import { FocusIn } from './Focus'

const STEPS = [
  {
    n: '01',
    title: 'See',
    body: 'Notice the pattern behind your reactions.',
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M4 24c5-8 12-12 20-12s15 4 20 12c-5 8-12 12-20 12S9 32 4 24Z" />
        <circle cx="24" cy="24" r="6" />
        <circle cx="26" cy="22" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Act',
    body: 'Respond from new awareness.',
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M6 30c6 0 8-12 14-12s6 12 12 12 6-8 10-8" />
        <circle cx="42" cy="22" r="2.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    n: '03',
    title: 'Build',
    body: 'Create lasting change through experience.',
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="24" cy="24" r="6" />
        <circle cx="24" cy="24" r="12" strokeOpacity="0.6" />
        <circle cx="24" cy="24" r="18" strokeOpacity="0.3" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden bg-paper-2 py-28 sm:py-36">
      <div className="container-lab">
        <div className="mb-16 flex flex-col justify-between gap-6 sm:mb-20 lg:flex-row lg:items-end">
          <FocusIn>
            <p className="eyebrow mb-5">How it works</p>
            <h2 className="font-display max-w-xl text-4xl leading-tight font-light sm:text-5xl">
              Awareness forms in <span className="italic text-indigo">three movements.</span>
            </h2>
          </FocusIn>
          <FocusIn delay={0.1}>
            <p className="max-w-sm leading-relaxed text-ink-soft">
              Not a lecture, not a checklist. A sequence you live through, so what you notice becomes something you can use.
            </p>
          </FocusIn>
        </div>

        <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          {/* connecting line */}
          <m.span
            aria-hidden="true"
            className="absolute top-[2.75rem] left-[8%] right-[8%] hidden h-px origin-left bg-gradient-to-r from-indigo/50 via-clay/60 to-indigo/30 md:block"
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[2.75rem] w-px bg-gradient-to-b from-indigo/40 via-clay/50 to-transparent md:hidden" />

          {STEPS.map((s, i) => (
            <FocusIn as="li" key={s.title} delay={0.25 * i} className="group relative flex gap-6 md:block">
              <div className="relative z-10 flex h-[5.5rem] w-[5.5rem] shrink-0 items-center justify-center rounded-full border border-line bg-paper text-indigo transition-all duration-700 ease-lens group-hover:border-indigo/40 group-hover:shadow-[0_20px_50px_-20px_rgba(91,95,151,0.5)] md:mx-0">
                {s.icon}
              </div>
              <div className="pt-3 md:pt-8">
                <p className="mb-2 text-xs tracking-[0.2em] text-clay-deep">{s.n}</p>
                <h3 className="font-display text-4xl font-light sm:text-5xl">{s.title}</h3>
                <p className="mt-3 max-w-[16rem] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </FocusIn>
          ))}
        </ol>
      </div>
    </section>
  )
}
