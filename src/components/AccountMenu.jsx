import { LogOut, UserRound } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getAuthErrorMessage } from '../utils/authErrors'

// Shows who is logged in, with links to the profile and logout.
// On desktop it is a dropdown. In the mobile menu (isInline) it is always open.
function AccountMenu({ user, isInline = false, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)
  const { logout } = useAuth()
  const { showToast } = useToast()

  // Close the dropdown on an outside click or the Escape key.
  useEffect(() => {
    if (!isOpen) return

    function handleClick(event) {
      if (!menuRef.current.contains(event.target)) setIsOpen(false)
    }
    function handleKey(event) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('pointerdown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [isOpen])

  function handleNavigate() {
    setIsOpen(false)
    onNavigate?.()
  }

  async function handleLogout() {
    handleNavigate()
    try {
      await logout()
      showToast('You are logged out.')
    } catch (error) {
      showToast(getAuthErrorMessage(error), { type: 'error' })
    }
  }

  const details = (
    <>
      <div className="border-b border-line pb-3">
        <p className="font-semibold break-words text-ink">{user.name}</p>
        <p className="text-sm break-words text-muted">{user.email}</p>
      </div>
      <Link
        to="/profile"
        onClick={handleNavigate}
        className="mt-2 flex min-h-11 items-center gap-3 font-medium hover:text-accent-deep"
      >
        <UserRound size={18} aria-hidden="true" />
        My Profile
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        className="flex min-h-11 w-full items-center gap-3 font-medium hover:text-accent-deep"
      >
        <LogOut size={18} aria-hidden="true" />
        Logout
      </button>
    </>
  )

  if (isInline) return <div className="mt-4 bg-mist p-4">{details}</div>

  return (
    <div ref={menuRef} className="relative ml-2">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Account menu for ${user.name}`}
        className="flex min-h-11 items-center px-1.5"
      >
        <span
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-full bg-ink font-semibold text-white"
        >
          {user.name[0].toUpperCase()}
        </span>
      </button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-1 w-64 border border-line bg-white p-4 text-[0.9375rem] shadow-lg">
          {details}
        </div>
      )}
    </div>
  )
}

export default AccountMenu
