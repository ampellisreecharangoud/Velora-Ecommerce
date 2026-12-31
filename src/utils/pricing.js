import { DELIVERY_CHARGE, FREE_DELIVERY_LIMIT } from '../data/site'

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

// 129900 becomes "₹1,29,900".
export function formatPrice(amount) {
  return rupees.format(amount)
}

export function getDiscountPercent({ originalPrice, price }) {
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

// Works out every amount in the order summary from the cart items.
// Each line looks like { product, size, quantity }.
export function calculateTotals(lines) {
  let subtotal = 0 // at original prices
  let payable = 0 // at discounted prices

  for (const { product, quantity } of lines) {
    subtotal += product.originalPrice * quantity
    payable += product.price * quantity
  }

  const isFree = payable === 0 || payable >= FREE_DELIVERY_LIMIT
  const delivery = isFree ? 0 : DELIVERY_CHARGE

  return {
    itemCount: lines.reduce((total, line) => total + line.quantity, 0),
    subtotal,
    discount: subtotal - payable,
    delivery,
    total: payable + delivery,
    // How much more to spend before delivery is free
    freeDeliveryGap: isFree ? 0 : FREE_DELIVERY_LIMIT - payable,
  }
}
