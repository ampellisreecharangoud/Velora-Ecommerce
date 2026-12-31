import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import { useAuth } from '../context/AuthContext'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { getAuthErrorMessage } from '../utils/authErrors'
import { validateResetEmail } from '../utils/validation'

function ForgotPasswordPage() {
  usePageTitle('Reset Password')
  const [formError, setFormError] = useState('')
  const [sentTo, setSentTo] = useState('')
  const { sendResetLink } = useAuth()

  const { isSubmitting, handleSubmit, getFieldProps } = useForm({
    initialValues: { email: '' },
    validate: validateResetEmail,
    onSubmit: async ({ email }) => {
      setFormError('')
      setSentTo('')
      try {
        await sendResetLink(email)
      } catch (error) {
        // Do not reveal whether an email address has an account.
        if (error.code !== 'auth/user-not-found') {
          setFormError(getAuthErrorMessage(error))
          return
        }
      }
      setSentTo(email.trim())
    },
  })

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Enter your email and we will send you a reset link."
      error={formError}
    >
      {sentTo && (
        <p role="status" className="mb-6 border-l-4 border-success bg-mist p-4 text-[0.9375rem]">
          If an account exists for <strong className="break-words">{sentTo}</strong>, a reset link
          is on its way. Check your spam folder too.
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField
          label="Email Address"
          type="email"
          autoComplete="email"
          {...getFieldProps('email')}
        />
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? 'Sending link' : 'Send Reset Link'}
        </button>
      </form>
      <p className="mt-7 text-center">
        <Link to="/login" className="text-link">
          Back to Login
        </Link>
      </p>
    </AuthLayout>
  )
}

export default ForgotPasswordPage
