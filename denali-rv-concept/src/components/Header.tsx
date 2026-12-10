import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X, ArrowUpRight } from 'lucide-react'
import { BOOKING_URL, nav, site } from '../data/site'
import { ConceptBanner } from './ConceptBanner'
import { FacebookIcon, InstagramIcon, TripadvisorIcon } from './SocialIcons'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [banner, setBanner] = useState(() => sessionStorage.getItem('concept-banner') !== 'hidden')
  const { pathname } = useLocation()
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = bannerRef.current
    const set = () => document.documentElement.style.setProperty('--banner-h', `${el?.offsetHeight ?? 0}px`)
    set()
    if (!el) return
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [banner])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        {banner && (
          <div ref={bannerRef}>
          <ConceptBanner
            onClose={() => {
              sessionStorage.setItem('concept-banner', 'hidden')
              setBanner(false)
            }}
          />
          </div>
        )}
        <header
          className={`transition-all duration-500 ${
            solid
              ? 'bg-cream-50/90 shadow-[0_1px_0_rgba(20,41,31,0.08),0_12px_30px_-18px_rgba(20,41,31,0.35)] backdrop-blur-xl'
              : 'bg-gradient-to-b from-black/45 to-transparent'
          }`}
        >
          <div className={`container-x flex items-center justify-between gap-4 transition-all duration-500 ${solid ? 'h-16 lg:h-[4.5rem]' : 'h-20 lg:h-24'}`}>
            <Link to="/" className="shrink-0" aria-label={`${site.name}, home`}>
              <img
                src="/images/logo.webp"
                alt={`${site.name} logo`}
                width={300}
                height={205}
                className={`w-auto drop-shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-500 ${solid ? 'h-11 lg:h-12' : 'h-14 lg:h-[4.25rem]'}`}
              />
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-7 xl:gap-9">
                {nav.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `link-underline text-[0.92rem] font-medium transition-colors ${
                          solid ? 'text-forest-900 hover:text-forest-700' : 'text-white/90 hover:text-white'
                        } ${isActive ? 'after:origin-left after:scale-x-100' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={site.phoneHref}
                className={`hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition-colors sm:flex ${
                  solid ? 'text-forest-900 hover:bg-forest-900/5' : 'text-white hover:bg-white/10'
                }`}
              >
                <Phone className="size-4" aria-hidden="true" />
                <span>{site.phone}</span>
              </a>
              <a
                href={site.phoneHref}
                aria-label={`Call ${site.phone}`}
                className={`grid size-10 place-items-center rounded-full sm:hidden ${solid ? 'text-forest-900' : 'text-white'}`}
              >
                <Phone className="size-[1.1rem]" />
              </a>
              <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber px-4 py-2.5 text-sm sm:px-5">
                Book Now
              </a>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className={`grid size-10 place-items-center rounded-full lg:hidden ${solid ? 'text-forest-900 hover:bg-forest-900/5' : 'text-white hover:bg-white/10'}`}
              >
                {open ? <X className="size-6" /> : <Menu className="size-6" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream-50 pt-32 pb-28 lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x">
              <ul className="divide-y divide-forest-900/10 border-y border-forest-900/10">
                {[{ to: '/', label: 'Home' }, ...nav].map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 font-serif text-[1.65rem] ${isActive ? 'text-amber-700' : 'text-forest-900'}`
                      }
                    >
                      {item.label}
                      <ArrowUpRight className="size-5 opacity-40" aria-hidden="true" />
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 space-y-1 text-ink/75">
                <a href={site.phoneHref} className="block text-lg font-semibold text-forest-900">{site.phone}</a>
                <p className="text-sm">{site.phoneNote}</p>
                <a href={`mailto:${site.email}`} className="block pt-2">{site.email}</a>
              </div>
              <div className="mt-6 flex gap-3 text-forest-900">
                <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid size-11 place-items-center rounded-full border border-forest-900/15"><FacebookIcon /></a>
                <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-forest-900/15"><InstagramIcon /></a>
                <a href={site.social.tripadvisor} target="_blank" rel="noopener" aria-label="TripAdvisor" className="grid size-11 place-items-center rounded-full border border-forest-900/15"><TripadvisorIcon /></a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
