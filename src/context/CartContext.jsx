import { createContext, useContext } from 'react'
import { getProductById } from '../data/products'
import { MAX_QUANTITY } from '../data/site'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { calculateTotals } from '../utils/pricing'

const CartContext = createContext(null)

// Keeps only saved items that still make sense, such as real products and sizes.
function cleanCart(saved) {
  if (!Array.isArray(saved)) return []
  return saved.filter(
    (item) =>
      getProductById(item?.productId)?.sizes.includes(item.size) &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1 &&
      item.quantity <= MAX_QUANTITY,
  )
}

export function CartProvider({ children }) {
  // Only the ID, size, and quantity are saved. Prices always come from the
  // catalogue, so they can never be out of date.
  const [items, setItems] = useLocalStorage('velora-cart', [], cleanCart)

  // The same product in two sizes is two separate items.
  function isSameItem(item, productId, size) {
    return item.productId === productId && item.size === size
  }

  // Returns false when the cart already holds the maximum quantity.
  function addToCart(productId, size, quantity = 1) {
    const existing = items.find((item) => isSameItem(item, productId, size))
    if (existing?.quantity >= MAX_QUANTITY) return false

    if (existing) {
      const newQuantity = Math.min(existing.quantity + quantity, MAX_QUANTITY)
      setQuantity(productId, size, newQuantity)
    } else {
      setItems([...items, { productId, size, quantity }])
    }
    return true
  }

  function setQuantity(productId, size, quantity) {
    if (quantity < 1 || quantity > MAX_QUANTITY) return
    setItems(
      items.map((item) => (isSameItem(item, productId, size) ? { ...item, quantity } : item)),
    )
  }

  function removeFromCart(productId, size) {
    setItems(items.filter((item) => !isSameItem(item, productId, size)))
  }

  // Puts removed items back, for the Undo buttons. Anything added to the cart
  // in the meantime is kept.
  function restoreItems(removedItems) {
    setItems((current) => [
      ...current,
      ...removedItems.filter(
        (removed) => !current.some((item) => isSameItem(item, removed.productId, removed.size)),
      ),
    ])
  }

  // Adds the full product details that the pages need.
  const lines = items.map((item) => ({ ...item, product: getProductById(item.productId) }))

  const value = {
    items,
    lines,
    totals: calculateTotals(lines),
    addToCart,
    setQuantity,
    removeFromCart,
    clearCart: () => setItems([]),
    restoreItems,
  }

  return <CartContext value={value}>{children}</CartContext>
}

export function useCart() {
  return useContext(CartContext)
}
