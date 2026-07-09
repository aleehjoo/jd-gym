export default function Card({ elevated = false, padded = true, className = '', style, children, ...rest }) {
  return (
    <div
      className={[
        elevated ? 'bg-elevated' : 'bg-surface',
        'border border-border-default rounded-lg shadow-sm',
        padded ? 'p-6' : '',
        className,
      ].join(' ')}
      style={style}
      {...rest}
    >
      {children}
    </div>
  )
}
