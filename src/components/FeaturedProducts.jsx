import { featuredProducts } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

function ProductCard({ p }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-cream-300 bg-cream-50 p-3 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:border-clay-300 hover:shadow-soft-lg">
      {/* Image with zoom-on-hover */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream-200">
        <span className="absolute left-3 top-3 z-10 rounded-full border border-cream-300 bg-cream-50/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-clay-500 backdrop-blur">
          {p.tag}
        </span>
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bark-900/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* Info */}
      <div className="flex items-end justify-between px-2 pb-1 pt-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-bark-400">{p.category}</p>
          <h3 className="mt-1 font-tenor text-lg text-bark-900">{p.name}</h3>
          <p className="mt-1 font-display font-semibold text-clay-500">{p.price}</p>
        </div>
        <button
          aria-label={`Add ${p.name} to cart`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream-200 text-bark-700 transition-all duration-300 hover:bg-gradient-to-br hover:from-clay-400 hover:to-clay-600 hover:text-white"
        >
          <Icon name="cart" className="h-5 w-5" />
        </button>
      </div>
    </article>
  )
}

export default function FeaturedProducts() {
  return (
    <section id="products" className="relative py-24 md:py-32">
      <div className="container-x">
        <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow">Featured</span>
            <h2 className="mt-3 font-tenor text-4xl tracking-tight text-cream-50 md:text-5xl">
              Handpicked <span className="text-clay-400">Tech</span>
            </h2>
            <p className="mt-4 max-w-md text-cream-300/70">
              The devices our Kathmandu customers love most — in stock and ready to ship today.
            </p>
          </div>
          <a
            href="#categories"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-cream-200 transition-colors hover:border-clay-400/50 hover:text-white"
          >
            View all categories
            <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>

        <Reveal
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.12}
          y={50}
        >
          {featuredProducts.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
