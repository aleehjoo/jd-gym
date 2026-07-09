import { Facebook, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Photo from '../ui/Photo'
import Reveal from '../ui/Reveal'
import { goto } from '../../lib/scroll'
import { CONTACT } from '../../lib/site'
import ctaImg from '../../assets/img/cta.jpg'

export default function FinalCTA() {
  return (
    <section id="join" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Photo src={ctaImg} alt="Member training hard on the gym floor" fill position="center" />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(37,8,9,0.72), rgba(10,10,11,0.94))' }}
        />
      </div>

      <Reveal preset="fade-up" className="wrap relative py-24 text-center">
        <h2
          className="m-0 font-display uppercase leading-[var(--leading-display)] tracking-display"
          style={{ fontSize: 'clamp(44px, 7vw, 84px)' }}
        >
          Your first session
          <br />
          is <span className="text-accent">free</span>
        </h2>
        <p className="lede mx-auto mt-6 text-center">
          Come see the place. Bring your shoes and we&apos;ll take care of the rest.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" onClick={goto('visit')}>
            Plan Your Visit
            <ArrowRight size={18} />
          </Button>
          <Button size="lg" variant="secondary" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
            <Facebook size={18} />
            Message Us
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
