import { useState } from 'react'
import fallbackImage from '../assets/image-fallback.svg'
import { getPhotoSrcSet, getPhotoUrl } from '../utils/images'

// A photo in a fixed 3:4 frame, so the page never jumps while images load.
// It shows a skeleton first, and a simple drawing if the photo cannot load.
//   sizes  how wide the image is on screen, so the browser picks a good file
//   zoom   a point like "50% 30%" to enlarge, used for close-up views
function ProductImage({ photo, alt, sizes, zoom, isPriority = false, className = '' }) {
  const [status, setStatus] = useState('loading')

  return (
    <div className={`relative aspect-[3/4] overflow-hidden bg-mist ${className}`}>
      {status === 'loading' && <div className="skeleton absolute inset-0" />}
      <img
        src={status === 'error' ? fallbackImage : getPhotoUrl(photo, 640)}
        srcSet={status === 'error' ? undefined : getPhotoSrcSet(photo)}
        sizes={sizes}
        alt={alt}
        width="640"
        height="853"
        loading={isPriority ? 'eager' : 'lazy'}
        fetchPriority={isPriority ? 'high' : undefined}
        onLoad={() => setStatus((current) => (current === 'error' ? current : 'loaded'))}
        onError={() => setStatus('error')}
        style={zoom && { transform: 'scale(2.1)', transformOrigin: zoom }}
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  )
}

export default ProductImage
