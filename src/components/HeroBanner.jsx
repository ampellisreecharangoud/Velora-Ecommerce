import { Link } from 'react-router-dom'
import { getPhotoUrl } from '../utils/images'

const photos = [
  { id: 28512776, alt: 'Smiling woman in a long white kurta against a warm tan wall' },
  { id: 842811, alt: 'Man in a camel coat, dark turtleneck, and glasses' },
]

function HeroBanner() {
  return (
    <section className="grid bg-mist lg:h-[min(46rem,calc(100dvh-6.5rem))] lg:grid-cols-[1.05fr_1.35fr]">
      <div className="flex flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:py-10 lg:pr-8 lg:pl-10 xl:pl-[max(2.5rem,calc((100vw-90rem)/2+2.5rem))]">
        <h1 className="text-[clamp(3rem,6.4vw,6.25rem)] leading-[0.94] font-medium tracking-[-0.03em]">
          Wear Your Confidence.
        </h1>
        <p className="mt-6 text-lg sm:text-xl">Discover fashion that defines you.</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link to="/shop" className="btn btn-primary px-10">
            Shop Now
          </Link>
          <Link to="/shop?collection=new" className="text-link py-2">
            See New Arrivals
          </Link>
        </div>
      </div>

      {/* On phones the photos come first, above the headline. */}
      <div className="order-first grid h-[58dvh] max-h-[34rem] min-h-72 grid-cols-2 lg:order-none lg:h-auto lg:max-h-none">
        {photos.map((photo) => (
          <div key={photo.id} className="relative overflow-hidden bg-accent/40">
            <img
              src={getPhotoUrl(photo.id, 720, 1.5)}
              srcSet={`${getPhotoUrl(photo.id, 400, 1.5)} 400w, ${getPhotoUrl(photo.id, 720, 1.5)} 720w, ${getPhotoUrl(photo.id, 1200, 1.5)} 1200w`}
              sizes="(min-width: 1024px) 29vw, 50vw"
              alt={photo.alt}
              width="720"
              height="1080"
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[50%_20%]"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default HeroBanner
