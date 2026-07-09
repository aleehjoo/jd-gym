// Google renders a colored circle with the reviewer's initial when a profile
// photo isn't set. We do the same, deterministically, so avatars are honest
// (no invented faces for real, named people) and stable across reloads.
const PALETTE = [
  '#DB4437', // red
  '#E8710A', // orange
  '#F4B400', // amber
  '#0F9D58', // green
  '#00897B', // teal
  '#4285F4', // blue
  '#3F51B5', // indigo
  '#9334E6', // purple
  '#D81B60', // pink
]

function colorFor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return PALETTE[Math.abs(hash) % PALETTE.length]
}

export default function Avatar({ name = '', size = 44 }) {
  const initial = (name.trim()[0] || '?').toUpperCase()
  const bg = colorFor(name)
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full font-head text-white"
      style={{ width: size, height: size, background: bg, fontSize: size * 0.44, letterSpacing: '0.02em' }}
    >
      {initial}
    </span>
  )
}
