import { useState } from 'react'

/**
 * Real image with a graceful loading state. Fills its container (cover) or
 * respects an explicit aspect ratio. Replaces the design's dashed placeholders.
 */
export default function Photo({ src, alt, ratio, fill = false, className = '', imgClassName = '', position = 'center', priority = false }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div
      className={`relative overflow-hidden bg-elevated ${className}`}
      style={fill ? { position: 'absolute', inset: 0 } : ratio ? { aspectRatio: ratio } : undefined}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        style={{ objectPosition: position }}
      />
      {/* subtle grain/vignette to seat photos into the dark UI */}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
    </div>
  )
}
