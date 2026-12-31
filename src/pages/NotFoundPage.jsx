import { MapPinOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import { usePageTitle } from '../hooks/usePageTitle'

function NotFoundPage() {
  usePageTitle('Page Not Found')

  return (
    <EmptyState
      icon={MapPinOff}
      title="Page not found"
      message="The address may be misspelled, or the page may have moved."
    >
      <Link to="/" className="btn btn-primary">
        Go to Home Page
      </Link>
      <Link to="/shop" className="btn btn-outline">
        See All Products
      </Link>
    </EmptyState>
  )
}

export default NotFoundPage
