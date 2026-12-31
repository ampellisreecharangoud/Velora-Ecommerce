import { Link } from 'react-router-dom'
import { products } from '../data/products'
import { getDiscountPercent } from '../utils/pricing'
import ProductImage from './ProductImage'

const festiveCategories = ['Sarees', 'Kurtis', 'Ethnic Wear']

// The best discount is read from the catalogue, so the offer is always true.
const bestDiscount = Math.max(
  ...products
    .filter((product) => festiveCategories.includes(product.category))
    .map(getDiscountPercent),
)
const festivePath = `/women?${festiveCategories
  .map((category) => `category=${encodeURIComponent(category)}`)
  .join('&')}`

function SpecialOffers() {
  return (
    <section aria-labelledby="offers-heading" className="container-page">
      <h2 id="offers-heading" className="section-title mb-7">
        Special Offers
      </h2>
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[2fr_1fr]">
        <div className="grid bg-accent text-ink sm:grid-cols-2">
          <div className="flex flex-col items-start justify-center p-7 sm:p-10">
            <h3 className="text-4xl leading-none font-medium tracking-tight lg:text-5xl">
              The Festive Edit
            </h3>
            <p className="mt-4 text-lg">
              Sarees, kurtis, and ethnic wear with up to {bestDiscount}% off.
            </p>
            <Link to={festivePath} className="btn btn-primary mt-8">
              Shop the Edit
            </Link>
          </div>
          <ProductImage
            photo={28405816}
            alt="Woman in a green embroidered lehenga"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="max-sm:aspect-[5/4] [&_img]:object-[50%_45%]"
          />
        </div>

        <div className="flex flex-col items-start justify-center bg-ink p-7 text-white sm:p-10">
          <h3 className="text-4xl leading-none font-medium tracking-tight text-white lg:text-5xl">
            Under ₹1,000
          </h3>
          <p className="mt-4 text-lg text-[#dcdcdc]">
            Everyday pieces for the whole family, all at three-digit prices.
          </p>
          <Link
            to="/shop?price=under-1000"
            className="btn btn-accent mt-8 focus-visible:outline-white"
          >
            Shop Under ₹1,000
          </Link>
        </div>
      </div>
    </section>
  )
}

export default SpecialOffers
