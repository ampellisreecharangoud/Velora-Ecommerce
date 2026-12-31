import { createContext, useContext } from 'react'
import { getProductById } from '../data/products'
import { useLocalStorage } from '../hooks/useLocalStorage'

const WishlistContext = createContext(null)

function cleanWishlist(saved) {
  return Array.isArray(saved) ? saved.filter((id) => getProductById(id)) : []
}

export function WishlistProvider({ children }) {
  // A list of product IDs, with the newest first.
  const [ids, setIds] = useLocalStorage('velora-wishlist', [], cleanWishlist)

  const value = {
    wishlistProducts: ids.map(getProductById),
    isInWishlist: (id) => ids.includes(id),
    addToWishlist: (id) => setIds([id, ...ids.filter((item) => item !== id)]),
    removeFromWishlist: (id) => setIds(ids.filter((item) => item !== id)),
  }

  return <WishlistContext value={value}>{children}</WishlistContext>
}

export function useWishlist() {
  return useContext(WishlistContext)
}
