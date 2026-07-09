import { motion } from 'framer-motion'

const SIZES = {
  sm: 'h-9 px-4 text-body-sm',
  md: 'h-11 px-[22px] text-body-md',
  lg: 'h-[52px] px-7 text-head-sm',
}

const VARIANTS = {
  primary:
    'bg-accent text-[var(--text-on-accent)] border-accent hover:bg-accent-hover hover:border-accent-hover',
  secondary:
    'bg-transparent text-high border-border-strong hover:border-mid',
  ghost: 'bg-transparent text-mid border-transparent hover:text-high hover:bg-elevated',
}

const base =
  'inline-flex items-center justify-center gap-2 font-head uppercase tracking-head ' +
  'border rounded-md cursor-pointer select-none whitespace-nowrap ' +
  'transition-colors duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)] disabled:opacity-40 disabled:cursor-not-allowed'

/**
 * Primary CTA button. Renders a real <button> (or <a> when `href` is set) so
 * every call to action is a working, focusable control.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  onClick,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const classes = `${base} ${SIZES[size] || SIZES.md} ${VARIANTS[variant] || VARIANTS.primary} ${className}`
  const Comp = href ? motion.a : motion.button
  const linkProps = href ? { href, target, rel } : { type: 'button', disabled }

  return (
    <Comp
      className={classes}
      onClick={onClick}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.12, ease: [0, 0, 0.2, 1] }}
      {...linkProps}
      {...rest}
    >
      {children}
    </Comp>
  )
}
