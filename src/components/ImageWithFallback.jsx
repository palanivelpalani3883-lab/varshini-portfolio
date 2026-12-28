import { useState } from 'react'

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  fallback,
  ...props
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
        {fallback}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={props.loading}
      onError={() => setFailed(true)}
    />
  )
}
