import { FocusIn } from './Focus'
import { SITE } from '../lib/site'

const COLS = [
  {
    tag: 'For Individuals',
    title: 'Understand the patterns you live inside.',
    body: 'For people who want to know why they react the way they do, and to practice something new.',
    points: ['Personal growth', 'Relationships', 'Decisions'],
    cta: 'Start with a conversation',
    dark: false,
  },
  {
    tag: 'For Organizations',
    title: 'Help teams see how they see each other.',
    body: 'Experiential programs that bring perception and behavior into the room, where the real work happens.',
    points: ['Leadership', 'Team dynamics', 'Culture', 'L&D programs'],
    cta: 'Design a program together',
    dark: true,
  },
]

export default function Audience() {
  return (
    <section id="work-with-us" className="bg-paper py-28 sm:py-36">
      <div className="container-lab">
        <FocusIn className="mb-16 max-w-2xl">
          <p className="eyebrow mb-5">Who we work with</p>
          <h2 className="font-display text-4xl leading-tight font-light sm:text-5xl">
            Same curiosity, <span className="italic text-indigo">two kinds of rooms.</span>
          </h2>
        </FocusIn>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {COLS.map((c, i) => (
            <FocusIn key={c.tag} delay={0.15 * i}>
              <div
                className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 transition-all duration-700 ease-lens hover:-translate-y-1 sm:p-12 ${
                  c.dark ? 'bg-indigo-deep text-paper' : 'border border-line bg-paper-2'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl transition-transform duration-[1.5s] ease-lens group-hover:scale-125 ${
                    c.dark ? 'bg-clay/30' : 'bg-indigo/15'
                  }`}
                />
                <p className={`relative text-[0.7rem] font-medium tracking-[0.22em] uppercase ${c.dark ? 'text-clay' : 'text-indigo'}`}>
                  {c.tag}
                </p>
                <h3 className="font-display relative mt-6 text-3xl leading-tight font-light sm:text-4xl">{c.title}</h3>
                <p className={`relative mt-4 max-w-md leading-relaxed ${c.dark ? 'text-paper/75' : 'text-ink-soft'}`}>{c.body}</p>
                <ul className="relative mt-8 mb-10 flex flex-wrap gap-2">
                  {c.points.map((p) => (
                    <li
                      key={p}
                      className={`rounded-full px-4 py-2 text-sm ${c.dark ? 'border border-paper/20 text-paper/90' : 'border border-ink/10 bg-paper text-ink'}`}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={SITE.bookingUrl}
                  className={`btn relative mt-auto self-start ${
                    c.dark ? 'bg-paper text-ink hover:bg-clay hover:text-ink' : 'bg-ink text-paper hover:bg-indigo-deep'
                  }`}
                >
                  {c.cta}
                  <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </FocusIn>
          ))}
        </div>
      </div>
    </section>
  )
}
