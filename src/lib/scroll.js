// Smooth-scroll to a section id, accounting for the sticky header height.
export function scrollToId(id, offset = 72) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top: y, behavior: 'smooth' })
}

export const goto = (id) => (e) => {
  if (e) e.preventDefault()
  scrollToId(id)
}
