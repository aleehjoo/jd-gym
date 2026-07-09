import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Photo from '../ui/Photo'
import { goto } from '../../lib/scroll'
import { getGymStatus } from '../../lib/hours'
import heroImg from '../../assets/img/hero.jpg'

// staggered entrance just for the hero — the page's one "big" reveal
const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  const status = getGymStatus()
  return (
    <section id="top" className="relative flex min-h-[92vh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <Photo src={heroImg} alt="Training floor at JD's Muscle Flex Gym" fill priority position="center" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,10,11,0.96) 0%, rgba(10,10,11,0.82) 45%, rgba(10,10,11,0.35) 100%)',
          }}
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="wrap relative py-16"
      >
        <div className="max-w-[680px]">
          <motion.div variants={item} className="mb-5 flex items-center gap-3">
            <Badge tone={status.isOpen ? 'open' : 'closed'} dot pulse={status.isOpen}>
              {status.isOpen ? 'Open Now' : 'Closed'}
            </Badge>
            <span className="eyebrow">Tiaong, Quezon</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="m-0 font-display uppercase leading-[var(--leading-display)] tracking-display"
            style={{ fontSize: 'clamp(52px, 9vw, 104px)' }}
          >
            Train hard.
            <br />
            <span className="text-accent">Get strong.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-[48ch] text-body-lg leading-[var(--leading-body)] text-mid"
          >
            A real gym for real work. Full free weights, coaches who actually watch your set, and a
            snack bar to refuel after. First session is on the house.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" onClick={goto('join')}>
              Join Now
              <ArrowRight size={18} />
            </Button>
            <Button size="lg" variant="secondary" onClick={goto('pricing')}>
              See Pricing
            </Button>
          </motion.div>

          <motion.p variants={item} className="mt-5 text-body-sm text-low">
            No sign-up fee. Walk in any day we&apos;re open.
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}
