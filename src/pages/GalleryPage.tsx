import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CakeCard } from '../components/CakeCard'
import { sampleCakes, type CakeCategory } from '../data/sampleCakes'

type Filter = CakeCategory | 'All'

const filters: Filter[] = ['All', 'Celebration', 'Seasonal', 'Cupcakes']

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')
  const visibleCakes =
    activeFilter === 'All'
      ? sampleCakes
      : sampleCakes.filter((cake) => cake.category === activeFilter)

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-olive">
          The cake gallery
        </p>
        <h1 className="mt-4 font-display text-5xl font-medium leading-[0.95] text-crust sm:text-6xl">
          A taste of what we bake
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          From celebration layers to seasonal bakes and boxes of cupcakes. Every cake is made
          to order, so use these as a starting point and tell us what you have in mind.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter cakes by category">
        {filters.map((filter) => {
          const isActive = activeFilter === filter
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
              className={[
                'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                isActive
                  ? 'border-olive bg-olive text-cream'
                  : 'border-line bg-cream-light text-charcoal/75 hover:border-crust/50 hover:text-crust',
              ].join(' ')}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <p className="mt-5 text-sm text-muted" aria-live="polite">
        Showing {visibleCakes.length} {visibleCakes.length === 1 ? 'cake' : 'cakes'}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCakes.map((cake) => (
          <CakeCard key={cake.id} cake={cake} />
        ))}
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-card px-6 py-8 shadow-soft sm:flex-row sm:items-center sm:px-8">
        <div>
          <h2 className="font-display text-3xl leading-none text-crust">
            Looking for something different?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Custom flavours and designs are welcome. Tell us what you have in mind.
          </p>
        </div>
        <Link
          to="/enquire"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-olive px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-olive-dark"
        >
          Start an enquiry
        </Link>
      </div>
    </div>
  )
}
