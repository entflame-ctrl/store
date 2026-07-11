import { Icon, Social } from './Icons'
import Reveal from './Reveal'

const columns = [
  {
    title: 'Shop',
    links: ['Smartphones', 'Laptops', 'Headphones', 'Accessories', 'Gadgets'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Stores', 'Careers', 'Blog', 'Reviews'],
  },
  {
    title: 'Support',
    links: ['Contact', 'Warranty', 'Returns', 'EMI Plans', 'Track Order'],
  },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-16 border-t border-white/10 pt-20">
      <div className="container-x">
        {/* CTA band */}
        <Reveal className="relative mb-20 overflow-hidden rounded-[2rem] border border-cream-300 bg-cream-50 px-8 py-14 text-center shadow-soft md:px-16">
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-clay-400/15 blur-[100px]" />
          </div>
          <span className="eyebrow">Get in touch</span>
          <h2 className="mx-auto mt-4 max-w-2xl font-tenor text-3xl tracking-tight text-bark-900 md:text-5xl">
            Ready to power up your <span className="text-clay-500">digital life?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-bark-500">
            Visit our showroom in New Road, Kathmandu or reach out — our team replies within hours.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+9771000000"
              className="btn-glow bg-gradient-to-r from-clay-400 to-clay-600 text-white shadow-soft hover:shadow-soft-lg"
            >
              Call Us Now
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@prakashelectronics.com"
              className="btn-glow border border-cream-300 bg-cream-100 text-bark-700 hover:border-clay-300 hover:text-bark-900"
            >
              <Icon name="mail" className="h-4 w-4" /> Email Us
            </a>
          </div>
        </Reveal>

        {/* Link grid */}
        <div className="grid gap-12 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-clay-400 to-clay-600 font-tenor text-lg text-white shadow-soft">
                P
              </span>
              <span className="leading-tight">
                <span className="block font-tenor text-base uppercase tracking-[0.12em] text-cream-50">Prakash</span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-cream-300/60">
                  Electronic Store
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-300/70">
              Kathmandu's destination for premium, genuine electronics since 2010.
            </p>

            <div className="mt-6 space-y-3 text-sm text-cream-300/70">
              <p className="flex items-center gap-3">
                <Icon name="map" className="h-4 w-4 text-clay-400" /> New Road, Kathmandu 44600, Nepal
              </p>
              <p className="flex items-center gap-3">
                <Icon name="phone" className="h-4 w-4 text-clay-400" /> +977 1 000 0000
              </p>
              <p className="flex items-center gap-3">
                <Icon name="mail" className="h-4 w-4 text-clay-400" /> hello@prakashelectronics.com
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              {['facebook', 'instagram', 'x', 'youtube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-cream-300/70 transition-all duration-300 hover:border-clay-400/50 hover:text-clay-400"
                >
                  <Social name={s} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-tenor text-sm uppercase tracking-wider text-cream-50">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-cream-300/70 transition-colors hover:text-clay-400"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-cream-300/50 md:flex-row">
          <p>© 2026 Prakash Electronic Store. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-cream-200">Privacy</a>
            <a href="#" className="transition-colors hover:text-cream-200">Terms</a>
            <a href="#" className="transition-colors hover:text-cream-200">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
