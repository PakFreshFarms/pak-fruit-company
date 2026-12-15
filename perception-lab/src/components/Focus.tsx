import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

/** Content that comes into focus as it enters the viewport. */
export function FocusIn({
  children,
  delay = 0,
  className,
  as = 'div',
  y = 14,
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'p' | 'h2' | 'h3' | 'span'
  y?: number
}) {
  const reduce = useReducedMotion()
  const Comp = m[as]
  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, filter: 'blur(8px)', y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: reduce ? 0.3 : 1.1, delay, ease: EASE }}
    >
      {children}
    </Comp>
  )
}

/**
 * A sentence whose words sharpen one by one as you scroll through it,
 * like a lens finding focus. Words wrapped in *asterisks* get the accent.
 */
export function FocusWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')

  if (reduce) {
    return (
      <p ref={ref} className={className}>
        {words.map((w, i) => (
          <Word key={i} raw={w} />
        ))}
      </p>
    )
  }

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text.replace(/\*/g, '')}</span>
      <span aria-hidden="true">
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 2.5 / words.length
        return <ScrollWord key={i} raw={w} progress={scrollYProgress} range={[start, Math.min(end, 1)]} />
      })}
      </span>
    </p>
  )
}

function parse(raw: string) {
  const accent = raw.startsWith('*')
  const clean = raw.replace(/\*/g, '')
  return { accent, clean }
}

function Word({ raw }: { raw: string }) {
  const { accent, clean } = parse(raw)
  return (
    <span className={accent ? 'italic text-indigo' : undefined}>
      {clean}{' '}
    </span>
  )
}

function ScrollWord({
  raw,
  progress,
  range,
}: {
  raw: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const { accent, clean } = parse(raw)
  const opacity = useTransform(progress, range, [0.14, 1])
  const blur = useTransform(progress, range, [6, 0])
  const filter = useTransform(blur, (b) => `blur(${b}px)`)
  return (
    <>
      <m.span style={{ opacity, filter }} className={`inline-block ${accent ? 'italic text-indigo' : ''}`}>
        {clean}
      </m.span>{' '}
    </>
  )
}
