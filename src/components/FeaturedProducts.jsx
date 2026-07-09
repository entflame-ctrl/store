import { featuredProducts } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

function ProductCard({ p }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl glass p-3 transition-all duration-500 hover:-translate-y-2 hover:border-neon/30 hover:shadow-glow">
      {/* Image with zoom-on-hover */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-800">
        <span className="absolute left-3 top-3 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-neon backdrop-blur">
          {p.tag}
        </span>
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* Info */}
      <div className="flex items-end justify-between px-2 pb-1 pt-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">{p.category}</p>
          <h3 className="mt-1 font-display text-lg font-semibold">{p.name}</h3>
          <p className="mt-1 font-display text-electric-400">{p.price}</p>
        </div>
        <button
          aria-label={`Add ${p.name} to cart`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/5 text-white transition-all duration-300 hover:bg-gradient-to-br hover:from-neon hover:to-electric-600 hover:text-ink-950 group-hover:shadow-glow"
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
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
              Handpicked <span className="text-gradient-blue">Tech</span>
            </h2>
            <p className="mt-4 max-w-md text-white/55">
              The devices our Kathmandu customers love most — in stock and ready to ship today.
            </p>
          </div>
          <a
            href="#categories"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white/80 transition-colors hover:border-neon/40 hover:text-white"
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
