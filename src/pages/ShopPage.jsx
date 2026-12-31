import { SearchX, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Drawer from '../components/Drawer'
import EmptyState from '../components/EmptyState'
import FilterSidebar from '../components/FilterSidebar'
import ProductGrid from '../components/ProductGrid'
import { collections, getCollectionProducts, products } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import { useProductFilters } from '../hooks/useProductFilters'
import { SORT_OPTIONS } from '../utils/productFilters'

const departmentPages = {
  men: {
    title: 'Men',
    text: 'Shirts, denim, and outerwear that work from Monday to Sunday.',
  },
  women: {
    title: 'Women',
    text: 'Dresses, sarees, and everyday pieces to wear your way.',
  },
  kids: {
    title: 'Kids',
    text: 'Soft, tough clothes that keep up with small people.',
  },
}

// One page for Men, Women, Kids, search results, and collections.
function ShopPage({ department }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [params] = useSearchParams()
  const collection = collections.find((item) => item.id === params.get('collection'))

  // Decide which products this page starts with, before any filters.
  let pageProducts = products
  let heading = { title: 'All Products', text: 'Everything in the VELORA collection.' }

  if (department) {
    pageProducts = products.filter((product) => product.department === department)
    heading = departmentPages[department]
  } else if (collection) {
    pageProducts = getCollectionProducts(collection.id)
    heading = { title: collection.name, text: 'Hand-picked for men, women, and kids.' }
  }

  const shop = useProductFilters(pageProducts)
  const { filters, visibleProducts, activeFilters, setFilter, clearFilters } = shop

  if (!department && !collection && filters.search) {
    heading = { title: 'Search Results', text: `Products matching “${filters.search}”.` }
  }
  usePageTitle(heading.title)

  const resultText = `${visibleProducts.length} ${
    visibleProducts.length === 1 ? 'product' : 'products'
  }`

  return (
    <div className="container-page pt-10">
      <h1 className="text-5xl font-medium tracking-tight sm:text-6xl">{heading.title}</h1>
      <p className="mt-3 text-lg text-muted">{heading.text}</p>

      <div className="mt-8 xl:grid xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-10">
        <aside aria-label="Filters" className="hidden xl:block">
          <FilterSidebar shop={shop} />
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-line pb-4">
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="btn btn-outline min-h-11 px-4 xl:hidden"
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              Filters
              {activeFilters.length > 0 && ` (${activeFilters.length})`}
            </button>
            <p aria-live="polite" className="text-muted max-sm:order-last max-sm:w-full">
              {resultText}
            </p>
            <label className="ml-auto flex items-center gap-2">
              <span className="max-sm:sr-only">Sort by</span>
              <select
                value={filters.sort}
                onChange={(event) => setFilter('sort', event.target.value)}
                className="field min-h-11 w-auto cursor-pointer pr-2 text-[0.9375rem]"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {activeFilters.length > 0 && (
            <ul aria-label="Active filters" className="mb-6 flex flex-wrap items-center gap-2">
              {activeFilters.map((filter) => (
                <li key={filter.id}>
                  <button
                    type="button"
                    onClick={filter.remove}
                    aria-label={`Remove filter: ${filter.label}`}
                    className="flex min-h-10 items-center gap-2 bg-mist px-3 text-sm font-medium transition-colors hover:bg-line"
                  >
                    {filter.label}
                    <X size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-link min-h-10 px-2 text-sm"
                >
                  Clear all filters
                </button>
              </li>
            </ul>
          )}

          <h2 className="sr-only">Products</h2>
          {visibleProducts.length > 0 ? (
            <ProductGrid products={visibleProducts} priorityCount={4} />
          ) : (
            <EmptyState
              icon={SearchX}
              title="No results found"
              headingLevel="h2"
              message="Try a shorter word, or remove a filter to see more products."
            >
              <button type="button" onClick={clearFilters} className="btn btn-primary">
                Clear all filters
              </button>
              <Link to="/shop" className="btn btn-outline">
                See All Products
              </Link>
            </EmptyState>
          )}
        </div>
      </div>

      <Drawer
        isOpen={isDrawerOpen}
        title="Filters"
        side="right"
        onClose={() => setIsDrawerOpen(false)}
        footer={
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={clearFilters} className="btn btn-outline px-2">
              Clear all
            </button>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              className="btn btn-primary px-2"
            >
              Show {resultText}
            </button>
          </div>
        }
      >
        <FilterSidebar shop={shop} />
      </Drawer>
    </div>
  )
}

export default ShopPage
