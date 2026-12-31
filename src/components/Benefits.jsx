import { Banknote, LockKeyhole, ShoppingBag, Truck } from 'lucide-react'
import { FREE_DELIVERY_LIMIT } from '../data/site'
import { formatPrice } from '../utils/pricing'

// Every benefit describes something that this site really does.
const benefits = [
  {
    icon: Truck,
    title: 'Free delivery',
    text: `On every order of ${formatPrice(FREE_DELIVERY_LIMIT)} or more.`,
  },
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    text: 'Try the demo checkout. No card details are needed.',
  },
  {
    icon: ShoppingBag,
    title: 'Your cart waits for you',
    text: 'Close the tab and come back. Your cart will still be there.',
  },
  {
    icon: LockKeyhole,
    title: 'Secure login',
    text: 'Accounts are handled by Firebase, never by this site.',
  },
]

function Benefits() {
  return (
    <section aria-label="Why shop with VELORA" className="container-page">
      <ul className="grid gap-x-8 gap-y-8 border-y border-line py-10 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <li key={benefit.title} className="flex gap-4">
            <benefit.icon
              size={26}
              strokeWidth={1.5}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-accent-deep"
            />
            <div>
              <h3 className="font-sans font-semibold">{benefit.title}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">{benefit.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Benefits
