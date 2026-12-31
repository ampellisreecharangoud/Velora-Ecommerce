import { X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { MAX_QUANTITY } from '../data/site'
import { getDiscountPercent } from '../utils/pricing'
import Price from './Price'
import ProductImage from './ProductImage'
import Rating from './Rating'
import WishlistButton from './WishlistButton'

// cartLabel and onAdded let the wishlist page reuse this card for "Move to Cart".
function ProductCard({ product, cartLabel = 'Add to Cart', onAdded, isPriority }) {
  const [isChoosingSize, setIsChoosingSize] = useState(false)
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const productPath = `/product/${product.id}`

  function handleAdd(size) {
    setIsChoosingSize(false)

    const wasAdded = addToCart(product.id, size)
    if (!wasAdded) {
      showToast(`Your cart already has the maximum of ${MAX_QUANTITY}.`, { type: 'error' })
      return
    }
    showToast(`${product.name} (${size}) added to your cart.`, {
      action: { label: 'View cart', to: '/cart' },
    })
    onAdded?.()
  }

  // A saree or a bag has one size, so there is nothing to choose.
  function handleCartClick() {
    if (product.sizes.length === 1) handleAdd(product.sizes[0])
    else setIsChoosingSize(true)
  }

  return (
    <article className="group @container relative flex flex-col">
      <div className="relative overflow-hidden">
        <Link to={productPath} tabIndex={-1} aria-hidden="true">
          <ProductImage
            photo={product.photo}
            alt=""
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
            isPriority={isPriority}
            className="[&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.03]"
          />
        </Link>
        <p
          aria-hidden="true"
          className="v-tag absolute top-0 left-3 bg-accent px-2 pt-2 pb-5 text-center text-xs leading-tight font-bold text-ink"
        >
          {getDiscountPercent(product)}%
          <br />
          off
        </p>
        <WishlistButton product={product} className="absolute top-2 right-2 size-11 rounded-full" />
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm text-muted">{product.category}</p>
          <Rating value={product.rating} />
        </div>
        <h3 className="mt-0.5 mb-1 font-sans text-[0.9375rem] leading-snug font-medium">
          <Link to={productPath} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <Price product={product} />

        <div className="mt-auto pt-3">
          {isChoosingSize ? (
            <div role="group" aria-label={`Choose a size for ${product.name}`}>
              <div className="mb-1 flex items-center justify-between">
                <p className="text-sm font-semibold text-ink">Choose a size</p>
                <button
                  type="button"
                  onClick={() => setIsChoosingSize(false)}
                  aria-label="Cancel"
                  className="icon-btn -my-2 -mr-3"
                >
                  <X size={17} aria-hidden="true" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size, index) => (
                  <button
                    key={size}
                    type="button"
                    autoFocus={index === 0}
                    onClick={() => handleAdd(size)}
                    className="min-h-11 min-w-11 border border-field px-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid gap-2 @[14.5rem]:grid-cols-2">
              <button
                type="button"
                onClick={handleCartClick}
                aria-label={`${cartLabel}: ${product.name}`}
                className="btn btn-primary btn-small"
              >
                {cartLabel}
              </button>
              <Link
                to={productPath}
                aria-label={`View Details: ${product.name}`}
                className="btn btn-outline btn-small"
              >
                View Details
              </Link>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
