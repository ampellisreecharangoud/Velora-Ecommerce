import { createContext, useCallback, useContext, useState } from 'react'

const TOAST_DURATION = 5000 // milliseconds
const ToastContext = createContext(null)

let lastToastId = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  // options.type   'success' (default) or 'error'
  // options.action { label, to } for a link, or { label, onClick } for a button
  const showToast = useCallback(
    (message, options = {}) => {
      lastToastId += 1
      const id = lastToastId
      setToasts((current) => [...current, { id, message, ...options }].slice(-2))
      setTimeout(() => dismissToast(id), TOAST_DURATION)
    },
    [dismissToast],
  )

  return (
    <ToastContext value={{ toasts, showToast, dismissToast }}>{children}</ToastContext>
  )
}

// Usage: const { showToast } = useToast()
export function useToast() {
  return useContext(ToastContext)
}
