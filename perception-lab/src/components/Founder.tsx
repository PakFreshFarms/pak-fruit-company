import type { ReactNode } from 'react'
import { FocusIn } from './Focus'
import { SITE } from '../lib/site'

function Placeholder({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-clay/15 px-1 text-ink-soft decoration-clay/60 [box-decoration-break:clone]">{children}</mark>
}

export default function Founder() {
  return (
    <section id="about" className="bg-paper py-28 sm:py-36">
      <div className="container-lab grid items-center gap-14 md:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <FocusIn>
          <figure className="relative mx-auto w-full max-w-[340px]">
            {/* arch frame, echoing the lens */}
            <div className="absolute -inset-3 rounded-t-full border border-indigo/25" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-paper-2">
              <picture>
                <source srcSet="/founder.webp" type="image/webp" />
                <img
                  src="/founder.jpg"
                  alt={`${SITE.founderName}, founder of the Perception & Behavior Lab`}
                  width={400}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-[50%_30%] transition-transform duration-[1.6s] ease-lens hover:scale-[1.03]"
                />
              </picture>
            </div>
            <span className="absolute top-[12%] -right-2 h-12 w-12 rounded-full bg-clay/80 mix-blend-multiply" aria-hidden="true" />
            <figcaption className="mt-6 text-center text-xs tracking-[0.2em] text-mute uppercase">Founder</figcaption>
          </figure>
        </FocusIn>

        <div>
          <FocusIn>
            <p className="eyebrow mb-5">About the founder</p>
            <h2 className="font-display text-4xl leading-tight font-light sm:text-6xl">{SITE.founderName}</h2>
          </FocusIn>

          <FocusIn delay={0.1}>
            <div className="mt-8 rounded-2xl border border-dashed border-clay/50 p-6 sm:p-8">
              <p className="mb-4 inline-flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.2em] text-clay-deep uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" /> Placeholder bio
              </p>
              <p className="font-display text-xl leading-relaxed font-light sm:text-2xl">
                <Placeholder>[Founder name]</Placeholder> founded the Lab to{' '}
                <Placeholder>[share the personal story behind the Lab: what she noticed, what she wanted to change, and who it is for]</Placeholder>.
              </p>
              <p className="mt-5 leading-relaxed text-ink-soft">
                <Placeholder>[Background, training and areas of practice, written in her own words.]</Placeholder>
              </p>
            </div>
          </FocusIn>

          <FocusIn delay={0.2}>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 text-sm font-medium">
              <LinkedInIcon className="h-5 w-5 text-indigo" />
              <span className="link-underline">Connect on LinkedIn</span>
            </a>
          </FocusIn>
        </div>
      </div>
    </section>
  )
}

export function LinkedInIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
