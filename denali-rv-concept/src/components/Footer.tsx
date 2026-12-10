import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { BOOKING_URL, nav, site } from '../data/site'
import { FacebookIcon, InstagramIcon, TripadvisorIcon } from './SocialIcons'

export function Footer() {
  return (
    <footer className="grain bg-forest-950 text-cream-100/75">
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-4">
          <img src="/images/logo.webp" alt={`${site.name} logo`} width={300} height={205} loading="lazy" className="h-20 w-auto" />
          <p className="mt-6 max-w-xs leading-relaxed">
            Locally owned and family operated since {site.established}. A quiet basecamp at the foot of Mount Healy, about 7 miles north of the Denali National Park entrance.
          </p>
          <div className="mt-6 flex gap-3">
            {[
              { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
              { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
              { href: site.social.tripadvisor, label: 'TripAdvisor', Icon: TripadvisorIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-cream-100/15 text-cream-50 transition hover:border-amber-400 hover:text-amber-300"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <h2 className="eyebrow font-sans text-cream-50">Explore</h2>
          <ul className="mt-5 space-y-3">
            <li><Link to="/" className="link-underline hover:text-cream-50">Home</Link></li>
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline hover:text-cream-50">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow font-sans text-cream-50">Plan your stay</h2>
          <ul className="mt-5 space-y-3">
            <li><a href={BOOKING_URL} target="_blank" rel="noopener" className="link-underline hover:text-cream-50">Book online</a></li>
            <li><Link to="/rv-park#park-map" className="link-underline hover:text-cream-50">Park map</Link></li>
            <li><Link to="/rv-park#guidelines" className="link-underline hover:text-cream-50">Park guidelines</Link></li>
            <li><Link to="/faq" className="link-underline hover:text-cream-50">Questions &amp; answers</Link></li>
            <li><a href={site.social.tripadvisor} target="_blank" rel="noopener" className="link-underline hover:text-cream-50">Read our reviews</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow font-sans text-cream-50">Find us</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
              <a href={site.mapsLink} target="_blank" rel="noopener" className="hover:text-cream-50">
                {site.address}<br />{site.city}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>
                <a href={site.phoneHref} className="hover:text-cream-50">{site.phone}</a>
                <span className="block text-sm text-cream-100/50">{site.phoneNote}</span>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-amber-400" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:text-cream-50">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream-100/10">
        <div className="container-x flex flex-col gap-2 py-6 text-sm text-cream-100/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>Mile 245.1 Parks Highway · Healy, Alaska</p>
        </div>
      </div>
    </footer>
  )
}
