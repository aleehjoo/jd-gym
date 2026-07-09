import { MapPin, Phone, Facebook } from 'lucide-react'
import Button from '../ui/Button'
import HoursTable from '../ui/HoursTable'
import Reveal from '../ui/Reveal'
import { CONTACT } from '../../lib/site'

const today = () => new Date().toLocaleDateString('en-US', { weekday: 'long' })
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapsQuery)}&output=embed`
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`

export default function Visit() {
  return (
    <section id="visit" className="section py-24">
      <div className="wrap grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <Reveal preset="fade-up">
          <span className="eyebrow">Come Train</span>
          <h2 className="section-title">Drop by any time we&apos;re open</h2>

          <div className="mt-6 grid gap-5">
            <div className="flex items-start gap-4">
              <MapPin size={22} className="mt-1 shrink-0 text-accent-hover" />
              <div>
                <div className="font-head text-head-sm uppercase tracking-head">Location</div>
                <p className="mt-1 leading-[var(--leading-body)] text-mid">
                  {CONTACT.addressLine1}
                  <br />
                  {CONTACT.addressLine2}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone size={22} className="mt-1 shrink-0 text-accent-hover" />
              <div>
                <div className="font-head text-head-sm uppercase tracking-head">Call Us</div>
                <a
                  href={CONTACT.phoneHref}
                  className="font-stat text-stat-sm tracking-stat text-high hover:text-accent-hover"
                >
                  {CONTACT.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" variant="secondary" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
              <Facebook size={18} />
              Message On Facebook
            </Button>
            <Button size="lg" variant="ghost" href={mapLink} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} />
              Get Directions
            </Button>
          </div>

          <div className="mt-8 overflow-hidden rounded-lg border border-border-default">
            <iframe
              title="Map to JD's Muscle Flex Gym"
              src={mapEmbed}
              className="h-[260px] w-full"
              style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg) contrast(0.9)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>

        <Reveal preset="fade-up" delay={0.05} id="hours">
          <div className="mb-4 font-head text-head-md uppercase tracking-head">Weekly Hours</div>
          <HoursTable highlightDay={today()} />
          <p className="mt-4 text-body-sm text-low">
            Holidays can shift these. When in doubt, send a quick message before heading over.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
