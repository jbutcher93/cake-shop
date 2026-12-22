import { Link } from 'react-router-dom'
import type { SampleCake } from '../data/sampleCakes'
import { CakeArt } from './CakeArt'

interface CakeCardProps {
  cake: SampleCake
}

export function CakeCard({ cake }: CakeCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-soft transition-transform duration-300 hover:-translate-y-1">
      <div className="aspect-[4/3] overflow-hidden bg-[#e9dac5]">
        <CakeArt
          variant={cake.variant}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          {cake.category}
        </p>
        <h3 className="mt-2 font-display text-3xl leading-none text-crust">{cake.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{cake.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line/70 pt-4 text-sm">
          <span className="font-semibold text-charcoal">Made to order</span>
          <Link
            to="/enquire"
            className="text-right font-semibold text-olive underline-offset-4 hover:underline"
          >
            Enquire about this cake<span aria-hidden="true"> →</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
