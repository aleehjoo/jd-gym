import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Milk } from 'lucide-react'
import Button from '../ui/Button'
import SmoothieCup from '../ui/SmoothieCup'
import Reveal from '../ui/Reveal'
import { FLAVORS } from '../../lib/flavors'
import { CONTACT } from '../../lib/site'

// Realistic studio cutouts, if generated. Missing flavors gracefully fall back
// to the SVG cup, so the section works whether or not the images exist yet.
const IMAGES = import.meta.glob('../../assets/smoothies/*.png', { eager: true, import: 'default' })
const imageFor = (id) => {
  const hit = Object.entries(IMAGES).find(([path]) => path.includes(`/${id}.`))
  return hit ? hit[1] : null
}

const AUTOPLAY_MS = 4600

/* The smoothie visual: realistic cutout when available, else the SVG cup. */
function SmoothieVisual({ flavor, size = 420 }) {
  const img = imageFor(flavor.id)
  if (img) {
    return (
      <img
        src={img}
        alt={`${flavor.name} smoothie`}
        className="h-full w-auto object-contain drop-shadow-2xl"
        style={{ maxHeight: size }}
      />
    )
  }
  return <SmoothieCup flavor={flavor} size={size * 0.62} />
}

/* Floating flecks in the active flavor color — ambient, subtle. */
function Particles({ color, reduce }) {
  const bits = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        size: 4 + ((i * 7) % 10),
        delay: (i % 7) * 0.4,
        dur: 4 + (i % 5),
      })),
    [],
  )
  if (reduce) return null
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{ left: b.left, top: b.top, width: b.size, height: b.size, background: color, opacity: 0.25 }}
          animate={{ y: [0, -22, 0], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

export default function SmoothieShowcase() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const flavor = FLAVORS[active]
  const timer = useRef(null)

  // autoplay carousel, paused on hover/focus or when reduced motion is on
  useEffect(() => {
    if (paused || reduce) return undefined
    timer.current = setInterval(() => setActive((i) => (i + 1) % FLAVORS.length), AUTOPLAY_MS)
    return () => clearInterval(timer.current)
  }, [paused, reduce])

  const select = (i) => {
    setActive(i)
    setPaused(true)
    // resume autoplay a beat after a manual pick
    clearTimeout(timer.current)
  }

  return (
    <section id="snackbar" className="relative overflow-hidden py-24">
      {/* flavor-themed background, crossfading on change */}
      <AnimatePresence>
        <motion.div
          key={flavor.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          style={{
            background: `radial-gradient(120% 90% at 78% 18%, ${flavor.accent}2e 0%, ${flavor.deep}14 38%, transparent 68%)`,
          }}
        />
      </AnimatePresence>

      <div className="wrap relative">
        {/* header */}
        <Reveal preset="fade-up">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">The Snack Bar</span>
              <h2
                className="section-title mb-0"
                style={{ fontSize: 'clamp(34px, 6vw, 64px)' }}
              >
                Refuel after you lift
              </h2>
              <p className="lede mt-3 flex items-center gap-2">
                <Milk size={18} className="shrink-0 text-accent-hover" />
                Real fruit, non-fat milk base. Five flavors, one price.
              </p>
            </div>
            <div className="flex items-end gap-1 font-stat leading-none">
              <span className="text-stat-md text-mid">₱</span>
              <span className="text-[clamp(56px,10vw,104px)] text-high">150</span>
            </div>
          </div>
        </Reveal>

        {/* stage */}
        <div
          className="relative mt-10 grid grid-cols-1 items-center gap-8 lg:mt-6 lg:grid-cols-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* left: text that swaps per flavor */}
          <div className="order-2 lg:order-1">
            <div className="mb-4 flex items-center gap-3 font-stat text-stat-sm text-low">
              <span className="text-accent-hover">{String(active + 1).padStart(2, '0')}</span>
              <span className="h-px w-8 bg-border-strong" />
              <span>{String(FLAVORS.length).padStart(2, '0')}</span>
            </div>

            <div className="min-h-[132px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={flavor.id}
                  initial={reduce ? false : { opacity: 0, y: 18, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3
                    className="font-display uppercase leading-[0.95] tracking-display text-high"
                    style={{ fontSize: 'clamp(34px, 5vw, 56px)' }}
                  >
                    {flavor.name}
                  </h3>
                  <p className="mt-2 text-body-lg text-mid">{flavor.note}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ingredient chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              <AnimatePresence mode="popLayout">
                {flavor.ingredients.map((ing, i) => (
                  <motion.span
                    key={`${flavor.id}-${ing}`}
                    initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.3, delay: reduce ? 0 : i * 0.06 }}
                    className="rounded-pill border px-3 py-1.5 text-body-sm text-high"
                    style={{ borderColor: `${flavor.accent}66`, background: `${flavor.accent}14` }}
                  >
                    {ing}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-8">
              <Button size="lg" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer">
                Order At The Bar
                <ArrowRight size={18} />
              </Button>
            </div>
          </div>

          {/* right: the smoothie, with a flavor halo + reflection */}
          <div className="relative order-1 flex h-[440px] items-center justify-center lg:order-2 lg:h-[520px]">
            <Particles color={flavor.accent} reduce={reduce} />

            {/* glowing halo behind the cup */}
            <AnimatePresence>
              <motion.div
                key={`halo-${flavor.id}`}
                className="absolute left-1/2 top-1/2 -z-0 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl lg:h-[380px] lg:w-[380px]"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.5, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.9 }}
                style={{ background: `radial-gradient(circle, ${flavor.accent} 0%, transparent 70%)` }}
              />
            </AnimatePresence>

            <AnimatePresence mode="popLayout">
              <motion.div
                key={flavor.id}
                className="relative z-10 flex h-full items-center"
                initial={reduce ? false : { opacity: 0, y: 40, scale: 0.9, rotate: -4 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -30, scale: 0.92, rotate: 4 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, -12, 0] }}
                  transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-full items-center"
                >
                  <SmoothieVisual flavor={flavor} size={reduce ? 380 : 460} />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* flavor selector */}
        <div className="mt-10 grid grid-cols-5 gap-2 sm:gap-4">
          {FLAVORS.map((f, i) => {
            const isActive = i === active
            const img = imageFor(f.id)
            return (
              <button
                key={f.id}
                onClick={() => select(i)}
                aria-label={`Show ${f.name}`}
                aria-pressed={isActive}
                className="group flex flex-col items-center gap-2 rounded-lg p-2 transition-colors"
              >
                <span
                  className="relative grid aspect-square w-full place-items-center overflow-hidden rounded-lg border transition-all duration-300"
                  style={{
                    borderColor: isActive ? f.accent : 'var(--border-default)',
                    background: isActive ? `${f.accent}1f` : 'var(--bg-surface)',
                    boxShadow: isActive ? `0 0 0 1px ${f.accent}, 0 8px 24px ${f.accent}44` : 'none',
                    transform: isActive ? 'translateY(-4px)' : 'none',
                  }}
                >
                  {img ? (
                    <img src={img} alt="" className="h-full w-full object-contain p-1" />
                  ) : (
                    <SmoothieCup flavor={f} size={46} index={i} />
                  )}
                </span>
                <span
                  className={`text-center text-body-xs font-semibold leading-tight ${
                    isActive ? 'text-high' : 'text-low'
                  }`}
                >
                  {f.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
