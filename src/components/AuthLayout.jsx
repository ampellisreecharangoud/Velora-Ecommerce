import { isFirebaseConfigured } from '../services/firebase'
import ProductImage from './ProductImage'

// The shared frame for the login, registration, and password reset pages.
function AuthLayout({ title, subtitle, error, children }) {
  return (
    <div className="container-page grid items-center gap-12 py-10 lg:grid-cols-2 lg:gap-20 lg:py-14">
      <div className="mx-auto w-full max-w-md">
        <h1 className="text-4xl font-medium tracking-tight">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>

        {!isFirebaseConfigured && (
          <p className="mt-6 border-l-4 border-accent bg-mist p-4 text-[0.9375rem]">
            <strong>Sign-in is not set up yet.</strong> Add your Firebase keys to the .env file, as
            explained in the README, then restart the app. Shopping and the demo checkout work
            without an account.
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mt-6 border-l-4 border-danger bg-[#fdf1ef] p-4 text-[0.9375rem] text-danger"
          >
            {error}
          </p>
        )}
        <div className="mt-7">{children}</div>
      </div>

      <ProductImage
        photo={11629757}
        alt="Woman in a maroon saree with long flowing hair"
        sizes="50vw"
        className="mx-auto w-full max-w-lg max-lg:hidden"
      />
    </div>
  )
}

export default AuthLayout
