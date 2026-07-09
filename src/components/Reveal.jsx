import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Fade + rise on scroll into view. `stagger` animates direct children.
 */
export default function Reveal({
  children,
  className = '',
  y = 40,
  delay = 0,
  stagger = 0,
  as: Tag = 'div',
}) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      const targets = stagger ? el.children : el
      gsap.set(targets, { opacity: 0, y: reduce ? 0 : y })
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: 'power3.out',
        stagger: stagger || 0,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [y, delay, stagger])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}
