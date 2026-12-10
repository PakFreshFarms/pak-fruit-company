import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, Phone, Send, Snowflake } from 'lucide-react'
import { site } from '../data/site'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { FacebookIcon, InstagramIcon, TripadvisorIcon } from '../components/SocialIcons'

const input =
  'mt-2 w-full rounded-2xl border border-forest-900/15 bg-cream-50 px-4 py-3.5 text-forest-950 outline-none transition placeholder:text-ink/35 focus:border-glacier-500 focus:ring-4 focus:ring-glacier-200/50'
const label = 'block text-sm font-semibold text-forest-900'

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageHero
        image="view-valley"
        alt="Green valley and mountains near Healy, Alaska"
        eyebrow="Contact"
        title="We'd love to hear from you"
        intro="Questions about sites, rooms or tours? Send us a note or give us a call."
      />

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Form (UI only) */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-[2rem] bg-cream-100 p-6 sm:p-10">
              <h2 className="text-3xl text-forest-900">Send us a message</h2>
              <p className="mt-2 text-ink/65">Tell us a little about your trip and we will get back to you.</p>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="thanks"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-10 flex flex-col items-center rounded-3xl bg-cream-50 px-6 py-14 text-center"
                    role="status"
                  >
                    <CheckCircle2 className="size-12 text-forest-600" aria-hidden="true" />
                    <h3 className="mt-5 text-2xl text-forest-900">Thank you!</h3>
                    <p className="mt-2 max-w-sm text-ink/70">This is a design preview, so nothing was sent. On the live site your message would go straight to our inbox.</p>
                    <button type="button" onClick={() => setSent(false)} className="btn-outline mt-6">Send another</button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={(e) => {
                      e.preventDefault()
                      setSent(true)
                    }}
                    className="mt-8 grid gap-5 sm:grid-cols-2"
                  >
                    <label className={label}>
                      Your name
                      <input required name="name" autoComplete="name" className={input} placeholder="Jane Smith" />
                    </label>
                    <label className={label}>
                      Email
                      <input required type="email" name="email" autoComplete="email" className={input} placeholder="you@example.com" />
                    </label>
                    <label className={label}>
                      Phone <span className="font-normal text-ink/50">(optional)</span>
                      <input type="tel" name="phone" autoComplete="tel" className={input} placeholder="(555) 123 4567" />
                    </label>
                    <label className={label}>
                      I'm asking about
                      <select name="topic" className={`${input} cursor-pointer`} defaultValue="RV site">
                        <option>RV site</option>
                        <option>Motel room</option>
                        <option>Tours & activities</option>
                        <option>Group booking</option>
                        <option>Something else</option>
                      </select>
                    </label>
                    <label className={label}>
                      Arrival date <span className="font-normal text-ink/50">(optional)</span>
                      <input type="date" name="arrival" className={input} />
                    </label>
                    <label className={label}>
                      Departure date <span className="font-normal text-ink/50">(optional)</span>
                      <input type="date" name="departure" className={input} />
                    </label>
                    <label className={`${label} sm:col-span-2`}>
                      Message
                      <textarea required name="message" rows={5} className={`${input} resize-y`} placeholder="Tell us about your trip, your rig length or anything else we can help with." />
                    </label>
                    <div className="sm:col-span-2">
                      <button type="submit" className="btn-amber w-full sm:w-auto sm:px-10">
                        <Send className="size-4" aria-hidden="true" /> Send message
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Details */}
          <div className="space-y-5 lg:col-span-5">
            <Reveal delay={0.05} className="rounded-[2rem] bg-forest-900 p-8 text-cream-100 sm:p-10">
              <ul className="space-y-7">
                <li className="flex gap-4">
                  <Phone className="mt-1 size-5 shrink-0 text-amber-300" aria-hidden="true" />
                  <span>
                    <span className="eyebrow block text-cream-100/55">Call us</span>
                    <a href={site.phoneHref} className="mt-1 block font-serif text-2xl text-cream-50 hover:underline">{site.phone}</a>
                    <span className="text-sm text-cream-100/60">{site.phoneNote}</span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Mail className="mt-1 size-5 shrink-0 text-amber-300" aria-hidden="true" />
                  <span>
                    <span className="eyebrow block text-cream-100/55">Email</span>
                    <a href={`mailto:${site.email}`} className="mt-1 block text-lg break-all text-cream-50 hover:underline">{site.email}</a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <MapPin className="mt-1 size-5 shrink-0 text-amber-300" aria-hidden="true" />
                  <span>
                    <span className="eyebrow block text-cream-100/55">Visit</span>
                    <a href={site.mapsLink} target="_blank" rel="noopener" className="mt-1 block text-lg text-cream-50 hover:underline">
                      {site.address}<br />{site.city}
                    </a>
                  </span>
                </li>
              </ul>
              <div className="mt-8 flex gap-3 border-t border-cream-100/10 pt-7">
                <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid size-11 place-items-center rounded-full border border-cream-100/15 text-cream-50 transition hover:border-amber-400 hover:text-amber-300"><FacebookIcon /></a>
                <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-cream-100/15 text-cream-50 transition hover:border-amber-400 hover:text-amber-300"><InstagramIcon /></a>
                <a href={site.social.tripadvisor} target="_blank" rel="noopener" aria-label="TripAdvisor" className="grid size-11 place-items-center rounded-full border border-cream-100/15 text-cream-50 transition hover:border-amber-400 hover:text-amber-300"><TripadvisorIcon /></a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="flex gap-4 rounded-[2rem] bg-glacier-50 p-7 ring-1 ring-glacier-200">
              <Snowflake className="mt-1 size-6 shrink-0 text-glacier-600" aria-hidden="true" />
              <div>
                <h2 className="text-xl text-forest-900">Planning next summer? Email us anytime.</h2>
                <p className="mt-2 leading-relaxed text-ink/70">Our phone line is staffed May to September. In the off-season, email is the best way to reach us.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32" aria-label="Map">
        <div className="container-x">
          <Reveal className="h-[420px] overflow-hidden rounded-[2rem] bg-forest-100 ring-1 ring-forest-900/10 lg:h-[520px]">
            <iframe
              title="Map showing Denali RV Park & Motel on the Parks Highway in Healy, Alaska"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full border-0 grayscale-[35%]"
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
