import { CalendarCheck, Phone } from 'lucide-react'
import { BOOKING_URL, site } from '../data/site'

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/10 bg-cream-50/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a href={site.phoneHref} className="btn-outline py-3 text-[0.95rem]">
          <Phone className="size-4" aria-hidden="true" /> Call
        </a>
        <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn-amber py-3 text-[0.95rem]">
          <CalendarCheck className="size-4" aria-hidden="true" /> Book Now
        </a>
      </div>
    </div>
  )
}
