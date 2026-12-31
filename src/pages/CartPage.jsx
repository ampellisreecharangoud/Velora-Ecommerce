import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import CartItem from '../components/CartItem'
import EmptyState from '../components/EmptyState'
import OrderSummary from '../components/OrderSummary'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { usePageTitle } from '../hooks/usePageTitle'

function CartPage() {
  usePageTitle('Cart')
  const { items, lines, totals, clearCart, restoreItems } = useCart()
  const { showToast } = useToast()

  function handleClear() {
    clearCart()
    showToast('Your cart is now empty.', {
      action: { label: 'Undo', onClick: () => restoreItems(items) },
    })
  }

  if (lines.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        message="When you find something you like, add it here."
      >
        <Link to="/shop" className="btn btn-primary">
          Start Shopping
        </Link>
        <Link to="/wishlist" className="btn btn-outline">
          View Wishlist
        </Link>
      </EmptyState>
    )
  }

  return (
    <div className="container-page pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
        <h1 className="text-5xl font-medium tracking-tight">Your Cart</h1>
        <button type="button" onClick={handleClear} className="text-link min-h-11">
          Clear Cart
        </button>
      </div>

      <div className="grid gap-10 pt-7 lg:grid-cols-[1.7fr_1fr] lg:items-start lg:gap-14">
        <div>
          <ul>
            {lines.map((line) => (
              <CartItem key={`${line.productId}-${line.size}`} line={line} />
            ))}
          </ul>
          <Link to="/shop" className="text-link mt-6 inline-block py-2">
            Continue Shopping
          </Link>
        </div>

        <div className="lg:sticky lg:top-24">
          <OrderSummary totals={totals}>
            <Link to="/checkout" className="btn btn-primary mt-6 w-full">
              Go to Checkout
            </Link>
          </OrderSummary>
        </div>
      </div>
    </div>
  )
}

export default CartPage
