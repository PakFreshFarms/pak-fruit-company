import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BedDouble, Users } from 'lucide-react'
import { rooms } from '../data/site'
import { Img } from './Img'

export function RoomSlider() {
  const track = useRef<HTMLUListElement>(null)
  const scroll = (dir: number) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 20), behavior: 'smooth' })
  }

  return (
    <div>
      <div className="mb-6 hidden justify-end gap-2 md:flex">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous rooms" className="grid size-12 place-items-center rounded-full border border-forest-900/15 text-forest-900 transition hover:bg-forest-900 hover:text-cream-50">
          <ArrowLeft className="size-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next rooms" className="grid size-12 place-items-center rounded-full border border-forest-900/15 text-forest-900 transition hover:bg-forest-900 hover:text-cream-50">
          <ArrowRight className="size-5" />
        </button>
      </div>
      <ul
        ref={track}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-mx-10 lg:scroll-px-10 lg:px-10"
        aria-label="Featured motel rooms"
      >
        {rooms.map((room) => (
          <li key={room.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">
            <Link to={`/motel-rooms#${room.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-forest-100">
                <Img
                  name={room.images[0].name}
                  alt={room.images[0].alt}
                  sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 82vw"
                  className="size-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent" aria-hidden="true" />
                {room.badge && (
                  <span className="absolute top-4 left-4 rounded-full bg-cream-50/90 px-3 py-1 text-xs font-semibold text-forest-900 backdrop-blur">{room.badge}</span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream-50">
                  <h3 className="text-2xl font-medium">{room.name}</h3>
                  <p className="mt-1 text-sm text-cream-100/80">{room.summary}</p>
                  <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/20 pt-4">
                    <div className="flex gap-4 text-sm text-cream-100/85">
                      <span className="flex items-center gap-1.5"><Users className="size-4" aria-hidden="true" />{room.guests}<span className="sr-only"> guests</span></span>
                      <span className="flex items-center gap-1.5"><BedDouble className="size-4" aria-hidden="true" />{room.bedCount}<span className="sr-only"> beds</span></span>
                    </div>
                    <p className="text-right">
                      {room.price ? (
                        <>
                          <span className="block text-[0.65rem] tracking-[0.18em] text-cream-100/70 uppercase">from</span>
                          <span className="font-serif text-2xl">${room.price}</span>
                          <span className="text-sm text-cream-100/70">/night</span>
                        </>
                      ) : (
                        <span className="text-sm font-semibold text-amber-300">Check availability</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
