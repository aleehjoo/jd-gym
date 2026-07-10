import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Milk, ChevronLeft, ChevronRight } from 'lucide-react'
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

const N = FLAVORS.length
const AUTOPLAY_MS = 4600
const wrap = (i) => (i + N) % N

/* The smoothie visual: realistic cutout when available, else the SVG cup. */
function SmoothieVisual({ flavor, max }) {
  const img = imageFor(flavor.id)
  if (img) {
    return (
      <img
        src={img}
        alt={`${flavor.name} smoothie`}
        draggable={false}
        className="h-full w-auto select-none object-contain drop-shadow-2xl"
        style={{ maxHeight: max }}
      />
    )
  }
  return <SmoothieCup flavor={flavor} size={max * 0.6} />
}

/* Floating flecks in the active flavor color — ambient, subtle. */
function Particles({ color, reduce }) {
  const bits = useMemo(
    () =>
      Array.from({ length: 12 }).map((_, i) => ({
        left: `${(i * 37) % 100}%`,
        top: `${(i * 53) % 100}%`,
        size: 4 + ((i * 7) % 9),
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
          style={{ left: b.left, top: b.top, width: b.size, height: b.size, background: color, opacity: 0.22 }}
          animate={{ y: [0, -22, 0], opacity: [0.1, 0.36, 0.1] }}
          transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}

// directional entrance/exit for the smoothie — slide + rotate + scale + blur
const cupVariants = {
  enter: (dir) => ({ x: dir >= 0 ? 160 : -160, rotate: dir >= 0 ? 12 : -12, scale: 0.78, opacity: 0, filter: 'blur(10px)' }),
  center: { x: 0, rotate: 0, scale: 1, opacity: 1, filter: 'blur(0px)' },
  exit: (dir) => ({ x: dir >= 0 ? -160 : 160, rotate: dir >= 0 ? -12 : 12, scale: 0.78, opacity: 0, filter: 'blur(10px)' }),
}

export default function SmoothieShowcase() {
  const reduce = useReducedMotion()
  const [[active, direction], setState] = useState([0, 0])
  const [paused, setPaused] = useState(false)
  const resumeRef = useRef(null)
  const flavor = FLAVORS[active]

  const paginate = (dir) => setState(([i]) => [wrap(i + dir), dir])
  const goTo = (i) => setState(([cur]) => [i, i >= cur ? 1 : -1])

  // pause autoplay briefly after a manual interaction, then resume
  const nudge = () => {
    setPaused(true)
    clearTimeout(resumeRef.current)
    resumeRef.current = setTimeout(() => setPaused(false), 7000)
  }

  // autoplay; restarts after every change so a manual pick gets a full beat
  useEffect(() => {
    if (paused || reduce) return undefined
    const t = setTimeout(() => setState(([i]) => [wrap(i + 1), 1]), AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [active, paused, reduce])

  useEffect(() => () => clearTimeout(resumeRef.current), [])

  const spring = { type: 'spring', stiffness: 320, damping: 30 }
  const cupTransition = reduce
    ? { duration: 0.2 }
    : { x: spring, rotate: spring, scale: { duration: 0.45 }, opacity: { duration: 0.3 }, filter: { duration: 0.3 } }

  return (
    <section id="snackbar" className="relative overflow-hidden py-20 sm:py-24">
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
            background: `radial-gradient(120% 90% at 78% 18%, ${flavor.accent}30 0%, ${flavor.deep}16 38%, transparent 68%)`,
          }}
        />
      </AnimatePresence>

      <div className="wrap relative">
        {/* header */}
        <Reveal preset="fade-up">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">The Snack Bar</span>
              <h2 className="section-title mb-0" style={{ fontSize: 'clamp(30px, 6vw, 60px)' }}>
                Refuel after you lift
              </h2>
              <p className="lede mt-3 flex items-center gap-2">
                <Milk size={18} className="shrink-0 text-accent-hover" />
                Real fruit, non-fat milk base. Five flavors, one price.
              </p>
            </div>
            <div className="flex items-end gap-1 font-stat leading-none">
              <span className="text-stat-md text-mid">₱</span>
              <span className="text-[clamp(48px,10vw,96px)] text-high">150</span>
            </div>
          </div>
        </Reveal>

        {/* stage */}
        <div
          className="relative mt-8 grid grid-cols-1 items-center gap-6 lg:mt-4 lg:grid-cols-2 lg:gap-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* visual + inline controls (first on mobile, right on desktop) */}
          <div className="order-1 lg:order-2">
            <div className="relative flex h-[320px] items-center justify-center sm:h-[420px] lg:h-[500px]">
              <Particles color={flavor.accent} reduce={reduce} />

              {/* glowing halo */}
              <AnimatePresence>
                <motion.div
                  key={`halo-${flavor.id}`}
                  className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[340px] sm:w-[340px]"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 0.5, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.9 }}
                  style={{ background: `radial-gradient(circle, ${flavor.accent} 0%, transparent 70%)` }}
                />
              </AnimatePresence>

              {/* the smoothie — swipeable, directional transition */}
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={flavor.id}
                  className="absolute inset-0 z-10 flex cursor-grab items-center justify-center active:cursor-grabbing"
                  custom={direction}
                  variants={cupVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={cupTransition}
                  drag={reduce ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, { offset, velocity }) => {
                    const power = offset.x + velocity.x * 0.25
                    if (power < -70) {
                      nudge()
                      paginate(1)
                    } else if (power > 70) {
                      nudge()
                      paginate(-1)
                    }
                  }}
                >
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -12, 0] }}
                    transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-full items-center"
                  >
                    <SmoothieVisual flavor={flavor} max={reduce ? 340 : 440} />
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* prev / next arrows, right on the stage */}
              <button
                type="button"
                aria-label="Previous flavor"
                onClick={() => {
                  nudge()
                  paginate(-1)
                }}
                className="absolute left-0 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-base/70 text-high backdrop-blur transition-colors hover:border-accent hover:text-accent-hover sm:left-1"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next flavor"
                onClick={() => {
                  nudge()
                  paginate(1)
                }}
                className="absolute right-0 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border-strong bg-base/70 text-high backdrop-blur transition-colors hover:border-accent hover:text-accent-hover sm:right-1"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            {/* dots */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {FLAVORS.map((f, i) => (
                <button
                  key={f.id}
                  aria-label={`Go to ${f.name}`}
                  aria-current={i === active}
                  onClick={() => {
                    nudge()
                    goTo(i)
                  }}
                  className="h-2.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? 26 : 10,
                    background: i === active ? f.accent : 'var(--border-strong)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* info (second on mobile, left on desktop) */}
          <div className="order-2 lg:order-1">
            <div className="mb-3 flex items-center gap-3 font-stat text-stat-sm text-low">
              <span className="text-accent-hover">{String(active + 1).padStart(2, '0')}</span>
              <span className="h-px w-8 bg-border-strong" />
              <span>{String(N).padStart(2, '0')}</span>
            </div>

            <div className="min-h-[110px] sm:min-h-[128px]">
              {/* keyed remount (no blocking exit) so rapid nav stays snappy */}
              <motion.div
                key={flavor.id}
                initial={reduce ? false : { opacity: 0, x: direction >= 0 ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3
                  className="font-display uppercase leading-[0.95] tracking-display text-high"
                  style={{ fontSize: 'clamp(30px, 5vw, 52px)' }}
                >
                  {flavor.name}
                </h3>
                <p className="mt-2 text-body-lg text-mid">{flavor.note}</p>
              </motion.div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <AnimatePresence mode="popLayout">
                {flavor.ingredients.map((ing, i) => (
                  <motion.span
                    key={`${flavor.id}-${ing}`}
                    initial={reduce ? false : { opacity: 0, scale: 0.85, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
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
        </div>

        {/* thumbnail selector — richer on wider screens, hidden on phones (dots + swipe cover it) */}
        <div className="mt-10 hidden grid-cols-5 gap-3 sm:grid lg:gap-4">
          {FLAVORS.map((f, i) => {
            const isActive = i === active
            const img = imageFor(f.id)
            return (
              <button
                key={f.id}
                onClick={() => {
                  nudge()
                  goTo(i)
                }}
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
