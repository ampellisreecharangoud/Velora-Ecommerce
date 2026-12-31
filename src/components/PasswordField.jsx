import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import FormField from './FormField'

function PasswordField(props) {
  const [isVisible, setIsVisible] = useState(false)
  const Icon = isVisible ? EyeOff : Eye

  return (
    <FormField
      {...props}
      type={isVisible ? 'text' : 'password'}
      action={
        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-ink"
        >
          <Icon size={19} aria-hidden="true" />
        </button>
      }
    />
  )
}

export default PasswordField
