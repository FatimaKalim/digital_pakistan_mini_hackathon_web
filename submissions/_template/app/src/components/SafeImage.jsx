import { ImageOff } from 'lucide-react'
import { useState } from 'react'

/**
 * Responsive image component with lazy loading and graceful archival fallback.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  aspectRatio,
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`safe-image ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          className={imgClassName}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="safe-image__fallback" role="img" aria-label={alt}>
          <ImageOff size={24} strokeWidth={1.5} aria-hidden="true" />
          <span>{alt || 'Image unavailable'}</span>
        </div>
      )}
    </div>
  )
}
