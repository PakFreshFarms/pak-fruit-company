import { FocusIn, FocusWords } from './Focus'

export default function Idea() {
  return (
    <section id="lab" className="relative bg-paper py-28 sm:py-40">
      <div className="container-lab">
        <FocusIn className="eyebrow mb-10 flex items-center gap-3">
          <span className="h-px w-8 bg-indigo/60" />
          The idea behind the Lab
        </FocusIn>
        <FocusWords
          text="We don't convince people into awareness. We create *experiences* where they can *discover* it for themselves."
          className="font-display max-w-5xl text-[2.25rem] leading-[1.12] font-light sm:text-6xl lg:text-[4.6rem]"
        />
        <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-[1fr_1fr_1fr]">
          <FocusIn className="lg:col-start-2">
            <p className="leading-relaxed text-ink-soft">
              The Perception &amp; Behavior Lab™ explores how our experiences shape perception, and how perception shapes the way
              we think, relate and respond.
            </p>
          </FocusIn>
          <FocusIn delay={0.12}>
            <p className="leading-relaxed text-ink-soft">
              We create environments where people see themselves more clearly, act on new awareness and build lasting change
              through experience.
            </p>
          </FocusIn>
        </div>
      </div>
    </section>
  )
}
