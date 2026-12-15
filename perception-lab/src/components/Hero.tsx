import type { CSSProperties } from 'react'
import Lens from './Lens'
import { SITE } from '../lib/site'

// The hero's "coming into focus" entrance is pure CSS (see .focus-in in index.css),
// so it starts with the first paint, before any JavaScript has loaded.

export default function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:min-h-[100svh] lg:pt-40">
      {/* soft field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 50% at 80% 30%, rgba(91,95,151,0.10), transparent 70%), radial-gradient(40% 40% at 10% 90%, rgba(201,139,107,0.10), transparent 70%)',
        }}
      />

      <div className="container-lab relative grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-6">
        <div className="relative z-10">
          <p
            className="focus-in eyebrow mb-7 flex items-center gap-3"
            style={{ '--d': '0.1s', '--b': '6px' } as CSSProperties}>
            <span className="h-px w-8 bg-indigo/60" />
            An experiential learning lab
          </p>

          <h1
            className="focus-in font-display text-[3.4rem] leading-[0.95] font-light text-ink sm:text-7xl lg:text-[6.4rem]"
            style={{ '--d': '0.25s', '--b': '14px' } as CSSProperties}
          >
            See yourself
            <br />
            <span className="italic text-indigo">more clearly.</span>
          </h1>

          <p
            className="focus-in mt-8 max-w-md text-lg leading-relaxed text-ink-soft sm:text-xl"
            style={{ '--d': '0.9s', '--b': '8px' } as CSSProperties}>
            We explore how experience shapes perception, and how perception shapes the way you think, relate and respond.
          </p>

          <div
            className="focus-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ '--d': '1.2s', '--b': '6px' } as CSSProperties}>
            <a href="#lab" className="btn-ink group">
              Explore the Lab
              <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-y-0.5">↓</span>
            </a>
            <a href={SITE.bookingUrl} className="btn-ghost">
              Book a Discovery Call
            </a>
          </div>
        </div>

        <div
          className="focus-in relative mx-auto w-[78%] max-w-[300px] sm:max-w-[380px] lg:w-full lg:max-w-[520px]"
          style={{ '--d': '0.1s', '--b': '24px', '--s': '0.92', '--t': '2.4s' } as CSSProperties}
        >
          <Lens />
        </div>
      </div>

      <a
        href="#lab"
        style={{ '--d': '2.2s', '--b': '0px' } as CSSProperties}
        className="focus-in absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-mute lg:flex"
      >
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-mute to-transparent" />
      </a>
    </section>
  )
}
