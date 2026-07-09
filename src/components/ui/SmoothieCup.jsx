import { motion, useReducedMotion } from 'framer-motion'
import { FLAVORS } from '../../lib/flavors'

/**
 * A protein-smoothie to-go cup drawn entirely in SVG on a transparent canvas
 * (no raster asset, no background fill) so it composes anywhere, scales to any
 * size, and animates. Pass a flavor id or a flavor object.
 *
 * The cup is a clear tapered tumbler with a domed lid and bendy straw; the
 * liquid is a vertical flavor gradient with a lighter surface and a few bubbles
 * that drift up. Idle motion is deliberately gentle and staggered per cup.
 */

// interior clip path — everything liquid stays inside this
const INTERIOR = 'M28 52 L92 52 L83 150 Q82.5 153 79 153 L41 153 Q37.5 153 37 150 Z'
// glass body outline
const BODY = 'M24 48 L96 48 L85 152 Q84 157 78 157 L42 157 Q36 157 35 152 Z'

function Garnish({ kind, color }) {
  // small flavor hint sitting on the back rim, drawn simply
  switch (kind) {
    case 'strawberry':
      return (
        <g transform="translate(72 44)">
          <path d="M0 8 C-6 8 -9 3 -8 -1 C-7 -5 -3 -6 0 -3 C3 -6 7 -5 8 -1 C9 3 6 8 0 8 Z" fill="#E8547C" />
          <path d="M-4 -4 L0 -8 L4 -4 Z" fill="#3E9B4F" />
        </g>
      )
    case 'mango':
      return (
        <g transform="translate(72 42)">
          <rect x="-6" y="-6" width="12" height="12" rx="2.5" transform="rotate(12)" fill="#F5B942" />
        </g>
      )
    case 'peanut':
      return (
        <g transform="translate(72 43)">
          <path d="M-7 0 C-7 -4 -3 -4 -1 -2 C1 -4 7 -4 7 1 C7 5 1 5 -1 3 C-3 5 -7 4 -7 0 Z" fill="#C99A6C" stroke="#8B5E3C" strokeWidth="1" />
        </g>
      )
    case 'bean':
      return (
        <g transform="translate(72 42)">
          <ellipse cx="0" cy="0" rx="6" ry="8.5" transform="rotate(20)" fill="#432F20" />
          <path d="M-1.5 -6 Q1.5 0 -1.5 6" stroke="#B98B6C" strokeWidth="1.2" fill="none" transform="rotate(20)" />
        </g>
      )
    case 'banana':
      return (
        <g transform="translate(72 44)">
          <circle cx="0" cy="0" r="7" fill="#F3E8C8" stroke="#C7AE6E" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="1.4" fill="#C7AE6E" />
        </g>
      )
    default:
      return null
  }
}

export default function SmoothieCup({ flavor = 'strawberry-flex', size = 96, showLabel = false, index = 0 }) {
  const reduce = useReducedMotion()
  const f = typeof flavor === 'string' ? FLAVORS.find((x) => x.id === flavor) : flavor
  if (!f) return null

  const gradId = `sm-grad-${f.id}`
  const surfId = `sm-surf-${f.id}`
  const clipId = `sm-clip-${f.id}`

  // three bubbles, each with its own resting position and timing
  const bubbles = [
    { cx: 48, r: 3.2, delay: 0.0, dur: 3.4 },
    { cx: 64, r: 2.3, delay: 1.1, dur: 3.9 },
    { cx: 57, r: 2.7, delay: 2.0, dur: 4.3 },
  ]

  return (
    <div className="inline-flex flex-col items-center gap-2 font-body">
      <motion.svg
        width={size}
        height={size * 1.4}
        viewBox="0 0 120 168"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`${f.name} protein smoothie`}
        initial={false}
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
        whileHover={{ scale: 1.05 }}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={f.top} />
            <stop offset="55%" stopColor={f.mid} />
            <stop offset="100%" stopColor={f.deep} />
          </linearGradient>
          <linearGradient id={surfId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={f.top} />
            <stop offset="100%" stopColor={f.mid} />
          </linearGradient>
          <clipPath id={clipId}>
            <path d={INTERIOR} />
          </clipPath>
        </defs>

        {/* garnish sits behind the glass rim */}
        <Garnish kind={f.garnish} color={f.deep} />

        {/* liquid, clipped to the cup interior */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="20" y="60" width="80" height="100" fill={`url(#${gradId})`} />
          {/* surface */}
          <ellipse cx="60" cy="60" rx="31" ry="4.5" fill={`url(#${surfId})`} />
          <ellipse cx="60" cy="59" rx="31" ry="4.5" fill="#ffffff" opacity="0.18" />
          {/* left glass shine */}
          <path d="M33 66 L39 66 L34 148 L29 148 Z" fill="#ffffff" opacity="0.10" />
          {/* bubbles rising */}
          {bubbles.map((b, i) =>
            reduce ? (
              <circle key={i} cx={b.cx} cy={72 + i * 8} r={b.r} fill="#ffffff" opacity="0.35" />
            ) : (
              <motion.circle
                key={i}
                cx={b.cx}
                r={b.r}
                fill="#ffffff"
                initial={{ cy: 96, opacity: 0 }}
                animate={{ cy: [96, 66], opacity: [0, 0.5, 0] }}
                transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: b.delay + index * 0.3 }}
              />
            )
          )}
        </g>

        {/* glass body outline */}
        <path d={BODY} fill="#ffffff" fillOpacity="0.04" stroke="var(--border-strong)" strokeWidth="2" />
        {/* rim */}
        <path d="M22 48 H98" stroke="var(--border-strong)" strokeWidth="2" strokeLinecap="round" />

        {/* domed lid */}
        <path d="M28 40 Q28 22 60 22 Q92 22 92 40 Z" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
        <rect x="22" y="40" width="76" height="8" rx="2" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />

        {/* bendy straw */}
        <path
          d="M60 40 L61 20 Q61 13 68 12 L80 11"
          stroke={f.straw}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M60 40 L61 20 Q61 13 68 12 L80 11"
          stroke="#ffffff"
          strokeOpacity="0.25"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </motion.svg>

      {showLabel && (
        <div className="text-center">
          <div className="text-body-sm font-semibold text-high">{f.name}</div>
          <div className="text-body-xs text-low">{f.note}</div>
        </div>
      )}
    </div>
  )
}
