import { ArrowUp, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { author } from '../data/site'
import Logo from './Logo'

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'Men', to: '/men' },
      { label: 'Women', to: '/women' },
      { label: 'Kids', to: '/kids' },
      { label: 'All products', to: '/shop' },
    ],
  },
  {
    title: 'Discover',
    links: [
      { label: 'New Arrivals', to: '/shop?collection=new' },
      { label: 'Trending Products', to: '/shop?collection=trending' },
      { label: 'Best Sellers', to: '/shop?collection=bestsellers' },
      { label: 'Under ₹1,000', to: '/shop?price=under-1000' },
    ],
  },
  {
    title: 'Your account',
    links: [
      { label: 'Profile', to: '/profile' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Cart', to: '/cart' },
    ],
  },
]

function Footer() {
  function scrollToTop() {
    const prefersLessMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersLessMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="mt-20 bg-ink text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.3fr_2fr] lg:gap-20">
        <div>
          <Logo className="h-7" />
          <p className="mt-5 max-w-sm text-[#cfcfcf]">
            VELORA is a demonstration store built for an internship project. Products, prices, and
            ratings are samples, and no real orders or payments are taken.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-lg font-medium text-white">{column.title}</h2>
              <ul className="mt-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="inline-block py-1.5 text-[#cfcfcf] transition-colors hover:text-accent focus-visible:outline-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-sm">
          <p className="text-[#cfcfcf]">
            Designed and developed by <span className="text-white">{author.name}</span>
          </p>
          <div className="flex items-center gap-2">
            <a
              href={author.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 px-2 hover:text-accent focus-visible:outline-white"
            >
              <Github size={18} aria-hidden="true" />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex min-h-11 items-center gap-2 px-2 hover:text-accent focus-visible:outline-white"
            >
              <ArrowUp size={18} aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
