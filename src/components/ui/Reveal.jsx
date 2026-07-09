import { motion, useReducedMotion } from 'framer-motion'

// A small library of entrance animations. Sections pick different ones so the
// page never feels like the same fade repeated a dozen times.
const PRESETS = {
  'fade-up': { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } },
  'fade-down': { hidden: { opacity: 0, y: -20 }, show: { opacity: 1, y: 0 } },
  'fade-left': { hidden: { opacity: 0, x: 32 }, show: { opacity: 1, x: 0 } },
  'fade-right': { hidden: { opacity: 0, x: -32 }, show: { opacity: 1, x: 0 } },
  rise: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  pop: { hidden: { opacity: 0, scale: 0.94 }, show: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: 'blur(6px)' }, show: { opacity: 1, filter: 'blur(0px)' } },
}

/**
 * Reveal on scroll, once. Pass `preset` to choose the motion and `delay` to
 * stagger. Honors prefers-reduced-motion by rendering static.
 */
export default function Reveal({
  preset = 'fade-up',
  delay = 0,
  duration = 0.5,
  as = 'div',
  className,
  style,
  amount = 0.3,
  children,
  ...rest
}) {
  const reduce = useReducedMotion()
  const variants = PRESETS[preset] || PRESETS['fade-up']
  const MotionTag = motion[as] || motion.div

  if (reduce) {
    const Tag = as
    return (
      <Tag className={className} style={style} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={variants}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

// Container + item pair for staggered grids (cards flowing in one after another).
export function StaggerGroup({ className, style, stagger = 0.08, amount = 0.2, children }) {
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ preset = 'fade-up', duration = 0.5, className, style, children }) {
  const variants = PRESETS[preset] || PRESETS['fade-up']
  return (
    <motion.div
      className={className}
      style={style}
      variants={variants}
      transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
