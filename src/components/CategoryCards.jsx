import { Link } from 'react-router-dom'
import ProductImage from './ProductImage'

const cards = [
  { name: 'Shop Men', path: '/men', photo: 14072176, note: 'Shirts, denim, and outerwear' },
  { name: 'Shop Women', path: '/women', photo: 7326221, note: 'Dresses, sarees, and bags' },
  { name: 'Shop Kids', path: '/kids', photo: 1620760, note: 'Easy pieces for busy days' },
]

function CategoryCards() {
  return (
    <section aria-label="Shop by department" className="container-page pt-4 sm:pt-6">
      <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
        {cards.map((card) => (
          <li key={card.path}>
            <Link to={card.path} className="group relative block">
              <ProductImage
                photo={card.photo}
                alt=""
                sizes="(min-width: 640px) 33vw, 100vw"
                className="max-sm:aspect-[5/4] [&_img]:object-[50%_18%] [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.03]"
              />
              <span className="absolute bottom-0 left-0 bg-white pt-4 pr-6">
                <span className="block font-display text-2xl font-medium text-ink underline decoration-transparent decoration-2 underline-offset-8 transition-colors group-hover:decoration-accent lg:text-3xl">
                  {card.name}
                </span>
                <span className="mt-1 block text-sm text-muted">{card.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryCards
