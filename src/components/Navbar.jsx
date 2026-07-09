import { useEffect, useState } from 'react'
import { Icon } from './Icons'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Categories', href: '#categories' },
  { label: 'Contact', href: '#contact' },
]

function scrollTo(href) {
  const el = document.querySelector(href)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollTo(href)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`pointer-events-auto flex w-full max-w-[1400px] items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 md:px-7 ${
          scrolled ? 'glass-strong shadow-card' : 'border border-transparent bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#home" onClick={(e) => go(e, '#home')} className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-neon to-electric-600 font-display text-lg font-bold text-ink-950 shadow-glow">
            P
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wide">Prakash</span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-white/50">
              Electronic Store
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="group relative rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute inset-x-4 bottom-1.5 h-px scale-x-0 bg-gradient-to-r from-neon to-electric-500 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 transition-colors hover:border-neon/40 hover:text-white md:inline-flex">
            <Icon name="cart" className="h-4 w-4" />
            Cart <span className="text-white/40">(0)</span>
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-neon/40 md:hidden"
            aria-label="Toggle menu"
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`pointer-events-auto fixed inset-x-4 top-20 z-40 origin-top rounded-2xl p-4 transition-all duration-300 md:hidden glass-strong ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none -translate-y-3 scale-95 opacity-0'
        }`}
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="block rounded-xl px-4 py-3 text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-neon to-electric-600 px-4 py-3 font-semibold text-ink-950">
              <Icon name="cart" className="h-4 w-4" /> View Cart
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
