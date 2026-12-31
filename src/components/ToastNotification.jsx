import { CircleAlert, CircleCheck, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useToast } from '../context/ToastContext'

const ACTION_STYLE =
  'flex min-h-11 shrink-0 items-center px-2 font-semibold text-accent underline underline-offset-4 focus-visible:outline-white'

// Short messages at the bottom of the screen.
// aria-live makes screen readers announce them.
function ToastNotification() {
  const { toasts, dismissToast } = useToast()

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-40 flex flex-col items-center gap-2 sm:right-6 sm:bottom-6 sm:left-auto sm:items-end"
    >
      {toasts.map(({ id, message, type, action }) => (
        <div
          key={id}
          className="toast pointer-events-auto flex w-full max-w-md items-center gap-3 border border-white/35 bg-ink py-1 pr-1 pl-4 text-sm text-white shadow-xl sm:w-auto"
        >
          {type === 'error' ? (
            <CircleAlert size={18} aria-hidden="true" className="shrink-0 text-[#ff9b8f]" />
          ) : (
            <CircleCheck size={18} aria-hidden="true" className="shrink-0 text-accent" />
          )}
          <p className="flex-1 py-2">{message}</p>
          {action?.to && (
            <Link to={action.to} onClick={() => dismissToast(id)} className={ACTION_STYLE}>
              {action.label}
            </Link>
          )}
          {action?.onClick && (
            <button
              type="button"
              onClick={() => {
                action.onClick()
                dismissToast(id)
              }}
              className={ACTION_STYLE}
            >
              {action.label}
            </button>
          )}
          <button
            type="button"
            onClick={() => dismissToast(id)}
            aria-label="Dismiss message"
            className="icon-btn text-white focus-visible:outline-white"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  )
}

export default ToastNotification
