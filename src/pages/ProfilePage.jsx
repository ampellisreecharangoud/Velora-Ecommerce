import { Link, Navigate } from 'react-router-dom'
import { PageSkeleton } from '../components/LoadingSkeleton'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useWishlist } from '../context/WishlistContext'
import { usePageTitle } from '../hooks/usePageTitle'
import { getAuthErrorMessage } from '../utils/authErrors'

function ProfilePage() {
  usePageTitle('My Profile')
  const { user, isLoading, logout } = useAuth()
  const { totals } = useCart()
  const { wishlistProducts } = useWishlist()
  const { showToast } = useToast()

  // Wait for Firebase before deciding, or a refresh would send
  // logged-in people to the login page.
  if (isLoading) return <PageSkeleton />
  if (!user) return <Navigate to="/login" state={{ from: '/profile' }} replace />

  async function handleLogout() {
    try {
      await logout()
      showToast('You are logged out.')
    } catch (error) {
      showToast(getAuthErrorMessage(error), { type: 'error' })
    }
  }

  const joined = new Date(user.joinedOn).toLocaleDateString('en-IN', { dateStyle: 'long' })

  return (
    <div className="container-page max-w-3xl pt-12">
      <h1 className="text-5xl font-medium tracking-tight">My Profile</h1>
      <dl className="mt-8 divide-y divide-line border-y border-line">
        {[
          ['Name', user.name],
          ['Email', user.email],
          ['Login method', user.usesGoogle ? 'Google' : 'Email and password'],
          ['Member since', joined],
        ].map(([label, value]) => (
          <div key={label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold text-ink">{label}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/cart" className="btn btn-outline">
          Cart ({totals.itemCount})
        </Link>
        <Link to="/wishlist" className="btn btn-outline">
          Wishlist ({wishlistProducts.length})
        </Link>
        <button type="button" onClick={handleLogout} className="btn btn-primary">
          Logout
        </button>
      </div>
    </div>
  )
}

export default ProfilePage
