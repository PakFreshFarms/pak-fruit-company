import { NAV, SITE } from '../lib/site'
import { Wordmark } from './Nav'
import { LinkedInIcon } from './Founder'

export default function Footer() {
  return (
    <footer className="bg-paper pt-20 pb-10">
      <div className="container-lab">
        <div className="flex flex-col gap-12 border-b border-line pb-14 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">An experiential learning lab for seeing yourself more clearly.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 text-sm">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="link-underline self-start text-ink-soft hover:text-ink">
                {n.label}
              </a>
            ))}
          </nav>
          <div className="text-sm">
            <a href={`mailto:${SITE.email}`} className="link-underline text-ink">
              {SITE.email}
            </a>
            <p className="mt-1 text-xs text-clay-deep">Placeholder email</p>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-all duration-500 hover:border-indigo hover:bg-indigo hover:text-paper"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-8 text-xs text-mute sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Perception &amp; Behavior Lab™. All rights reserved.</p>
          <p>Concept designed by HF Designs</p>
        </div>
      </div>
    </footer>
  )
}
