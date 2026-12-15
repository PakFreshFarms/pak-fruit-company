import Lens from './Lens'
import { FocusIn } from './Focus'
import { SITE } from '../lib/site'

export default function FinalCta() {
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent('Discovery Call')}`
  return (
    <section id="book" className="relative overflow-hidden bg-ink py-32 text-paper sm:py-44">
      <div className="absolute top-1/2 left-1/2 w-[720px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25" aria-hidden="true">
        <Lens minimal />
      </div>
      <div className="absolute inset-0 bg-ink/40" aria-hidden="true" />
      <div className="container-lab relative text-center">
        <FocusIn>
          <h2 className="font-display mx-auto max-w-3xl text-5xl leading-[1.02] font-light sm:text-7xl lg:text-8xl">
            Ready to see <span className="italic text-clay">differently?</span>
          </h2>
        </FocusIn>
        <FocusIn delay={0.15}>
          <p className="mx-auto mt-8 max-w-md text-lg leading-relaxed text-paper/70">
            A relaxed first conversation to explore what you are curious about, and whether the Lab is the right place for it.
          </p>
        </FocusIn>
        <FocusIn delay={0.3}>
          <a href={mail} className="btn mt-12 bg-paper text-ink hover:-translate-y-0.5 hover:bg-clay">
            Book a Discovery Call
            <span aria-hidden="true">→</span>
          </a>
        </FocusIn>
      </div>
    </section>
  )
}
