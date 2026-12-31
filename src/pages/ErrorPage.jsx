import { TriangleAlert } from 'lucide-react'
import EmptyState from '../components/EmptyState'

// Shown when a page crashes or cannot be downloaded, instead of a blank screen.
function ErrorPage() {
  return (
    <EmptyState
      icon={TriangleAlert}
      title="This page did not load"
      message="Check your internet connection, then reload. Your cart is safe."
    >
      <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">
        Reload Page
      </button>
      <a href="/" className="btn btn-outline">
        Go to Home Page
      </a>
    </EmptyState>
  )
}

export default ErrorPage
