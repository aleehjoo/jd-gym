import { HOURS } from '../../lib/site'

export default function HoursTable({ hours = HOURS, highlightDay }) {
  return (
    <div className="overflow-hidden rounded-lg border border-border-default bg-surface font-body">
      {hours.map((row, i) => {
        const isToday = row.day === highlightDay
        return (
          <div
            key={row.day}
            className="flex items-center justify-between px-5 py-3"
            style={{
              background: isToday ? 'var(--accent-wash)' : 'transparent',
              borderTop: i === 0 ? 'none' : '1px solid var(--border-subtle)',
            }}
          >
            <span
              className={`text-body-md ${isToday ? 'font-semibold text-accent-hover' : 'text-high'}`}
            >
              {row.day}
              {isToday && <span className="ml-2 text-body-xs uppercase tracking-head">Today</span>}
            </span>
            <span
              className={`font-stat text-stat-sm tracking-stat ${isToday ? 'text-accent-hover' : 'text-mid'}`}
            >
              {row.hours}
            </span>
          </div>
        )
      })}
    </div>
  )
}
