import { Link } from 'react-router-dom'
import { CakeArt } from '../components/CakeArt'
import { CakeCard } from '../components/CakeCard'
import { sampleCakes } from '../data/sampleCakes'

const featuredCakes = sampleCakes.filter((cake) => cake.featured)

const highlights = [
  {
    number: '01',
    title: 'Made to order',
    copy: 'Every cake is baked for your occasion, never pulled from a shelf.',
  },
  {
    number: '02',
    title: 'Seasonal ingredients',
    copy: 'Fresh fruit, real butter and flavours that follow the time of year.',
  },
  {
    number: '03',
    title: 'Small batches',
    copy: 'Unhurried baking in batches small enough to care for every detail.',
  },
]

export function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-olive/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 rounded-full bg-crust/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-olive">
              Artisan bakehouse
            </p>
            <h1 className="mt-5 font-display text-[3.6rem] font-medium leading-[0.9] tracking-tight text-crust sm:text-7xl lg:text-[5.4rem]">
              Baked slowly.
              <span className="block italic text-crust/90">Shared happily.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Rustic cakes, made by hand in small batches with honest ingredients and
              seasonal fruit. Made to order for the moments worth gathering for.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center rounded-lg bg-olive px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-olive-dark"
              >
                Explore the gallery
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </Link>
              <Link
                to="/enquire"
                className="inline-flex items-center justify-center rounded-lg border border-crust/40 px-6 py-3.5 text-sm font-semibold text-crust transition-colors hover:border-crust hover:bg-card"
              >
                Start an enquiry
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] border border-line bg-[#e6d4bb] shadow-soft">
              <CakeArt variant="berry" className="aspect-[4/3] w-full" />
            </div>
            <div className="absolute left-5 top-5 rounded-full bg-cream-light/95 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-crust shadow-sm">
              Made to order
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-line bg-cream-light px-5 py-4 shadow-soft sm:block lg:-left-6">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-olive">
                From our kitchen
              </p>
              <p className="mt-1 font-display text-2xl leading-none text-crust">
                Small batches, real ingredients
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-cream-light/70">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3 sm:px-8 sm:py-12">
          {highlights.map((item) => (
            <div key={item.number} className="flex gap-4">
              <span className="font-display text-2xl font-semibold leading-none text-olive/80">
                {item.number}
              </span>
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-crust">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-olive">
              From the kitchen
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-none text-crust sm:text-5xl">
              A few favourites
            </h2>
          </div>
          <Link
            to="/gallery"
            className="w-fit text-sm font-semibold text-olive underline-offset-4 hover:underline"
          >
            View the full gallery<span aria-hidden="true"> →</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCakes.map((cake) => (
            <CakeCard key={cake.id} cake={cake} />
          ))}
        </div>
      </section>

      <section className="bg-olive text-cream">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-14">
          <h2 className="font-display text-4xl font-medium leading-[0.98] sm:text-5xl">
            Honest ingredients.
            <span className="block italic text-cream/85">Unhurried baking.</span>
          </h2>
          <div>
            <p className="text-base leading-relaxed text-cream/85">
              We keep things simple: good butter, seasonal fruit, proper vanilla and the
              time it takes to bake each cake properly. The result is something rustic,
              generous and made to feel like yours.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center rounded-lg border border-cream/45 px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              More about our baking
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="rounded-[2rem] border border-line bg-card px-6 py-12 text-center shadow-soft sm:px-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-olive">
            Planning something lovely?
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-medium leading-[0.98] text-crust sm:text-5xl">
            Let&apos;s make it a cake worth gathering for.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
            Tell us about your occasion, date and ideas. We&apos;ll help with the rest.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/enquire"
              className="inline-flex items-center justify-center rounded-lg bg-olive px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-olive-dark"
            >
              Start an enquiry
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center rounded-lg border border-crust/40 px-6 py-3.5 text-sm font-semibold text-crust transition-colors hover:border-crust hover:bg-cream-light"
            >
              Browse the gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
