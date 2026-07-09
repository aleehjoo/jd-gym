const TONES = {
  open: { bg: 'var(--status-open-wash)', fg: 'var(--status-open)', dot: 'var(--status-open)' },
  closed: { bg: 'var(--status-closed-wash)', fg: 'var(--status-closed)', dot: 'var(--status-closed)' },
  accent: { bg: 'var(--accent-wash)', fg: 'var(--accent-hover)', dot: 'var(--accent)' },
  neutral: { bg: 'var(--bg-elevated)', fg: 'var(--text-mid)', dot: 'var(--text-mid)' },
}

export default function Badge({ tone = 'neutral', dot = false, pulse = false, children }) {
  const t = TONES[tone] || TONES.neutral
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-pill px-3 py-1 font-body font-semibold text-body-xs uppercase tracking-[0.04em]"
      style={{ background: t.bg, color: t.fg }}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          {pulse && (
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ background: t.dot }}
            />
          )}
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: t.dot }} />
        </span>
      )}
      {children}
    </span>
  )
}
