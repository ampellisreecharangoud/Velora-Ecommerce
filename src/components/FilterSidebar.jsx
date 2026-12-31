import { useId } from 'react'
import { PRICE_RANGES } from '../utils/productFilters'

function FilterGroup({ title, children }) {
  return (
    <fieldset className="border-b border-line py-5 first:pt-0 last:border-b-0">
      <legend className="float-left mb-2 w-full font-semibold text-ink">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  )
}

// The same filters are used in the desktop sidebar and the mobile drawer.
// "shop" is the object returned by the useProductFilters hook.
function FilterSidebar({ shop }) {
  const { filters, categories, sizes, toggleFilter, setFilter } = shop
  const id = useId()

  return (
    <div>
      <FilterGroup title="Category">
        {categories.map((category) => (
          <label key={category} className="flex min-h-9 cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={filters.categories.includes(category)}
              onChange={() => toggleFilter('category', category)}
              className="size-[1.125rem] accent-ink"
            />
            {category}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {[{ id: '', label: 'Any price' }, ...PRICE_RANGES].map((range) => (
          <label key={range.id} className="flex min-h-9 cursor-pointer items-center gap-3">
            <input
              type="radio"
              name={`${id}-price`}
              checked={filters.price === range.id}
              onChange={() => setFilter('price', range.id)}
              className="size-[1.125rem] accent-ink"
            />
            {range.label}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="flex flex-wrap gap-2 pt-1">
          {sizes.map((size) => (
            <label
              key={size}
              className="flex min-h-10 min-w-10 cursor-pointer items-center justify-center border border-field px-2.5 text-sm transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink"
            >
              <input
                type="checkbox"
                checked={filters.sizes.includes(size)}
                onChange={() => toggleFilter('size', size)}
                className="sr-only"
              />
              {size}
            </label>
          ))}
        </div>
      </FilterGroup>
    </div>
  )
}

export default FilterSidebar
