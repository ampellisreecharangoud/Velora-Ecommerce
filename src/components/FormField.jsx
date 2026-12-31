import { useId } from 'react'

// A label, an input, and an error message that always belong together.
// Pass as="textarea" or as="select" for other kinds of input.
// Anything placed in "action" sits inside the field, on the right.
function FormField({ label, error, hint, as: Input = 'input', action, ...inputProps }) {
  const id = useId()
  const descriptions = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean)

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={descriptions.join(' ') || undefined}
          className={`field ${Input === 'textarea' ? 'min-h-24 py-3' : ''} ${action ? 'pr-12' : ''}`}
          {...inputProps}
        />
        {action}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
