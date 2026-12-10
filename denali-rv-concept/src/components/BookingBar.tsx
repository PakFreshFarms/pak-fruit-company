import { useState } from 'react'
import { CalendarDays, Search, Users } from 'lucide-react'
import { BOOKING_URL } from '../data/site'

const iso = (d: Date) => d.toISOString().slice(0, 10)

export function BookingBar() {
  const today = iso(new Date())
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: pass dates and guests to Webrez once the supported query parameters are confirmed.
    window.open(BOOKING_URL, '_blank', 'noopener')
  }

  const field =
    'flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-4 py-3 transition-colors focus-within:bg-white/70 hover:bg-white/60 md:rounded-full'
  const label = 'block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-forest-700'
  const input = 'w-full bg-transparent text-[0.95rem] font-medium text-forest-950 outline-none'

  return (
    <form
      onSubmit={submit}
      aria-label="Check availability"
      className="grid grid-cols-2 gap-1 rounded-[1.75rem] bg-cream-50/90 p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.55)] ring-1 ring-white/40 backdrop-blur-xl md:flex md:items-center md:rounded-full"
    >
      <label className={field}>
        <CalendarDays className="hidden size-5 shrink-0 text-glacier-600 sm:block" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className={label}>Check in</span>
          <input type="date" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={input} />
        </span>
      </label>
      <span className="hidden h-8 w-px bg-forest-900/10 md:block" aria-hidden="true" />
      <label className={field}>
        <CalendarDays className="hidden size-5 shrink-0 text-glacier-600 sm:block" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className={label}>Check out</span>
          <input type="date" min={checkIn || today} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={input} />
        </span>
      </label>
      <span className="hidden h-8 w-px bg-forest-900/10 md:block" aria-hidden="true" />
      <label className={`${field} col-span-2 md:col-span-1`}>
        <Users className="hidden size-5 shrink-0 text-glacier-600 sm:block" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className={label}>Guests</span>
          <select value={guests} onChange={(e) => setGuests(e.target.value)} className={`${input} cursor-pointer appearance-none`}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
            ))}
          </select>
        </span>
      </label>
      <button type="submit" className="btn-amber col-span-2 mt-1 py-4 md:mt-0 md:px-7">
        <Search className="size-4" aria-hidden="true" />
        Check availability
      </button>
    </form>
  )
}
