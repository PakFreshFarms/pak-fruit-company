import { AnimatePresence, m } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { FocusIn } from './Focus'

type Key = 'body' | 'story' | 'relational'

const QUESTIONS: { q: string; options: { label: string; key: Key }[] }[] = [
  {
    q: 'When something catches you off guard, what happens first?',
    options: [
      { label: 'I feel it in my body before I can name it', key: 'body' },
      { label: 'My mind starts explaining it right away', key: 'story' },
      { label: 'I wonder how the people around me will read it', key: 'relational' },
    ],
  },
  {
    q: 'In a tense conversation, you tend to…',
    options: [
      { label: 'Respond quickly, and reflect later', key: 'body' },
      { label: 'Go quiet and replay it in my head', key: 'story' },
      { label: 'Focus on keeping the connection intact', key: 'relational' },
    ],
  },
  {
    q: 'Looking back at a reaction you wish had gone differently, what stands out?',
    options: [
      { label: 'How fast it all happened', key: 'body' },
      { label: 'The story I told myself about it', key: 'story' },
      { label: 'What I assumed the other person meant', key: 'relational' },
    ],
  },
]

const RESULTS: Record<Key, { title: string; body: string }> = {
  body: {
    title: 'The Swift Responder',
    body: 'Your reactions often arrive before your thoughts do. That speed has likely served you well. Exploring the moment between trigger and response, the heart of Impulse™, could give you more room to choose.',
  },
  story: {
    title: 'The Meaning Maker',
    body: 'You make sense of things through the stories you build around them. Perceptual Intelligence™ looks at how past experience writes those stories, and how to see beyond the first draft.',
  },
  relational: {
    title: 'The Relational Reader',
    body: 'You read the room closely and respond to what you sense in others. Noticing where those readings come from can open up new ways of relating.',
  },
}

const EASE = [0.22, 1, 0.36, 1] as const
const swap = {
  initial: { opacity: 0, filter: 'blur(8px)', y: 10 },
  animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
  exit: { opacity: 0, filter: 'blur(8px)', y: -10 },
  transition: { duration: 0.5, ease: EASE },
}

export default function Quiz() {
  const [answers, setAnswers] = useState<Key[]>([])
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const step = answers.length
  const done = step === QUESTIONS.length

  const result = (() => {
    if (!done) return null
    const tally: Record<Key, number> = { body: 0, story: 0, relational: 0 }
    answers.forEach((a) => tally[a]++)
    // ties resolve toward the first answer given
    const top = (Object.keys(tally) as Key[]).sort((a, b) => tally[b] - tally[a] || answers.indexOf(a) - answers.indexOf(b))[0]
    return RESULTS[top]
  })()

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) setSent(true)
  }

  const reset = () => {
    setAnswers([])
    setEmail('')
    setSent(false)
  }

  return (
    <section className="relative overflow-hidden bg-paper-2 py-28 sm:py-36">
      <div className="container-lab grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <FocusIn>
          <p className="eyebrow mb-5">A small experiment</p>
          <h2 className="font-display text-4xl leading-tight font-light sm:text-5xl">
            What shapes <span className="italic text-indigo">your reactions?</span>
          </h2>
          <p className="mt-6 max-w-sm leading-relaxed text-ink-soft">
            Three quick questions. No right answers, just a first glimpse of the lens you tend to look through.
          </p>
          <p className="mt-6 text-xs text-mute">A playful starting point for reflection, not an assessment.</p>
        </FocusIn>

        <FocusIn delay={0.1}>
          <div className="relative min-h-[27rem] rounded-[2rem] border border-line bg-paper p-7 shadow-[0_40px_80px_-50px_rgba(28,27,34,0.35)] sm:p-10">
            {/* progress */}
            <div className="mb-8 flex items-center gap-2" aria-hidden="true">
              {QUESTIONS.map((_, i) => (
                <span
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors duration-700 ${i < step ? 'bg-indigo' : 'bg-line'}`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {!done ? (
                <m.div key={`q${step}`} {...swap}>
                  <p className="text-xs tracking-[0.2em] text-clay-deep">
                    QUESTION {step + 1} OF {QUESTIONS.length}
                  </p>
                  <h3 className="font-display mt-3 text-2xl leading-snug font-light sm:text-3xl">{QUESTIONS[step].q}</h3>
                  <div className="mt-8 flex flex-col gap-3" role="group" aria-label={QUESTIONS[step].q}>
                    {QUESTIONS[step].options.map((o, i) => (
                      <button
                        key={o.label}
                        type="button"
                        onClick={() => setAnswers((a) => [...a, o.key])}
                        className="group flex items-center gap-4 rounded-2xl border border-line px-5 py-4 text-left transition-all duration-500 ease-lens hover:border-indigo/50 hover:bg-indigo/5 active:scale-[0.99]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-xs text-mute transition-colors duration-500 group-hover:border-indigo group-hover:bg-indigo group-hover:text-paper">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="leading-snug">{o.label}</span>
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button type="button" onClick={() => setAnswers((a) => a.slice(0, -1))} className="mt-6 text-sm text-mute hover:text-ink">
                      ← Back
                    </button>
                  )}
                </m.div>
              ) : (
                <m.div key="result" {...swap} aria-live="polite">
                  <p className="text-xs tracking-[0.2em] text-clay-deep">YOUR FIRST GLIMPSE</p>
                  <h3 className="font-display mt-3 text-3xl font-light italic text-indigo sm:text-4xl">{result!.title}</h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">{result!.body}</p>

                  <div className="mt-8 border-t border-line pt-8">
                    <AnimatePresence mode="wait">
                      {!sent ? (
                        <m.form key="form" {...swap} onSubmit={submit}>
                          <label htmlFor="email" className="font-display text-xl">
                            Get your full pattern profile
                          </label>
                          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                            <input
                              id="email"
                              type="email"
                              required
                              autoComplete="email"
                              placeholder="you@example.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="min-w-0 flex-1 rounded-full border border-line bg-paper-2/60 px-5 py-3.5 text-base outline-none transition-colors placeholder:text-mute/70 focus:border-indigo focus:bg-paper"
                            />
                            <button type="submit" className="btn-ink">
                              Send it to me
                            </button>
                          </div>
                          <p className="mt-3 text-xs text-mute">Concept preview: nothing is sent or stored yet.</p>
                        </m.form>
                      ) : (
                        <m.p key="thanks" {...swap} className="font-display text-xl leading-snug">
                          Thank you. Your full profile will arrive once the Lab opens its doors.
                        </m.p>
                      )}
                    </AnimatePresence>
                    <button type="button" onClick={reset} className="mt-6 text-sm text-mute hover:text-ink">
                      ↺ Start again
                    </button>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </FocusIn>
      </div>
    </section>
  )
}
