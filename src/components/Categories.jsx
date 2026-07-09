import { categories } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function Categories() {
  return (
    <section id="categories" className="relative py-24 md:py-32">
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <span className="eyebrow">Browse</span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold tracking-tight md:text-5xl">
            Shop by <span className="text-gradient-blue">Category</span>
          </h2>
        </Reveal>

        <Reveal className="grid auto-rows-[16rem] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.1} y={50}>
          {categories.map((c) => (
            <a
              key={c.name}
              href="#products"
              className={`group relative overflow-hidden rounded-3xl glass ${c.span}`}
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-neon/40" />

              <div className="relative flex h-full flex-col justify-end p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-neon">{c.count}</p>
                <div className="mt-2 flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold md:text-3xl">{c.name}</h3>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:translate-x-1 group-hover:border-neon/50 group-hover:bg-neon group-hover:text-ink-950">
                    <Icon name="arrow" className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
