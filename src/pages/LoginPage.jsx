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
import { validateLogin } from '../utils/validation'

function LoginPage() {
  usePageTitle('Login')
  const [formError, setFormError] = useState('')
  const { user, login } = useAuth()
  const { showToast } = useToast()
  const { state } = useLocation()

  const { isSubmitting, handleSubmit, getFieldProps } = useForm({
    initialValues: { email: '', password: '' },
    validate: validateLogin,
    onSubmit: async (values) => {
      setFormError('')
      try {
        greet(await login(values))
      } catch (error) {
        setFormError(getAuthErrorMessage(error))
      }
    },
  })

  function greet(loggedInUser) {
    showToast(`Welcome back, ${loggedInUser.name}.`)
  }

  // Once someone is logged in, return to the page they came from.
  if (user) return <Navigate to={state?.from ?? '/'} replace />

  return (
    <AuthLayout title="Login" subtitle="Welcome back. Enter your details." error={formError}>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormField
          label="Email Address"
          type="email"
          autoComplete="email"
          {...getFieldProps('email')}
        />
        <PasswordField
          label="Password"
          autoComplete="current-password"
          {...getFieldProps('password')}
        />
        <Link to="/forgot-password" className="text-link inline-block py-1 text-[0.9375rem]">
          Forgot password?
        </Link>
        <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
          {isSubmitting ? 'Logging in' : 'Login'}
        </button>
      </form>

      <GoogleButton onSuccess={greet} onError={setFormError} />

      <p className="mt-7 text-center">
        New to VELORA?{' '}
        <Link to="/register" state={state} className="text-link">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}

export default LoginPage
