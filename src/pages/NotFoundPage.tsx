import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-5 py-24 text-center sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-olive">
        Page not found
      </p>
      <h1 className="mt-4 font-display text-5xl font-medium leading-[0.95] text-crust sm:text-6xl">
        This slice has gone missing.
      </h1>
      <p className="mt-5 text-base leading-relaxed text-muted">
        The page you were looking for isn&apos;t here, but there&apos;s plenty more cake in
        the gallery.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-lg bg-olive px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-olive-dark"
      >
        Back to home
      </Link>
    </div>
  )
}
