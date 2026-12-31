import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { departments, FREE_DELIVERY_LIMIT } from '../data/site'
import { formatPrice } from '../utils/pricing'
import AccountMenu from './AccountMenu'
import Drawer from './Drawer'
import Logo from './Logo'
import SearchBar from './SearchBar'

const pages = [{ id: 'home', name: 'Home', path: '/' }, ...departments]

// The small number on the wishlist and cart icons.
function CountBadge({ count }) {
  if (count === 0) return null
  return (
    <span
      aria-hidden="true"
      className="absolute top-1 right-0.5 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-accent px-1 text-[0.6875rem] font-bold text-ink"
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { totals } = useCart()
  const { wishlistProducts } = useWishlist()
  const { user, isLoading } = useAuth()
  const location = useLocation()

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <aside
        aria-label="Announcement"
        className="bg-ink px-4 py-2 text-center text-sm text-white"
      >
        Free delivery on orders of {formatPrice(FREE_DELIVERY_LIMIT)} or more
      </aside>

      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              className="icon-btn -ml-3 lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <Link to="/" aria-label="VELORA home page" className="py-3">
              <Logo />
            </Link>
          </div>

          <nav aria-label="Main" className="hidden h-full gap-9 lg:flex">
            {pages.map((page) => (
              // NavLink adds aria-current="page" to the active link.
              <NavLink
                key={page.id}
                to={page.path}
                className="flex items-center border-y-2 border-transparent text-[0.9375rem] font-medium text-body transition-colors hover:text-accent-deep aria-[current=page]:border-b-accent aria-[current=page]:font-bold aria-[current=page]:text-ink"
              >
                {page.name}
              </NavLink>
            ))}
          </nav>

          <div className="-mr-2.5 flex items-center">
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label={isSearchOpen ? 'Close search' : 'Search products'}
              aria-expanded={isSearchOpen}
              className="icon-btn"
            >
              {isSearchOpen ? (
                <X size={21} aria-hidden="true" />
              ) : (
                <Search size={21} aria-hidden="true" />
              )}
            </button>
            <Link
              to="/wishlist"
              aria-label={`Wishlist, ${wishlistProducts.length} items`}
              className="icon-btn"
            >
              <Heart size={21} aria-hidden="true" />
              <CountBadge count={wishlistProducts.length} />
            </Link>
            <Link to="/cart" aria-label={`Cart, ${totals.itemCount} items`} className="icon-btn">
              <ShoppingBag size={21} aria-hidden="true" />
              <CountBadge count={totals.itemCount} />
            </Link>

            {/* Nothing is shown until Firebase has checked the session,
                so "Login" does not flash for people who are logged in. */}
            <div className="hidden min-w-24 justify-end lg:flex">
              {!isLoading &&
                (user ? (
                  <AccountMenu user={user} />
                ) : (
                  <Link
                    to="/login"
                    state={{ from: location.pathname + location.search }}
                    className="ml-2 flex min-h-11 items-center gap-2 px-2.5 text-[0.9375rem] font-semibold text-ink transition-colors hover:text-accent-deep"
                  >
                    <User size={20} aria-hidden="true" />
                    Login
                  </Link>
                ))}
            </div>
          </div>
        </div>

        {isSearchOpen && (
          <div className="border-t border-line bg-white">
            <div className="container-page py-4">
              <SearchBar onClose={() => setIsSearchOpen(false)} />
            </div>
          </div>
        )}
      </header>

      <Drawer isOpen={isMenuOpen} title="Menu" side="left" onClose={closeMenu}>
        <nav aria-label="Mobile" className="flex flex-col">
          {pages.map((page) => (
            <NavLink
              key={page.id}
              to={page.path}
              onClick={closeMenu}
              className="border-b border-line py-4 font-display text-2xl text-ink aria-[current=page]:font-semibold aria-[current=page]:text-accent-deep"
            >
              {page.name}
            </NavLink>
          ))}
        </nav>
        <div className="mt-6 flex flex-col gap-1 text-base font-medium">
          <Link to="/wishlist" onClick={closeMenu} className="py-3">
            Wishlist
          </Link>
          <Link to="/cart" onClick={closeMenu} className="py-3">
            Cart
          </Link>
          {!isLoading && user && (
            <AccountMenu user={user} isInline onNavigate={closeMenu} />
          )}
          {!isLoading && !user && (
            <Link
              to="/login"
              state={{ from: location.pathname + location.search }}
              onClick={closeMenu}
              className="btn btn-primary mt-4"
            >
              Login
            </Link>
          )}
        </div>
      </Drawer>
    </>
  )
}

export default Navbar
