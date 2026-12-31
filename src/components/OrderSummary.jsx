import { formatPrice } from '../utils/pricing'

function Row({ label, value, className = '' }) {
  return (
    <div className={`flex justify-between gap-4 ${className}`}>
      <dt>{label}</dt>
      <dd className="text-right font-semibold tabular-nums">{value}</dd>
    </div>
  )
}

// Used on the cart, checkout, and confirmation pages.
// All amounts come from calculateTotals(). Nothing is typed in here.
function OrderSummary({ totals, children }) {
  const { itemCount, subtotal, discount, delivery, total, freeDeliveryGap } = totals

  return (
    <section aria-labelledby="summary-heading" className="bg-mist p-5 sm:p-7">
      <h2 id="summary-heading" className="text-2xl font-medium">
        Order Summary
      </h2>
      <dl className="mt-5 space-y-3">
        <Row
          label={`Subtotal (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`}
          value={formatPrice(subtotal)}
        />
        <Row
          label="Discount"
          value={`−${formatPrice(discount)}`}
          className="[&_dd]:text-success"
        />
        <Row label="Delivery charges" value={delivery === 0 ? 'Free' : formatPrice(delivery)} />
        <Row
          label="Total payable"
          value={formatPrice(total)}
          className="border-t border-[#cfcfcf] pt-4 text-lg font-bold text-ink [&_dd]:font-bold"
        />
      </dl>
      {freeDeliveryGap > 0 && (
        <p className="mt-4 text-sm">
          Add {formatPrice(freeDeliveryGap)} more for free delivery.
        </p>
      )}
      {children}
    </section>
  )
}

export default OrderSummary
