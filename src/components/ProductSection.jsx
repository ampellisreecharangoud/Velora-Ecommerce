import { Link } from 'react-router-dom'
import { collections, getCollectionProducts } from '../data/products'
import ProductCard from './ProductCard'
import { GRID_STYLE } from './ProductGrid'

// One home page row, such as New Arrivals, with a link to the full list.
function ProductSection({ collectionId, isShaded = false }) {
  const collection = collections.find((item) => item.id === collectionId)
  const products = getCollectionProducts(collectionId).slice(0, 4)
  const headingId = `${collectionId}-heading`

  return (
    <section aria-labelledby={headingId} className={isShaded ? 'bg-mist py-16' : ''}>
      <div className="container-page">
        <div className="mb-7 flex items-end justify-between gap-4">
          <h2 id={headingId} className="section-title">
            {collection.name}
          </h2>
          <Link
            to={`/shop?collection=${collectionId}`}
            aria-label={`View all: ${collection.name}`}
            className="text-link shrink-0 py-2"
          >
            View all
          </Link>
        </div>
        {/* With 3 columns, the fourth card would sit alone in a second row. */}
        <ul className={GRID_STYLE}>
          {products.map((product) => (
            <li key={product.id} className="flex *:w-full md:max-lg:last:hidden">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProductSection
