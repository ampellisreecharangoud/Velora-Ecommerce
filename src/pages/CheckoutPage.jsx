import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import { PageSkeleton } from '../components/LoadingSkeleton'
import OrderSummary from '../components/OrderSummary'
import ProductImage from '../components/ProductImage'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { states } from '../data/states'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { createOrderId, saveLastOrder } from '../utils/order'
import { formatPrice } from '../utils/pricing'
import { validateCheckout } from '../utils/validation'

function CheckoutPage() {
  usePageTitle('Demo Checkout')
  const { user, isLoading } = useAuth()

  // Wait for Firebase, so the name can be filled in for logged-in people.
  if (isLoading) return <PageSkeleton />
  return <CheckoutForm userName={user?.name ?? ''} />
}

function CheckoutForm({ userName }) {
  const { lines, totals, clearCart } = useCart()
  const navigate = useNavigate()
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)

  const { handleSubmit, getFieldProps } = useForm({
    initialValues: {
      name: userName,
      mobile: '',
      address: '',
      city: '',
      state: '',
      pinCode: '',
    },
    validate: validateCheckout,
    onSubmit: (delivery) => {
      saveLastOrder({
        id: createOrderId(),
        delivery,
        totals,
        items: lines.map(({ product, size, quantity }) => ({
          productId: product.id,
          size,
          quantity,
        })),
      })
      setIsOrderPlaced(true)
      clearCart()
      // "replace" stops the Back button from returning to a finished checkout.
      navigate('/order-confirmation', { replace: true })
    },
  })

  // There is nothing to check out when the cart is empty.
  if (lines.length === 0 && !isOrderPlaced) return <Navigate to="/cart" replace />

  return (
    <div className="container-page pt-10">
      <h1 className="text-5xl font-medium tracking-tight">Checkout</h1>
      <p className="mt-5 border-l-4 border-accent bg-mist p-4">
        <strong>This is a demonstration checkout.</strong> No payment is taken, nothing is
        delivered, and your details stay in this browser tab. You can use made-up details.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-14"
      >
        <div className="space-y-10">
          <section aria-labelledby="delivery-heading">
            <h2 id="delivery-heading" className="mb-5 text-2xl font-medium">
              Delivery Details
            </h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Full Name"
                autoComplete="name"
                maxLength={80}
                {...getFieldProps('name')}
              />
              <FormField
                label="Mobile Number"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={12}
                {...getFieldProps('mobile')}
              />
              <div className="sm:col-span-2">
                <FormField
                  label="Delivery Address"
                  as="textarea"
                  rows={3}
                  autoComplete="street-address"
                  maxLength={250}
                  {...getFieldProps('address')}
                />
              </div>
              <FormField
                label="City"
                autoComplete="address-level2"
                maxLength={60}
                {...getFieldProps('city')}
              />
              <FormField
                label="State"
                as="select"
                autoComplete="address-level1"
                {...getFieldProps('state')}
              >
                <option value="">Choose a state</option>
                {states.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </FormField>
              <FormField
                label="PIN Code"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                {...getFieldProps('pinCode')}
              />
            </div>
          </section>

          <section aria-labelledby="payment-heading">
            <h2 id="payment-heading" className="mb-5 text-2xl font-medium">
              Payment
            </h2>
            <label className="flex items-start gap-3 border-2 border-ink p-4">
              <input
                type="radio"
                name="payment"
                value="cod"
                defaultChecked
                className="mt-0.5 size-5 accent-ink"
              />
              <span>
                <span className="block font-semibold text-ink">Cash on Delivery (demo)</span>
                <span className="text-[0.9375rem] text-muted">
                  The only option, because this store never asks for card or bank details.
                </span>
              </span>
            </label>
          </section>
        </div>

        <div className="lg:sticky lg:top-24">
          <OrderSummary totals={totals}>
            <ul className="mt-6 space-y-4 border-t border-[#cfcfcf] pt-6">
              {lines.map(({ product, size, quantity }) => (
                <li key={`${product.id}-${size}`} className="flex items-center gap-4 text-sm">
                  <ProductImage
                    photo={product.photo}
                    alt=""
                    sizes="56px"
                    className="w-14 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">{product.name}</p>
                    <p className="text-muted">
                      Size {size}, quantity {quantity}
                    </p>
                  </div>
                  <p className="font-semibold">{formatPrice(product.price * quantity)}</p>
                </li>
              ))}
            </ul>
            <button type="submit" className="btn btn-primary mt-6 w-full">
              Place Order
            </button>
            <Link to="/cart" className="text-link mt-4 block py-2 text-center">
              Back to Cart
            </Link>
          </OrderSummary>
        </div>
      </form>
    </div>
  )
}

export default CheckoutPage
