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
        <Reveal className="relative mb-20 overflow-hidden rounded-[2rem] glass-strong px-8 py-14 text-center md:px-16">
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-electric-500/25 blur-[100px]" />
          </div>
          <span className="eyebrow">Get in touch</span>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight md:text-5xl">
            Ready to power up your <span className="text-gradient-blue">digital life?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/55">
            Visit our showroom in New Road, Kathmandu or reach out — our team replies within hours.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+9771000000"
              className="btn-glow bg-gradient-to-r from-electric-500 to-electric-600 shadow-glow hover:shadow-glow-lg"
            >
              Call Us Now
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@prakashelectronics.com"
              className="btn-glow border border-white/15 bg-white/5 hover:border-neon/40"
            >
              <Icon name="mail" className="h-4 w-4" /> Email Us
            </a>
          </div>
        </Reveal>

        {/* Link grid */}
        <div className="grid gap-12 pb-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon to-electric-600 font-display text-lg font-bold text-ink-950 shadow-glow">
                P
              </span>
              <span className="leading-tight">
                <span className="block font-display text-base font-bold">Prakash</span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-white/50">
                  Electronic Store
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              Kathmandu's destination for premium, genuine electronics since 2010.
            </p>

            <div className="mt-6 space-y-3 text-sm text-white/60">
              <p className="flex items-center gap-3">
                <Icon name="map" className="h-4 w-4 text-neon" /> New Road, Kathmandu 44600, Nepal
              </p>
              <p className="flex items-center gap-3">
                <Icon name="phone" className="h-4 w-4 text-neon" /> +977 1 000 0000
              </p>
              <p className="flex items-center gap-3">
                <Icon name="mail" className="h-4 w-4 text-neon" /> hello@prakashelectronics.com
              </p>
            </div>

            <div className="mt-6 flex gap-3">
              {['facebook', 'instagram', 'x', 'youtube'].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all duration-300 hover:border-neon/40 hover:text-neon"
                >
                  <Social name={s} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white/80">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/50 transition-colors hover:text-neon"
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
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/40 md:flex-row">
          <p>© 2026 Prakash Electronic Store. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white/70">Privacy</a>
            <a href="#" className="transition-colors hover:text-white/70">Terms</a>
            <a href="#" className="transition-colors hover:text-white/70">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
