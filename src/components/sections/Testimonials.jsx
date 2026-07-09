import { Star, ArrowRight } from 'lucide-react'
import TestimonialCard from '../ui/TestimonialCard'
import GoogleG from '../ui/GoogleG'
import Reveal, { StaggerGroup, StaggerItem } from '../ui/Reveal'
import { REVIEWS, RATING, CONTACT } from '../../lib/site'

const mapsReviews = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`

export default function Testimonials() {
  return (
    <section id="reviews" className="section bg-surface py-24">
      <div className="wrap">
        <Reveal preset="fade-up">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Google Reviews</span>
              <h2 className="section-title mb-0">What members say</h2>
            </div>
            {/* aggregate rating summary */}
            <div className="flex items-center gap-3 rounded-lg border border-border-default bg-base px-4 py-3">
              <GoogleG size={22} />
              <div className="leading-none">
                <div className="flex items-center gap-2">
                  <span className="font-stat text-stat-sm leading-none text-high">{RATING.score.toFixed(1)}</span>
                  <span className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} className="text-accent" fill="var(--accent)" />
                    ))}
                  </span>
                </div>
                <div className="mt-1 text-body-xs uppercase tracking-[0.06em] text-low">
                  {RATING.count}+ reviews
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 items-stretch gap-5 md:grid-cols-3" stagger={0.1}>
          {REVIEWS.map((r) => (
            <StaggerItem key={r.author} preset="fade-up" className="h-full">
              <TestimonialCard quote={r.quote} author={r.author} rating={r.rating} when={r.when} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal preset="fade-up" className="mt-8">
          <a
            href={mapsReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-head text-body-md uppercase tracking-head text-mid transition-colors hover:text-high"
          >
            Read every review on Google
            <ArrowRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
