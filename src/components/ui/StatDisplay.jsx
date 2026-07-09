const SIZES = {
  sm: 'text-stat-sm',
  md: 'text-stat-md',
  lg: 'text-stat-lg',
  xl: 'text-stat-xl',
}

export default function StatDisplay({ value, prefix, suffix, label, size = 'md', tone = 'high', className = '' }) {
  return (
    <div className={`inline-flex flex-col items-start font-body ${className}`}>
      <div
        className={`flex items-baseline gap-1 font-stat tracking-stat leading-[var(--leading-stat)] ${SIZES[size] || SIZES.md} ${
          tone === 'accent' ? 'text-accent-hover' : 'text-high'
        }`}
      >
        {prefix && <span className="text-[0.5em]">{prefix}</span>}
        <span>{value}</span>
        {suffix && <span className="text-[0.4em] text-mid">{suffix}</span>}
      </div>
      {label && (
        <div className="mt-0.5 text-body-sm uppercase tracking-[0.06em] text-mid">{label}</div>
      )}
    </div>
  )
}
