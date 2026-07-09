import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { heroProducts } from '../data'
import { Icon } from './Icons'

gsap.registerPlugin(ScrollTrigger)

/**
 * Apple-style sticky hero.
 * The section is pinned for (N) viewport-heights of scroll. As the user scrolls,
 * each product "chapter" fades/scales/slides out while the next slides in.
 * A GSAP timeline drives every chapter; scrub keeps it locked to scroll position.
 */
export default function Hero() {
  const root = useRef(null)
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const count = heroProducts.length

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context((self) => {
      const q = gsap.utils.selector(root)
      const cards = q('[data-product]')
      const texts = q('[data-text]')

      // Initial state: only first chapter visible.
      cards.forEach((card, i) => {
        gsap.set(card, {
          autoAlpha: i === 0 ? 1 : 0,
          scale: i === 0 ? 1 : 0.82,
          yPercent: i === 0 ? 0 : 12,
          rotate: i === 0 ? 0 : 6,
        })
      })
      texts.forEach((t, i) => {
        gsap.set(t, { autoAlpha: i === 0 ? 1 : 0, yPercent: i === 0 ? 0 : 24 })
      })

      if (reduce) {
        // Static: show first chapter, no pinning.
        return
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${(count - 1) * 100}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (st) => {
            setProgress(st.progress)
            const idx = Math.min(count - 1, Math.round(st.progress * (count - 1)))
            setActive(idx)
          },
        },
      })

      // Build a transition for each subsequent chapter.
      for (let i = 1; i < count; i++) {
        const prevCard = cards[i - 1]
        const nextCard = cards[i]
        const prevText = texts[i - 1]
        const nextText = texts[i]

        tl.addLabel(`step-${i}`)
          // Outgoing product
          .to(prevCard, { autoAlpha: 0, scale: 0.86, yPercent: -14, rotate: -6, duration: 0.5 }, `step-${i}`)
          .to(prevText, { autoAlpha: 0, yPercent: -28, duration: 0.4 }, `step-${i}`)
          // Incoming product
          .fromTo(
            nextCard,
            { autoAlpha: 0, scale: 0.82, yPercent: 14, rotate: 6 },
            { autoAlpha: 1, scale: 1, yPercent: 0, rotate: 0, duration: 0.6 },
            `step-${i}+=0.15`
          )
          .fromTo(
            nextText,
            { autoAlpha: 0, yPercent: 26 },
            { autoAlpha: 1, yPercent: 0, duration: 0.55 },
            `step-${i}+=0.2`
          )
      }

      // Gentle parallax float on the whole product stage.
      gsap.to(q('[data-stage]'), {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)

    return () => ctx.revert()
  }, [count])

  const current = heroProducts[active]

  return (
    <section id="home" ref={root} className="relative h-screen w-full overflow-hidden">
      {/* Ambient accent glow that tints to the active product color */}
      <div
        className="pointer-events-none absolute right-[8%] top-1/2 -z-0 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full blur-[120px] transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${current.accent}33, transparent 65%)` }}
      />

      <div className="container-x relative flex h-full items-center">
        <div className="grid w-full items-center gap-6 lg:grid-cols-2">
          {/* LEFT — text chapters (stacked, cross-faded) */}
          <div className="relative z-10 min-h-[22rem] pt-16 lg:pt-0">
            <div className="mb-8 flex items-center gap-4">
              <span className="font-display text-sm text-white/80">
                {current.index}
              </span>
              <span className="text-sm text-white/30">/ 0{count}</span>
              <span className="h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />
              <span className="eyebrow">{current.category}</span>
            </div>

            <div className="relative">
              {heroProducts.map((p, i) => (
                <div
                  key={p.id}
                  data-text
                  className="absolute inset-0"
                  style={{ position: i === 0 ? 'relative' : 'absolute' }}
                >
                  <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight">
                    <span className="text-gradient block">{p.title[0]}</span>
                    <span className="block text-white/30">{p.title[1]}</span>
                  </h1>
                  <p className="mt-6 max-w-md text-base leading-relaxed text-white/60 md:text-lg">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Static subheading + CTA (persistent across chapters) */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.querySelector('#products')
                  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80 })
                  else el?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-glow group bg-gradient-to-r from-electric-500 to-electric-600 shadow-glow hover:shadow-glow-lg"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Shop Now
                <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <div className="flex items-center gap-3 text-sm text-white/50">
                <span className="font-display text-lg font-semibold text-white">{current.price}</span>
                <span className="hidden sm:inline">· {current.name}</span>
              </div>
            </div>
          </div>

          {/* RIGHT — product stage (cross-fading images) */}
          <div data-stage className="relative flex h-[26rem] items-center justify-center lg:h-[38rem]">
            {heroProducts.map((p, i) => (
              <div
                key={p.id}
                data-product
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="relative">
                  <div
                    className="absolute inset-0 rounded-[2.5rem] blur-2xl"
                    style={{ background: `radial-gradient(circle, ${p.accent}44, transparent 70%)` }}
                  />
                  <img
                    src={p.image}
                    alt={p.name}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="relative z-10 max-h-[24rem] w-auto animate-float rounded-3xl object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.6)] lg:max-h-[34rem]"
                    style={{ animationDelay: `${i * 0.4}s` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right-edge chapter progress (matches reference) */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
        <span className="font-display text-xs text-white/70">01</span>
        <div className="relative h-40 w-px bg-white/15">
          <div
            className="absolute left-1/2 h-6 w-6 -translate-x-1/2 rounded-full border border-neon/50 bg-neon/10 shadow-glow transition-[top] duration-150"
            style={{ top: `calc(${progress * 100}% - 12px)` }}
          />
        </div>
        <span className="font-display text-xs text-white/40">0{count}</span>
      </div>

      {/* Scroll hint */}
      <div className="absolute inset-x-0 bottom-7 flex items-center justify-center gap-3 text-white/50">
        <Icon name="mouse" className="h-5 w-5 animate-bounce" />
        <span className="text-xs uppercase tracking-[0.3em]">Scroll to discover</span>
      </div>
    </section>
  )
}
