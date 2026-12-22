import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BrandMark } from './BrandMark'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
]

function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'relative py-1 text-sm font-semibold tracking-wide transition-colors',
    isActive ? 'text-crust' : 'text-charcoal/75 hover:text-crust',
    isActive
      ? 'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-crust'
      : '',
  ].join(' ')
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
          aria-label="Cake Shop — home"
        >
          <BrandMark className="h-11 w-11 shrink-0" />
          <span className="flex flex-col">
            <span className="font-display text-[1.7rem] font-semibold leading-none tracking-wide text-crust">
              Cake Shop
            </span>
            <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-olive">
              Artisan Bakehouse
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/enquire"
            className="rounded-lg bg-olive px-5 py-2.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-olive-dark"
          >
            Enquire
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-charcoal transition-colors hover:border-crust md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          {open ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-line/70 bg-cream-light px-5 pb-6 pt-3 shadow-soft md:hidden"
        >
          <div className="flex flex-col">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-lg px-3 py-3 text-base font-semibold transition-colors',
                    isActive
                      ? 'bg-card text-crust'
                      : 'text-charcoal/80 hover:bg-card hover:text-crust',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/enquire"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-lg bg-olive px-5 py-3 text-center text-base font-semibold text-cream transition-colors hover:bg-olive-dark"
            >
              Start an enquiry
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
