import { Suspense } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Footer from './Footer'
import { PageSkeleton } from './LoadingSkeleton'
import Navbar from './Navbar'
import ToastNotification from './ToastNotification'

// The frame around every page. <Outlet /> is where the current page appears.
function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ink focus:p-3 focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        {/* The key shows the skeleton again for each new page. */}
        <Suspense key={pathname} fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ToastNotification />
      {/* Starts new pages at the top, and returns to the old position on Back. */}
      <ScrollRestoration />
    </div>
  )
}

export default Layout
