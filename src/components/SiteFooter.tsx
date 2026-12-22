import { Link } from 'react-router-dom'
import { BrandMark } from './BrandMark'

const footerLinks = [
  { to: '/', label: 'Home' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/enquire', label: 'Enquire' },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-cream-light">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_0.8fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Cake Shop — home">
            <BrandMark className="h-11 w-11" />
            <span className="flex flex-col">
              <span className="font-display text-2xl font-semibold leading-none tracking-wide text-crust">
                Cake Shop
              </span>
              <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-olive">
                Artisan Bakehouse
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            Rustic cakes, baked by hand in small batches and made to order for the moments
            worth gathering for.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-olive">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-charcoal/80 transition-colors hover:text-crust">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-olive">
            Good to know
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Everything is made to order. Please share dietary requirements, allergies and your
            ideal collection or delivery date when you enquire.
          </p>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} Cake Shop. All rights reserved.</p>
          <p>Baked slowly. Shared happily.</p>
        </div>
      </div>
    </footer>
  )
}
