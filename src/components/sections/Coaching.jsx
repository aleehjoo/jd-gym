import { Check, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Photo from '../ui/Photo'
import Reveal from '../ui/Reveal'
import { goto } from '../../lib/scroll'
import coaching from '../../assets/img/coaching.jpg'

const POINTS = [
  'A plan built around your body and your goals',
  'Form checks so you train safe from day one',
  'Beginners welcome. No egos, no judgment',
]

export default function Coaching() {
  return (
    <section id="coaching" className="section py-24">
      <div className="wrap grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <Reveal preset="fade-right">
          <Photo
            src={coaching}
            alt="A coach guiding a member through a set"
            ratio="1 / 1"
            className="rounded-lg"
            position="center"
          />
        </Reveal>

        <Reveal preset="fade-left" delay={0.05}>
          <span className="eyebrow">One-On-One Coaching</span>
          <h2 className="section-title">A coach in your corner</h2>
          <p className="lede">
            Train with someone who watches every rep. We build the program around your goals, fix
            your form before it turns into a habit, and keep you going when you want to quit. New to
            lifting? Even better. That is exactly who we coach best.
          </p>
          <ul className="mt-8 grid list-none gap-3 p-0">
            {POINTS.map((t) => (
              <li key={t} className="flex items-center gap-3 text-body-md text-high">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-wash text-accent-hover">
                  <Check size={15} strokeWidth={2.5} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button size="lg" onClick={goto('join')}>
              Start Coaching
              <ArrowRight size={18} />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
