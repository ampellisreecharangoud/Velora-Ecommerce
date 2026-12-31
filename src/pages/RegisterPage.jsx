import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import GoogleButton from '../components/GoogleButton'
import PasswordField from '../components/PasswordField'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useForm } from '../hooks/useForm'
import { usePageTitle } from '../hooks/usePageTitle'
import { getAuthErrorMessage } from '../utils/authErrors'
import { validateRegistration } from '../utils/validation'

function RegisterPage() {
  usePageTitle('Create Account')
  const [formError, setFormError] = useState('')
  const { user, register } = useAuth()
  const { showToast } = useToast()
  const { state } = useLocation()

  const { isSubmitting, handleSubmit, getFieldProps } = useForm({
    initialValues: { name: '', email: '', password: '', confirmPassword: '' },
    validate: validateRegistration,
    onSubmit: async (values) => {
      setFormError('')
      try {
        await register(values)
        showToast(`Welcome to VELORA, ${values.name.trim()}.`)
      } catch (error) {
        setFormError(getAuthErrorMessage(error))
      }
    },
  })

  if (user) return <Navigate to={state?.from ?? '/'} replace />

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register once, then log in on any device."
      error={formError}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField
          label="Full Name"
          autoComplete="name"
          maxLength={80}
          {...getFieldProps('name')}
        />
        <FormField
          label="Email Address"
          type="email"
          autoComplete="email"
          {...getFieldProps('email')}
        />
        <PasswordField
          label="Password"
          hint="At least 8 characters, with a letter and a number."
          autoComplete="new-password"
          {...getFieldProps('password')}
        />
        <PasswordField
          label="Confirm Password"
          autoComplete="new-password"
          {...getFieldProps('confirmPassword')}
        />
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? 'Creating account' : 'Create Account'}
        </button>
      </form>

      <GoogleButton
        onSuccess={(newUser) => showToast(`Welcome to VELORA, ${newUser.name}.`)}
        onError={setFormError}
      />

      <p className="mt-7 text-center">
        Already have an account?{' '}
        <Link to="/login" state={state} className="text-link">
          Login
        </Link>
      </p>
    </AuthLayout>
  )
}

export default RegisterPage
