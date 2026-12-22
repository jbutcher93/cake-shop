import { Link } from 'react-router-dom'

export function EnquirePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-olive">Enquiries</p>
      <h1 className="mt-4 font-display text-5xl font-medium leading-[0.95] text-crust sm:text-6xl">
        Let&apos;s talk cake.
      </h1>
      <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
        Our guest enquiry form is next on the build list. Soon you&apos;ll be able to share
        your occasion, date and ideas here without needing an account.
      </p>

      <div className="mt-10 rounded-2xl border border-line bg-card p-6 shadow-soft sm:p-8">
        <h2 className="font-display text-3xl leading-none text-crust">
          While we finish the form
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Have a look through the gallery for inspiration. Every cake is made to order, and
          custom flavours and designs are welcome.
        </p>
        <Link
          to="/gallery"
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-olive px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-olive-dark"
        >
          Browse the gallery
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </Link>
      </div>
    </div>
  )
}
