import { Heart, PackageX } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import Price from '../components/Price'
import ProductGrid from '../components/ProductGrid'
import ProductImage from '../components/ProductImage'
import QuantitySelector from '../components/QuantitySelector'
import Rating from '../components/Rating'
import SizeSelector from '../components/SizeSelector'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'
import { getProductById, getRelatedProducts } from '../data/products'
import { DELIVERY_CHARGE, departments, FREE_DELIVERY_LIMIT, MAX_QUANTITY } from '../data/site'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatPrice } from '../utils/pricing'

function ProductPage() {
  const { productId } = useParams()
  const product = getProductById(productId)
  usePageTitle(product?.name ?? 'Product Not Found')

  if (!product) {
    return (
      <EmptyState
        icon={PackageX}
        title="Product not found"
        message="This product does not exist, or the link is incomplete."
      >
        <Link to="/shop" className="btn btn-primary">
          See All Products
        </Link>
      </EmptyState>
    )
  }
  return <ProductDetails product={product} />
}

function ProductDetails({ product }) {
  const { name, sizes, photo, morePhotos = [], zoom, alt } = product

  // The gallery: the full photo, any extra photos, then two close-ups.
  const views = [
    { id: 'full', label: 'Full view', photo, alt },
    ...morePhotos.map((id) => ({ id, label: 'Another view', photo: id, alt: `${name}, another view` })),
    ...zoom.map((point) => ({
      id: point,
      label: 'Close-up',
      photo,
      zoom: point,
      alt: `Close-up of ${name}`,
    })),
  ]

  const [activeView, setActiveView] = useState(views[0])
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : '')
  const [sizeError, setSizeError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const optionsRef = useRef(null)

  const { addToCart } = useCart()
  const { showToast } = useToast()
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist()
  const navigate = useNavigate()

  const department = departments.find((item) => item.id === product.department)
  const isSaved = isInWishlist(product.id)

  // Returns true when the product is in the cart.
  function tryAddToCart() {
    if (!size) {
      setSizeError('Choose a size first.')
      optionsRef.current.querySelector('input').focus()
      return false
    }
    const wasAdded = addToCart(product.id, size, quantity)
    if (!wasAdded) {
      showToast(`Your cart already has the maximum of ${MAX_QUANTITY}.`, { type: 'error' })
    }
    return wasAdded
  }

  function handleAddToCart() {
    if (!tryAddToCart()) return
    showToast(`${name} (${size}) added to your cart.`, {
      action: { label: 'View cart', to: '/cart' },
    })
  }

  // Buy Now goes to checkout with this product and anything already in the cart.
  function handleBuyNow() {
    if (tryAddToCart()) navigate('/checkout')
  }

  return (
    <div className="container-page pt-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link to="/" className="hover:text-ink hover:underline">
              Home
            </Link>
          </li>
          <li className="before:mr-2 before:content-['/']">
            <Link to={department.path} className="hover:text-ink hover:underline">
              {department.name}
            </Link>
          </li>
          <li className="before:mr-2 before:content-['/']">
            <Link
              to={`${department.path}?category=${encodeURIComponent(product.category)}`}
              className="hover:text-ink hover:underline"
            >
              {product.category}
            </Link>
          </li>
        </ol>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-14 xl:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-3 lg:flex-row-reverse lg:items-start">
          <ProductImage
            key={activeView.id}
            photo={activeView.photo}
            zoom={activeView.zoom}
            alt={activeView.alt}
            sizes={activeView.zoom ? '100vw' : '(min-width: 768px) 45vw, 100vw'}
            isPriority
            className="w-full"
          />
          <ul aria-label="Product images" className="flex shrink-0 gap-3 lg:w-20 lg:flex-col">
            {views.map((view, index) => (
              <li key={view.id} className="w-16 lg:w-full">
                <button
                  type="button"
                  onClick={() => setActiveView(view)}
                  aria-label={`${view.label}, image ${index + 1} of ${views.length}`}
                  aria-pressed={view.id === activeView.id}
                  className="block w-full border-2 border-transparent transition-colors hover:border-field aria-pressed:border-ink"
                >
                  <ProductImage photo={view.photo} zoom={view.zoom} alt="" sizes="160px" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div ref={optionsRef} className="space-y-6 xl:max-w-lg">
          <div>
            <h1 className="mb-3 text-4xl leading-[1.05] font-medium tracking-tight sm:text-5xl">
              {name}
            </h1>
            <Rating value={product.rating} showLabel />
          </div>
          <Price product={product} isLarge />
          <p className="text-lg leading-relaxed">{product.description}</p>

          <SizeSelector
            sizes={sizes}
            value={size}
            error={sizeError}
            onChange={(newSize) => {
              setSize(newSize)
              setSizeError('')
            }}
          />

          <div>
            <p className="mb-2 font-semibold text-ink">Quantity</p>
            <QuantitySelector value={quantity} onChange={setQuantity} productName={name} />
          </div>

          <div className="space-y-3">
            <div className="grid gap-3 min-[400px]:grid-cols-2">
              <button type="button" onClick={handleAddToCart} className="btn btn-primary">
                Add to Cart
              </button>
              <button type="button" onClick={handleBuyNow} className="btn btn-accent">
                Buy Now
              </button>
            </div>
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() =>
                isSaved ? removeFromWishlist(product.id) : addToWishlist(product.id)
              }
              className="btn btn-outline w-full"
            >
              <Heart size={18} aria-hidden="true" className={isSaved ? 'fill-current' : ''} />
              {isSaved ? 'Saved to Wishlist' : 'Add to Wishlist'}
            </button>
          </div>

          <dl className="divide-y divide-line border-y border-line text-[0.9375rem]">
            {[
              ['Fabric', product.fabric],
              [
                'Delivery',
                `${formatPrice(DELIVERY_CHARGE)}, or free on orders of ${formatPrice(FREE_DELIVERY_LIMIT)} or more`,
              ],
              ['Product ID', product.id],
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-3 py-3">
                <dt className="font-semibold text-ink">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <section aria-labelledby="related-heading" className="mt-20">
        <h2 id="related-heading" className="section-title mb-7">
          Related Products
        </h2>
        <ProductGrid products={getRelatedProducts(product)} />
      </section>
    </div>
  )
}

export default ProductPage
