import { useEffect, useState } from 'react'
import { HOURS } from '../../lib/site'
import { getGymStatus } from '../../lib/hours'

export default function HoursTable({ hours = HOURS }) {
  // Live status, refreshed each minute so "today" and open/closed stay correct
  // even if the page is left open across a day or hour boundary.
  const [status, setStatus] = useState(() => getGymStatus(hours))
  useEffect(() => {
    const t = setInterval(() => setStatus(getGymStatus(hours)), 60_000)
    return () => clearInterval(t)
  }, [hours])

  return (
    <div className="overflow-hidden rounded-lg border border-border-default bg-base font-body">
      {/* status banner */}
      <div className="flex items-center justify-between gap-3 border-b border-border-default bg-surface px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            {status.isOpen && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-open opacity-70" />
            )}
            <span
              className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ background: status.isOpen ? 'var(--status-open)' : 'var(--text-low)' }}
            />
          </span>
          <span
            className="font-head text-head-sm uppercase tracking-head"
            style={{ color: status.isOpen ? 'var(--status-open)' : 'var(--text-mid)' }}
          >
            {status.isOpen ? 'Open now' : 'Closed'}
          </span>
        </div>
        <span className="text-body-sm text-mid">{status.detail}</span>
      </div>

      {/* day rows */}
      <ul className="m-0 list-none p-0">
        {hours.map((row) => {
          const isToday = row.day === status.today
          return (
            <li
              key={row.day}
              className="flex items-center justify-between px-5 py-3"
              style={{
                background: isToday ? 'var(--bg-elevated)' : 'transparent',
                borderLeft: `3px solid ${isToday ? 'var(--accent)' : 'transparent'}`,
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <span className="flex items-center gap-2">
                <span className={`text-body-md ${isToday ? 'font-semibold text-high' : 'text-mid'}`}>
                  {row.day}
                </span>
                {isToday && (
                  <span className="rounded-sm bg-accent px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--text-on-accent)]">
                    Today
                  </span>
                )}
              </span>
              <span
                className={`font-stat text-stat-sm tracking-stat ${isToday ? 'text-high' : 'text-mid'}`}
              >
                {row.hours}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
