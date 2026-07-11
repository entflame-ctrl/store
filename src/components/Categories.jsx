import { categories } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function Categories() {
  return (
    <section id="categories" className="relative py-24 md:py-32">
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <span className="eyebrow">Browse</span>
          <h2 className="mx-auto mt-3 max-w-2xl font-tenor text-4xl tracking-tight text-cream-50 md:text-5xl">
            Shop by <span className="text-clay-400">Category</span>
          </h2>
        </Reveal>

        <Reveal className="grid auto-rows-[16rem] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.1} y={50}>
          {categories.map((c) => (
            <a
              key={c.name}
              href="#products"
              className={`group relative overflow-hidden rounded-3xl border border-cream-300 bg-cream-200 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg ${c.span}`}
            >
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bark-900/85 via-bark-900/25 to-transparent" />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-bark-900/5 transition-all duration-500 group-hover:ring-clay-400/50" />

              <div className="relative flex h-full flex-col justify-end p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-clay-300">{c.count}</p>
                <div className="mt-2 flex items-center justify-between">
                  <h3 className="font-tenor text-2xl text-cream-50 md:text-3xl">{c.name}</h3>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-cream-50/25 bg-cream-50/10 text-cream-50 backdrop-blur transition-all duration-300 group-hover:translate-x-1 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-white">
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
