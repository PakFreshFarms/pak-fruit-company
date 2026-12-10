import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Img } from './Img'

type Props = {
  image: string
  alt: string
  eyebrow: string
  title: React.ReactNode
  intro?: React.ReactNode
  children?: React.ReactNode
  position?: string
}

export function PageHero({ image, alt, eyebrow, title, intro, children, position = 'center' }: Props) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  return (
    <section ref={ref} className="relative isolate flex min-h-[72svh] items-end overflow-hidden bg-forest-950 pt-36 pb-14 sm:pb-20 lg:min-h-[78vh]">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Img
          name={image}
          alt={alt}
          priority
          className="animate-kenburns size-full object-cover"
          style={{ objectPosition: position }}
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-forest-950/30" aria-hidden="true" />
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="eyebrow text-amber-300">{eyebrow}</p>
          <h1 className="mt-4 text-[2.6rem] leading-[1.02] font-medium text-cream-50 sm:text-6xl lg:text-7xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/85">{intro}</p>}
          {children}
        </motion.div>
      </div>
    </section>
  )
}
