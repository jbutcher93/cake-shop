import { Link } from 'react-router-dom'
import { CakeArt } from '../components/CakeArt'

const values = [
  {
    title: 'Real ingredients',
    copy: 'Proper butter, fresh eggs, real vanilla and seasonal fruit — nothing that needs a long ingredient list.',
  },
  {
    title: 'Baked to order',
    copy: 'Your cake is planned and baked for your date, so it reaches you fresh and at its best.',
  },
  {
    title: 'Made by hand',
    copy: 'Small batches mean careful decorating, honest finishes and a cake that feels personal.',
  },
]

export function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-olive">
            Our baking
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium leading-[0.94] text-crust sm:text-6xl">
            A small bakehouse with a soft spot for the handmade.
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
            Cake Shop began with a simple idea: a proper homemade cake should feel generous,
            unfussy and made for the people around the table. We bake in small batches,
            using real ingredients and taking the time to get the details right.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Whether it&apos;s a celebration layer, a seasonal bake or a box of cupcakes, every
            order is made to order and finished by hand.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center rounded-lg bg-olive px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-olive-dark"
            >
              Browse the gallery
            </Link>
            <Link
              to="/enquire"
              className="inline-flex items-center justify-center rounded-lg border border-crust/40 px-6 py-3.5 text-sm font-semibold text-crust transition-colors hover:border-crust hover:bg-card"
            >
              Start an enquiry
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-line bg-[#e6d4bb] shadow-soft">
          <CakeArt variant="honey" className="aspect-[4/3] w-full" />
        </div>
      </div>

      <section className="mt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-olive">
          What matters here
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium leading-none text-crust sm:text-5xl">
          The way we like to bake
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="rounded-2xl border border-line bg-card p-6 shadow-soft sm:p-7"
            >
              <span className="font-display text-3xl font-semibold leading-none text-olive/80">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-3xl leading-none text-crust">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{value.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
