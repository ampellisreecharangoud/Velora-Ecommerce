import { useSearchParams } from 'react-router-dom'
import {
  filterProducts,
  getCategories,
  getSizes,
  PRICE_RANGES,
  SORT_OPTIONS,
  sortProducts,
} from '../utils/productFilters'

// Stores the filters in the page address, for example
// /women?category=Sarees&sort=price-low
// so they survive a refresh, work with the Back button, and can be shared.
export function useProductFilters(products) {
  const [params, setParams] = useSearchParams()

  const filters = {
    search: (params.get('q') ?? '').trim(),
    categories: params.getAll('category'),
    sizes: params.getAll('size'),
    price: params.get('price') ?? '',
    sort: params.get('sort') ?? 'featured',
  }

  function update(change) {
    const next = new URLSearchParams(params)
    change(next)
    setParams(next, {
      replace: true, // Do not add every click to the Back button history.
      preventScrollReset: true, // Stay at the same place on the page.
      flushSync: true, // Update at once, so checkboxes respond immediately.
    })
  }

  // For filters with one value: price, sort, and search.
  function setFilter(key, value) {
    update((next) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
  }

  // For filters with many values: category and size.
  function toggleFilter(key, value) {
    update((next) => {
      const current = next.getAll(key)
      next.delete(key)
      const updated = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
      updated.forEach((item) => next.append(key, item))
    })
  }

  function clearFilters() {
    update((next) => {
      for (const key of ['q', 'category', 'size', 'price']) next.delete(key)
    })
  }

  // One entry per active filter. Each knows how to remove itself.
  const activeFilters = [
    ...(filters.search
      ? [{ id: 'q', label: `“${filters.search}”`, remove: () => setFilter('q', '') }]
      : []),
    ...filters.categories.map((category) => ({
      id: `category-${category}`,
      label: category,
      remove: () => toggleFilter('category', category),
    })),
    ...PRICE_RANGES.filter((range) => range.id === filters.price).map((range) => ({
      id: 'price',
      label: range.label,
      remove: () => setFilter('price', ''),
    })),
    ...filters.sizes.map((size) => ({
      id: `size-${size}`,
      label: `Size ${size}`,
      remove: () => toggleFilter('size', size),
    })),
  ]

  const isKnownSort = SORT_OPTIONS.some((option) => option.id === filters.sort)

  return {
    filters: { ...filters, sort: isKnownSort ? filters.sort : 'featured' },
    visibleProducts: sortProducts(filterProducts(products, filters), filters.sort),
    categories: getCategories(products),
    sizes: getSizes(products),
    activeFilters,
    setFilter,
    toggleFilter,
    clearFilters,
  }
}
