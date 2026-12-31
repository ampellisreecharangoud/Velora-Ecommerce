// Shown when a list has nothing in it. Buttons go inside as children.
// Use headingLevel="h2" when the page already has a main heading.
function EmptyState({ icon: Icon, title, message, headingLevel: Heading = 'h1', children }) {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center sm:py-24">
      {/* The icon sits in the "V" shape used for the discount tags */}
      <div
        aria-hidden="true"
        className="v-tag flex h-32 w-24 items-start justify-center bg-accent pt-9 text-ink"
      >
        <Icon size={36} strokeWidth={1.4} />
      </div>
      <Heading className="mt-7 text-3xl font-medium tracking-tight">{title}</Heading>
      <p className="mt-2 max-w-md text-muted">{message}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  )
}

export default EmptyState
