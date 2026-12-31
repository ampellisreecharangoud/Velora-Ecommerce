import Benefits from '../components/Benefits'
import CategoryCards from '../components/CategoryCards'
import HeroBanner from '../components/HeroBanner'
import ProductSection from '../components/ProductSection'
import SpecialOffers from '../components/SpecialOffers'
import { usePageTitle } from '../hooks/usePageTitle'

function HomePage() {
  usePageTitle('')

  return (
    <>
      <HeroBanner />
      <CategoryCards />
      <div className="mt-20 space-y-20">
        <ProductSection collectionId="new" />
        <ProductSection collectionId="trending" isShaded />
        <ProductSection collectionId="bestsellers" />
        <SpecialOffers />
        <Benefits />
      </div>
    </>
  )
}

export default HomePage
