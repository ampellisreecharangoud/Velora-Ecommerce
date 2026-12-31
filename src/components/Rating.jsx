import { Star } from 'lucide-react'

// Ratings are sample data, so the label says so.
function Rating({ value, showLabel = false }) {
  return (
    <p className="flex items-center gap-1 text-sm">
      <Star size={15} aria-hidden="true" className="fill-accent text-accent" />
      <span className="font-semibold text-ink">
        <span className="sr-only">Sample rating </span>
        {value.toFixed(1)}
      </span>
      {showLabel && <span className="text-muted">out of 5 (sample rating)</span>}
    </p>
  )
}

export default Rating
