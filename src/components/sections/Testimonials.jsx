import { Star, ArrowRight } from 'lucide-react'
import TestimonialCard from '../ui/TestimonialCard'
import GoogleG from '../ui/GoogleG'
import Button from '../ui/Button'
import Reveal, { StaggerGroup, StaggerItem } from '../ui/Reveal'
import { REVIEWS, RATING, CONTACT } from '../../lib/site'

const mapsReviews = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`

const featured = REVIEWS.find((r) => r.featured) || REVIEWS[0]
const rest = REVIEWS.filter((r) => r !== featured)

function RatingBanner() {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border-default bg-base p-6 min-[560px]:flex-row min-[560px]:items-center min-[560px]:gap-6">
      <div className="flex items-center gap-4">
        <GoogleG size={40} />
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-stat text-stat-lg leading-none text-high">{RATING.score.toFixed(1)}</span>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} className="text-accent" fill="var(--accent)" />
              ))}
            </div>
          </div>
          <div className="mt-1 text-body-sm text-mid">
            Rated by <span className="font-semibold text-high">{RATING.count}+</span> members on Google
          </div>
        </div>
      </div>
      <div className="min-[560px]:ml-auto">
        <Button variant="secondary" href={mapsReviews} target="_blank" rel="noopener noreferrer">
          Read all on Google
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="reviews" className="section bg-surface py-24">
      <div className="wrap">
        <Reveal preset="fade-up">
          <span className="eyebrow">Google Reviews</span>
          <h2 className="section-title">Real members, real talk</h2>
        </Reveal>

        <Reveal preset="fade-up" delay={0.05} className="mt-6">
          <RatingBanner />
        </Reveal>

        {/* bento: featured review large on the left, two short ones stacked right */}
        <StaggerGroup className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3" stagger={0.1}>
          <StaggerItem preset="fade-up" className="lg:col-span-2">
            <TestimonialCard quote={featured.quote} author={featured.author} rating={featured.rating} featured />
          </StaggerItem>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {rest.map((r) => (
              <StaggerItem key={r.author} preset="fade-up" className="h-full">
                <TestimonialCard quote={r.quote} author={r.author} rating={r.rating} />
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </section>
  )
}
