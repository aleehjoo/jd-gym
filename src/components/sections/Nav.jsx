import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Menu, X } from 'lucide-react'
import Button from '../ui/Button'
import { NAV_LINKS } from '../../lib/site'
import { goto, scrollToId } from '../../lib/scroll'
import logo from '../../assets/img/logo.png'

function Wordmark() {
  return (
    <a
      href="#top"
      onClick={goto('top')}
      aria-label="JD's Muscle Flex Gym — home"
      className="flex shrink-0 items-center gap-2.5 text-high"
    >
      <img src={logo} alt="JD's Muscle Flex Gym" className="h-12 w-12 object-contain" />
      <span className="font-display text-[22px] leading-none tracking-[0.02em] min-[420px]:text-[26px]">
        <span className="text-accent">JD&apos;S</span> MUSCLE FLEX
      </span>
    </a>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const jump = (id) => () => {
    setOpen(false)
    // let the menu close before scrolling so offsets are correct
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header
      className="sticky top-0 z-50 transition-colors duration-200"
      style={{
        background: scrolled ? 'rgba(10,10,11,0.92)' : 'transparent',
        borderBottom: `1px solid ${scrolled ? 'var(--border-subtle)' : 'transparent'}`,
        backdropFilter: scrolled ? 'saturate(140%) blur(6px)' : 'none',
      }}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Wordmark />

        {/* desktop links */}
        <nav className="hidden items-center gap-6 min-[860px]:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={goto(l.id)}
              className="font-head text-body-md uppercase tracking-head text-mid transition-colors duration-[120ms] hover:text-high"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <a
            href="#hours"
            onClick={goto('hours')}
            className="hidden items-center gap-1.5 font-head text-body-md uppercase tracking-head text-high transition-colors hover:text-accent-hover min-[520px]:flex"
          >
            <Clock size={16} className="text-accent-hover" />
            <span>Hours</span>
          </a>
          <div className="hidden min-[860px]:block">
            <Button size="md" onClick={jump('join')}>
              Join Now
            </Button>
          </div>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-md border border-border-strong text-high min-[860px]:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="min-[860px]:hidden"
            style={{ background: 'rgba(10,10,11,0.98)', borderBottom: '1px solid var(--border-subtle)' }}
          >
            <div className="wrap flex flex-col gap-1 py-4">
              {[...NAV_LINKS, { id: 'hours', label: 'Hours' }].map((l) => (
                <button
                  key={l.id}
                  onClick={jump(l.id)}
                  className="rounded-md px-2 py-3 text-left font-head text-head-sm uppercase tracking-head text-mid hover:bg-elevated hover:text-high"
                >
                  {l.label}
                </button>
              ))}
              <div className="mt-2">
                <Button size="lg" onClick={jump('join')} className="w-full">
                  Join Now
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
