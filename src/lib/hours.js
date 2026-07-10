import { HOURS } from './site'

// The gym is in Tiaong, Quezon — status must reflect ITS local time (Asia/Manila),
// not the viewer's timezone. Everything here is computed in Manila time.
const TZ = 'Asia/Manila'

// "7 AM" / "10 PM" / "12 PM" -> minutes since midnight
function toMinutes(label) {
  const m = label.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i)
  if (!m) return null
  let h = parseInt(m[1], 10)
  const min = m[2] ? parseInt(m[2], 10) : 0
  const mer = m[3].toUpperCase()
  if (mer === 'PM' && h !== 12) h += 12
  if (mer === 'AM' && h === 12) h = 0
  return h * 60 + min
}

// Split "7 AM – 10 PM" (en dash or hyphen) into { open, close } minutes
function parseRange(range) {
  const [a, b] = range.split(/\s*[–-]\s*/)
  const open = toMinutes(a)
  const close = toMinutes(b)
  if (open == null || close == null) return null
  return { open, close }
}

// Current Manila weekday + minutes-since-midnight, from the viewer's clock.
function nowInManila() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date())
  const get = (t) => parts.find((p) => p.type === t)?.value
  let hour = parseInt(get('hour'), 10)
  if (hour === 24) hour = 0 // some engines emit 24 at midnight
  return { day: get('weekday'), minutes: hour * 60 + parseInt(get('minute'), 10) }
}

function fmt(minutes) {
  let h = Math.floor(minutes / 60)
  const m = minutes % 60
  const mer = h >= 12 ? 'PM' : 'AM'
  h = h % 12
  if (h === 0) h = 12
  return m ? `${h}:${String(m).padStart(2, '0')} ${mer}` : `${h} ${mer}`
}

const DAY_ORDER = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * Live open/closed status for the gym, plus the current weekday so callers can
 * highlight the right row. When closed, rolls forward to the next opening —
 * later today, tomorrow, or a named weekday. Recompute on an interval.
 */
export function getGymStatus(hours = HOURS) {
  const { day, minutes } = nowInManila()
  const rangeFor = (name) => {
    const row = hours.find((h) => h.day === name)
    return row ? parseRange(row.hours) : null
  }

  // open right now?
  const today = rangeFor(day)
  if (today && minutes >= today.open && minutes < today.close) {
    const soon = today.close - minutes <= 60
    return {
      today: day,
      isOpen: true,
      detail: soon ? `Closing at ${fmt(today.close)}` : `Open until ${fmt(today.close)}`,
    }
  }

  // closed — find the next time the doors open, scanning today then ahead
  const todayIdx = DAY_ORDER.indexOf(day)
  for (let offset = 0; offset < 8; offset++) {
    const name = DAY_ORDER[(todayIdx + offset) % 7]
    const range = rangeFor(name)
    if (!range) continue
    if (offset === 0) {
      // only counts if we haven't passed today's opening yet
      if (minutes < range.open) return { today: day, isOpen: false, detail: `Opens ${fmt(range.open)}` }
      continue
    }
    const when = offset === 1 ? 'tomorrow' : name
    return { today: day, isOpen: false, detail: `Opens ${when} ${fmt(range.open)}` }
  }

  return { today: day, isOpen: false, detail: 'Closed' }
}
