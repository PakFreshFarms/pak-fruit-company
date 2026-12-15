import { AnimatePresence, m } from 'framer-motion'
import { useState } from 'react'
import { FocusIn } from './Focus'

const ITEMS = [
  { name: 'Neuroscience', line: 'How the brain filters, predicts and learns from everything we experience.' },
  { name: 'Psychology', line: 'The patterns of thought and emotion that shape how we interpret the world.' },
  { name: 'Emotional Intelligence', line: 'Recognizing what we feel, and using it wisely in how we relate to others.' },
  { name: 'Movement', line: 'The body as a way in: noticing, shifting and practicing new responses physically.' },
  { name: 'Experiential Learning', line: 'Learning by doing, so insight is lived rather than only understood.' },
]

const R = 40 // orbit radius, in % of the box
const pos = ITEMS.map((_, i) => {
  const a = (-90 + i * 72) * (Math.PI / 180)
  return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a) }
})

export default function Disciplines() {
  const [active, setActive] = useState(0)
  const item = ITEMS[active]

  return (
    <section className="relative overflow-hidden bg-ink py-28 text-paper sm:py-36">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(50% 60% at 30% 50%, rgba(91,95,151,0.28), transparent 70%)' }}
      />
      <div className="container-lab relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        {/* orbit */}
        <FocusIn className="order-2 lg:order-1">
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <g className="orbit-spin">
                <circle cx="50" cy="50" r={R} fill="none" stroke="#F6F3EE" strokeOpacity="0.14" strokeWidth="0.2" strokeDasharray="0.6 1.6" />
              </g>
              <circle cx="50" cy="50" r={R * 0.55} fill="none" stroke="#F6F3EE" strokeOpacity="0.08" strokeWidth="0.2" />
              <polygon
                points={pos.map((p) => `${p.x},${p.y}`).join(' ')}
                fill="none"
                stroke="#F6F3EE"
                strokeOpacity="0.1"
                strokeWidth="0.2"
              />
              {pos.map((p, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={p.x}
                  y2={p.y}
                  stroke={i === active ? '#C98B6B' : '#F6F3EE'}
                  strokeOpacity={i === active ? 0.9 : 0.12}
                  strokeWidth={i === active ? 0.35 : 0.2}
                  style={{ transition: 'all 0.7s cubic-bezier(0.22,1,0.36,1)' }}
                />
              ))}
            </svg>

            {/* core */}
            <div className="absolute top-1/2 left-1/2 flex h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-paper/15 bg-gradient-to-br from-indigo/50 to-ink text-center shadow-[0_0_80px_-10px_rgba(91,95,151,0.7)]">
              <span className="font-display px-2 text-sm leading-tight italic sm:text-lg">Perception</span>
            </div>

            {/* nodes */}
            {ITEMS.map((it, i) => {
              const on = i === active
              const p = pos[i]
              const labelBelow = p.y > 50
              return (
                <button
                  key={it.name}
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <span
                    className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 ease-lens sm:h-14 sm:w-14 ${
                      on ? 'scale-110 border-clay bg-clay text-ink' : 'border-paper/25 bg-ink text-paper/70 group-hover:border-paper/60'
                    }`}
                  >
                    {on && <span className="absolute inset-0 animate-ping rounded-full bg-clay/30 motion-reduce:hidden" />}
                    <span className="relative text-[0.7rem] font-medium tracking-wider">0{i + 1}</span>
                  </span>
                  <span
                    className={`absolute w-28 text-center text-[0.72rem] leading-tight transition-colors duration-500 sm:w-36 sm:text-sm ${
                      labelBelow ? 'top-full mt-2' : 'bottom-full mb-2'
                    } ${on ? 'text-paper' : 'text-paper/55 group-hover:text-paper/90'}`}
                  >
                    {it.name}
                  </span>
                </button>
              )
            })}
          </div>
        </FocusIn>

        {/* copy */}
        <div className="order-1 lg:order-2">
          <FocusIn>
            <p className="mb-5 text-[0.7rem] font-medium tracking-[0.22em] text-clay uppercase">What we bring together</p>
            <h2 className="font-display text-4xl leading-tight font-light sm:text-5xl">
              Five disciplines, <span className="italic text-clay">one question:</span> how do we come to see what we see?
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-paper/65">
              The Lab sits where science meets lived experience. Hover or tap a point on the orbit.
            </p>
          </FocusIn>

          <div className="mt-10 min-h-[9.5rem] border-t border-paper/15 pt-8" aria-live="polite">
            <AnimatePresence mode="wait">
              <m.div
                key={item.name}
                initial={{ opacity: 0, filter: 'blur(6px)', y: 6 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(6px)', y: -6 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="text-xs tracking-[0.2em] text-paper/45">0{active + 1} / 05</p>
                <h3 className="font-display mt-2 text-3xl font-light">{item.name}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-paper/75">{item.line}</p>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
