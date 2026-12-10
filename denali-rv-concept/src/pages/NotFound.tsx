import { Link } from 'react-router-dom'
import { Img } from '../components/Img'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-forest-950 pt-32 text-center">
      <Img name="wild-valley" alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-40" />
      <div className="container-x">
        <p className="eyebrow text-amber-300">Off the trail</p>
        <h1 className="mt-4 text-5xl text-cream-50 sm:text-7xl">This path doesn't go anywhere.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-cream-100/80">Let's get you back to camp.</p>
        <Link to="/" className="btn-amber mt-8">Back to home</Link>
      </div>
    </section>
  )
}
