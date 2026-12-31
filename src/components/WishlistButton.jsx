import { Heart } from 'lucide-react'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'

function WishlistButton({ product, className = '' }) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  const { showToast } = useToast()
  const isSaved = isInWishlist(product.id)

  function handleClick() {
    if (isSaved) {
      removeFromWishlist(product.id)
      showToast(`${product.name} removed from your wishlist.`)
    } else {
      addToWishlist(product.id)
      showToast(`${product.name} saved to your wishlist.`, {
        action: { label: 'View wishlist', to: '/wishlist' },
      })
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSaved}
      aria-label={`Save ${product.name} to wishlist`}
      title={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`flex items-center justify-center bg-white text-ink transition-colors hover:text-accent-deep ${className}`}
    >
      <Heart size={19} aria-hidden="true" className={isSaved ? 'fill-ink' : ''} />
    </button>
  )
}

export default WishlistButton
