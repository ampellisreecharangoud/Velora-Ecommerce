import ProductCard from './ProductCard'

// 2 columns on phones, 3 on tablets, and 4 on laptops and desktops.
export const GRID_STYLE =
  'grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4'

function ProductGrid({ products, priorityCount = 0 }) {
  return (
    <ul className={GRID_STYLE}>
      {products.map((product, index) => (
        <li key={product.id} className="flex *:w-full">
          <ProductCard product={product} isPriority={index < priorityCount} />
        </li>
      ))}
    </ul>
  )
}

export default ProductGrid
