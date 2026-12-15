import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'
import { NAV, SITE } from '../lib/site'

export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-baseline gap-1 font-display leading-none ${className}`}>
      <span className="text-[1.15rem] sm:text-[1.25rem]">
        Perception <span className="italic text-indigo transition-colors duration-500 group-hover:text-clay">&amp;</span> Behavior Lab
      </span>
      <sup className="text-[0.55rem] font-sans tracking-normal text-mute">™</sup>
    </a>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-lens ${
        scrolled || open ? 'bg-paper/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(28,27,34,0.06)]' : 'bg-transparent'
      }`}
    >
      <nav className="container-lab flex h-16 items-center justify-between sm:h-20" aria-label="Main">
        <Wordmark />

        <div className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="link-underline text-sm text-ink-soft transition-colors hover:text-ink">
              {n.label}
            </a>
          ))}
          <a href={SITE.bookingUrl} className="btn-ink !px-5 !py-2.5">
            Book a Discovery Call
          </a>
        </div>

        <button
          type="button"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute h-px w-6 bg-ink transition-transform duration-500 ease-lens ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
          <span className={`absolute h-px w-6 bg-ink transition-transform duration-500 ease-lens ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            key="menu"
            initial={{ opacity: 0, filter: 'blur(6px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, filter: 'blur(6px)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="container-lab h-[calc(100svh-4rem)] pb-10 pt-6 md:hidden"
          >
            <ul className="flex flex-col">
              {NAV.map((n, i) => (
                <m.li
                  key={n.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5 }}
                  className="border-b border-line"
                >
                  <a href={n.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-5 font-display text-3xl">
                    {n.label}
                    <span className="text-base text-mute">0{i + 1}</span>
                  </a>
                </m.li>
              ))}
            </ul>
            <a href={SITE.bookingUrl} onClick={() => setOpen(false)} className="btn-ink mt-10 w-full">
              Book a Discovery Call
            </a>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
