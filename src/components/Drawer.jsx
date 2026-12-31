import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

// A panel that slides in from the side, used for the mobile menu and filters.
// The browser's own <dialog> element keeps keyboard focus inside the panel
// and returns it to the button that opened it.
function Drawer({ isOpen, title, side, onClose, children, footer }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  // The Escape key fires "cancel". React state decides when to close.
  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  // A click on the dialog itself is a click on the dark area beside the panel.
  function handleClick(event) {
    if (event.target === dialogRef.current) onClose()
  }

  const position = side === 'left' ? 'drawer-left mr-auto' : 'drawer-right ml-auto'

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      onClick={handleClick}
      aria-label={title}
      className={`drawer ${position} h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-white text-body`}
    >
      {isOpen && (
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
            <p className="font-display text-xl font-medium text-ink">{title}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title.toLowerCase()}`}
              className="icon-btn"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">{children}</div>
          {footer && <div className="shrink-0 border-t border-line p-4">{footer}</div>}
        </div>
      )}
    </dialog>
  )
}

export default Drawer
