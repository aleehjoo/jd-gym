import { Star } from 'lucide-react'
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

export default function TestimonialCard({ quote, author, rating = 5, when }) {
  return (
    <figure className="flex h-full flex-col gap-3 rounded-lg border border-border-default bg-surface p-6 font-body">
      <div className="flex items-center justify-between">
        <Stars rating={rating} />
        <GoogleG size={18} />
      </div>
      <blockquote className="m-0 flex-1 text-body-md leading-[var(--leading-body)] text-high">
        “{quote}”
      </blockquote>
      <figcaption className="mt-2 flex items-center gap-3">
        <Avatar name={author} size={40} />
        <div className="leading-tight">
          <div className="text-body-sm font-semibold text-high">{author}</div>
          <div className="text-body-xs uppercase tracking-[0.06em] text-low">
            {when ? `${when} · ` : ''}Google review
          </div>
        </div>
      </figcaption>
    </figure>
  )
}
