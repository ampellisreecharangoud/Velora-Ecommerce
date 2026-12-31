// Pure functions: they only depend on their inputs, which makes them easy to test.

export const PRICE_RANGES = [
  { id: 'under-1000', label: 'Under ₹1,000', min: 0, max: 999 },
  { id: '1000-1999', label: '₹1,000 to ₹1,999', min: 1000, max: 1999 },
  { id: '2000-3999', label: '₹2,000 to ₹3,999', min: 2000, max: 3999 },
  { id: 'over-4000', label: '₹4,000 and above', min: 4000, max: Infinity },
]

export const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'popularity', label: 'Popularity' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
]

// "T-Shirts" becomes "tshirts", so "tshirt" and "t-shirt" both match.
function normalise(text) {
  return text.toLowerCase().replace(/[-']/g, '')
}

// Every word in the search must match the start of a word in the product.
// Matching from the start means that "men" does not also find "women".
export function matchesSearch(product, searchText) {
  // "t shirt" with a space means the same as "t-shirt"
  const query = normalise(searchText).replace(/\bt shirt/g, 'tshirt')
  const searchWords = query.split(/\s+/).filter(Boolean)

  const productWords = normalise(
    [
      product.name,
      product.category,
      product.department,
      product.fabric,
      product.keywords ?? '',
    ].join(' '),
  ).split(/[\s,]+/)

  return searchWords.every((searchWord) =>
    productWords.some((productWord) => productWord.startsWith(searchWord)),
  )
}

export function filterProducts(products, filters) {
  const range = PRICE_RANGES.find((item) => item.id === filters.price)

  return products.filter((product) => {
    if (filters.search && !matchesSearch(product, filters.search)) return false
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false
    }
    if (range && (product.price < range.min || product.price > range.max)) return false
    if (
      filters.sizes.length > 0 &&
      !product.sizes.some((size) => filters.sizes.includes(size))
    ) {
      return false
    }
    return true
  })
}

export function sortProducts(products, sort) {
  const sorted = [...products] // Copy first, because sort() changes the array.
  if (sort === 'popularity') sorted.sort((a, b) => b.popularity - a.popularity)
  if (sort === 'price-low') sorted.sort((a, b) => a.price - b.price)
  if (sort === 'price-high') sorted.sort((a, b) => b.price - a.price)
  return sorted
}

export function getCategories(products) {
  return [...new Set(products.map((product) => product.category))]
}

const LETTER_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

// Gives each kind of size a position: letters, baby months, kids years, the rest.
function getSizeGroup(size) {
  if (LETTER_SIZES.includes(size)) return 0
  if (/\dM$/.test(size)) return 1
  if (/\dY$/.test(size)) return 2
  return 3
}

// Returns every size once, in the order a shopper would expect.
export function getSizes(products) {
  const sizes = [...new Set(products.flatMap((product) => product.sizes))]
  return sizes.sort((a, b) => {
    const groupDifference = getSizeGroup(a) - getSizeGroup(b)
    if (groupDifference !== 0) return groupDifference
    if (getSizeGroup(a) === 0) return LETTER_SIZES.indexOf(a) - LETTER_SIZES.indexOf(b)
    return a.localeCompare(b, undefined, { numeric: true })
  })
}
