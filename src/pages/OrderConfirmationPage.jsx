import { CircleCheck, PackageX } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import OrderSummary from '../components/OrderSummary'
import ProductImage from '../components/ProductImage'
import { getProductById } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import { loadLastOrder } from '../utils/order'

function OrderConfirmationPage() {
  usePageTitle('Order Confirmed')
  const [order] = useState(loadLastOrder)

  if (!order) {
    return (
      <EmptyState
        icon={PackageX}
        title="No recent order"
        message="Your demo order appears here after checkout, until you close the tab."
      >
        <Link to="/shop" className="btn btn-primary">
          Start Shopping
        </Link>
      </EmptyState>
    )
  }

  const { delivery, totals, items } = order

  return (
    <div className="container-page pt-12">
      <CircleCheck size={48} strokeWidth={1.4} aria-hidden="true" className="text-success" />
      <h1 className="mt-4 text-5xl font-medium tracking-tight">Order Confirmed</h1>
      <p className="mt-3 text-lg">
        Thank you, {delivery.name.trim()}. Your demo order ID is{' '}
        <strong className="whitespace-nowrap text-ink">{order.id}</strong>.
      </p>
      <p className="mt-1 text-muted">
        This is a demonstration, so nothing will be charged or delivered.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-14">
        <div className="space-y-10">
          <section aria-labelledby="items-heading">
            <h2 id="items-heading" className="mb-5 text-2xl font-medium">
              Items
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {items.map(({ productId, size, quantity }) => {
                const product = getProductById(productId)
                return (
                  <li key={`${productId}-${size}`} className="flex items-center gap-4 py-4">
                    <ProductImage
                      photo={product.photo}
                      alt=""
                      sizes="72px"
                      className="w-[4.5rem] shrink-0"
                    />
                    <div>
                      <p className="font-semibold text-ink">{product.name}</p>
                      <p className="text-muted">
                        Size {size}, quantity {quantity}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          <section aria-labelledby="address-heading">
            <h2 id="address-heading" className="mb-3 text-2xl font-medium">
              Delivery Address
            </h2>
            <address className="leading-relaxed whitespace-pre-line not-italic">
              {delivery.address.trim()}
              {'\n'}
              {delivery.city.trim()}, {delivery.state} {delivery.pinCode.trim()}
              {'\n'}
              Mobile: {delivery.mobile.trim()}
            </address>
          </section>
        </div>

        <OrderSummary totals={totals}>
          <p className="mt-4 text-sm text-muted">Payment: Cash on Delivery (demo)</p>
          <Link to="/shop" className="btn btn-primary mt-6 w-full">
            Continue Shopping
          </Link>
        </OrderSummary>
      </div>
    </div>
  )
}

export default OrderConfirmationPage
