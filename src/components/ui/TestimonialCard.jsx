import { Star, BadgeCheck, Quote } from 'lucide-react'
import Avatar from './Avatar'
import GoogleG from './GoogleG'

function Stars({ rating = 5 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          strokeWidth={1.5}
          className="text-accent"
          fill={i < rating ? 'var(--accent)' : 'none'}
        />
      ))}
    </div>
  )
}

export default function TestimonialCard({ quote, author, rating = 5, featured = false }) {
  return (
    <figure
      className={[
        'group relative flex h-full flex-col rounded-lg border bg-surface font-body transition-all duration-200',
        'hover:-translate-y-1 hover:border-border-strong hover:shadow-lg',
        featured ? 'gap-4 p-8 border-accent/40' : 'gap-3 p-6 border-border-default',
      ].join(' ')}
      style={featured ? { background: 'linear-gradient(180deg, var(--accent-wash), var(--bg-surface) 60%)' } : undefined}
    >
      {/* oversized decorative quote mark */}
      <Quote
        size={featured ? 56 : 40}
        className="absolute right-5 top-5 text-accent/15 transition-colors group-hover:text-accent/25"
        fill="currentColor"
        strokeWidth={0}
      />

      <div className="flex items-center justify-between">
        <Stars rating={rating} />
        <GoogleG size={featured ? 22 : 18} />
      </div>

      <blockquote
        className={`relative z-10 m-0 flex-1 text-high ${
          featured
            ? 'text-head-sm leading-snug min-[420px]:text-head-md'
            : 'text-body-md leading-[var(--leading-body)]'
        }`}
      >
        {quote}
      </blockquote>

      <figcaption className="mt-2 flex items-center gap-3">
        <Avatar name={author} size={featured ? 46 : 40} />
        <div className="leading-tight">
          <div className="flex items-center gap-1.5 text-body-sm font-semibold text-high">
            {author}
            <BadgeCheck size={15} className="text-[#4285F4]" aria-label="Verified" />
          </div>
          <div className="text-body-xs uppercase tracking-[0.06em] text-low">Verified · Google</div>
        </div>
      </figcaption>
    </figure>
  )
}
