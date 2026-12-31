// Grey shapes shown while a page is downloading.

function CardSkeleton() {
  return (
    <div>
      <div className="skeleton aspect-[3/4]" />
      <div className="skeleton mt-3 h-4 w-2/3" />
      <div className="skeleton mt-2 h-4 w-1/2" />
      <div className="skeleton mt-4 h-11" />
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="container-page py-10" role="status">
      <span className="sr-only">Loading</span>
      <div className="skeleton h-10 w-56" />
      <div className="skeleton mt-4 h-5 w-80 max-w-full" />
      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <CardSkeleton key={index} />
        ))}
      </div>
    </div>
  )
}
