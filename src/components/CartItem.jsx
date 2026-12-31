import { Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { formatPrice } from '../utils/pricing'
import ProductImage from './ProductImage'
import QuantitySelector from './QuantitySelector'

// One line in the cart: { product, size, quantity }
function CartItem({ line }) {
  const { product, size, quantity } = line
  const { setQuantity, removeFromCart, restoreItems } = useCart()
  const { showToast } = useToast()

  function handleRemove() {
    removeFromCart(product.id, size)
    showToast(`${product.name} (${size}) removed from your cart.`, {
      action: {
        label: 'Undo',
        onClick: () => restoreItems([{ productId: product.id, size, quantity }]),
      },
    })
  }

  return (
    <li className="flex gap-4 border-b border-line py-6 first:pt-0 sm:gap-6">
      <Link to={`/product/${product.id}`} tabIndex={-1} aria-hidden="true" className="shrink-0">
        <ProductImage photo={product.photo} alt="" sizes="140px" className="w-24 sm:w-32" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-sans text-base font-semibold">
              <Link to={`/product/${product.id}`} className="hover:underline">
                {product.name}
              </Link>
            </h2>
            <p className="mt-1 text-sm text-muted">Size: {size}</p>
            <p className="mt-1 text-sm">
              <span className="font-semibold text-ink">{formatPrice(product.price)}</span>{' '}
              <s className="text-muted">
                <span className="sr-only">Original price </span>
                {formatPrice(product.originalPrice)}
              </s>{' '}
              each
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${product.name}, size ${size}`}
            title="Remove"
            className="icon-btn -mt-2.5 -mr-3"
          >
            <Trash2 size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <QuantitySelector
            value={quantity}
            onChange={(newQuantity) => setQuantity(product.id, size, newQuantity)}
            productName={`${product.name}, size ${size}`}
          />
          <p className="text-lg font-bold text-ink">
            <span className="sr-only">Item total </span>
            {formatPrice(product.price * quantity)}
          </p>
        </div>
      </div>
    </li>
  )
}

export default CartItem
