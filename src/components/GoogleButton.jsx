import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAuthErrorMessage, isCancelledByUser } from '../utils/authErrors'

function GoogleButton({ onSuccess, onError }) {
  const [isWaiting, setIsWaiting] = useState(false)
  const { loginWithGoogle } = useAuth()

  async function handleClick() {
    onError('')
    setIsWaiting(true)
    try {
      onSuccess(await loginWithGoogle())
    } catch (error) {
      if (!isCancelledByUser(error)) onError(getAuthErrorMessage(error))
    }
    setIsWaiting(false)
  }

  return (
    <>
      <div className="my-6 flex items-center gap-4 text-sm text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        or
      </div>
      <button
        type="button"
        onClick={handleClick}
        disabled={isWaiting}
        className="btn btn-outline w-full disabled:opacity-60"
      >
        {isWaiting ? 'Waiting for Google' : 'Continue with Google'}
      </button>
    </>
  )
}

export default GoogleButton
