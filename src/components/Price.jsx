import { formatPrice, getDiscountPercent } from '../utils/pricing'

function Price({ product, isLarge = false }) {
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${isLarge ? 'text-lg' : 'text-sm'}`}>
      <span className={`font-bold text-ink ${isLarge ? 'text-3xl' : 'text-base'}`}>
        <span className="sr-only">Price </span>
        {formatPrice(product.price)}
      </span>
      <s className="text-muted">
        <span className="sr-only">Original price </span>
        {formatPrice(product.originalPrice)}
      </s>
      <span className="font-semibold text-accent-deep">
        {getDiscountPercent(product)}% off
      </span>
    </p>
  )
}

export default Price
