const ORDER_KEY = 'velora-last-order'

// Creates an ID like "VEL-20260105-7K3QX9".
export function createOrderId() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no 0, O, 1, or I
  let code = ''
  for (let i = 0; i < 6; i++) code += letters[Math.floor(Math.random() * letters.length)]
  return `VEL-${now.getFullYear()}${month}${day}-${code}`
}

// The order is kept in sessionStorage, so the confirmation page survives a
// refresh but the delivery address is deleted when the tab is closed.
export function saveLastOrder(order) {
  try {
    sessionStorage.setItem(ORDER_KEY, JSON.stringify(order))
  } catch {
    // Storage is blocked. The confirmation page will say no order was found.
  }
}

export function loadLastOrder() {
  try {
    return JSON.parse(sessionStorage.getItem(ORDER_KEY))
  } catch {
    return null
  }
}
