import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import ProductCard from '../components/ProductCard'
import { GRID_STYLE } from '../components/ProductGrid'
import { useWishlist } from '../context/WishlistContext'
import { usePageTitle } from '../hooks/usePageTitle'

function WishlistPage() {
  usePageTitle('Wishlist')
  const { wishlistProducts, removeFromWishlist } = useWishlist()

  if (wishlistProducts.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        message="Tap the heart on any product to save it for later."
      >
        <Link to="/shop" className="btn btn-primary">
          Find Something You Love
        </Link>
      </EmptyState>
    )
  }

  return (
    <div className="container-page pt-10">
      <h1 className="text-5xl font-medium tracking-tight">Your Wishlist</h1>
      <p className="mt-3 mb-8 text-lg text-muted">
        {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'product' : 'products'}
      </p>
      <h2 className="sr-only">Saved products</h2>
      <ul className={GRID_STYLE}>
        {wishlistProducts.map((product) => (
          <li key={product.id} className="flex *:w-full">
            <ProductCard
              product={product}
              cartLabel="Move to Cart"
              onAdded={() => removeFromWishlist(product.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default WishlistPage
