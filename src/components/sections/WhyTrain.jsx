import { Dumbbell, Clock, HandHelping, CupSoda } from 'lucide-react'
import Card from '../ui/Card'
import Photo from '../ui/Photo'
import Reveal, { StaggerGroup, StaggerItem } from '../ui/Reveal'
import freeWeights from '../../assets/img/free-weights.jpg'
import openHours from '../../assets/img/open-hours.jpg'
import coachingCard from '../../assets/img/coaching-card.jpg'
import smoothie from '../../assets/img/smoothie.jpg'

const HIGHLIGHTS = [
  {
    icon: Dumbbell,
    img: freeWeights,
    alt: 'Rows of dumbbells on the gym floor',
    title: 'Full Free Weights',
    body: 'Racks, benches, and plates for every lift. No waiting around for a machine.',
  },
  {
    icon: Clock,
    img: openHours,
    alt: 'Cardio and weights floor by tall windows',
    title: 'Open Early, Late',
    body: 'In before work or after a long shift. Doors stay open till 10 PM, six days a week.',
  },
  {
    icon: HandHelping,
    img: coachingCard,
    alt: 'Member training under focus',
    title: 'Hands-On Coaching',
    body: 'Someone watches your form and pushes you the reps that actually count.',
  },
  {
    icon: CupSoda,
    img: smoothie,
    alt: 'Protein smoothies at the snack bar',
    title: 'Refuel On Site',
    body: 'Protein smoothies at the snack bar the moment you rack the last set.',
  },
]

export default function WhyTrain() {
  return (
    <section id="why" className="section bg-surface py-24">
      <div className="wrap">
        <Reveal preset="fade-up">
          <span className="eyebrow">Why Train Here</span>
          <h2 className="section-title">Built for people who show up</h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h) => {
            const Icon = h.icon
            return (
              <StaggerItem key={h.title} preset="fade-up">
                <Card padded={false} className="group h-full overflow-hidden">
                  <div className="relative">
                    <Photo src={h.img} alt={h.alt} ratio="4 / 3" imgClassName="transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-md bg-base/80 text-accent-hover backdrop-blur">
                      <Icon size={18} />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 font-head text-head-md uppercase tracking-head">{h.title}</h3>
                    <p className="m-0 text-body-md leading-[var(--leading-body)] text-mid">{h.body}</p>
                  </div>
                </Card>
              </StaggerItem>
            )
          })}
        </StaggerGroup>
      </div>
    </section>
  )
}
