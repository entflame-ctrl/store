import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * Project detail overlay.
 *
 * Rendered on top of the (now frozen + faded) hero sphere when a card is
 * clicked. It owns two things the sphere loop must never see:
 *
 *  1. A FLIP "clone" of the clicked image — an independent <img> that starts at
 *     the card's captured screen rect and CSS-transitions to the right-column
 *     slot. The sphere's rAF loop keeps rewriting the *real* card's transform;
 *     we hide that card and let this clone do the travelling, so the two systems
 *     never fight.
 *  2. The left-column text, which cascades in (fade + slide-up) only after the
 *     image has finished relocating.
 *
 * Geometry is derived from the nav so everything lines up with INDEX / CONTACT:
 *   - text left edge  = nav left padding (same as INDEX)
 *   - image right edge = viewport - nav padding (same as CONTACT)
 *   - top padding      = nav padding, measured from the bottom of the nav divider
 *
 * The `closing` prop (raised by Hero when INDEX or the back control is used)
 * plays the whole thing in reverse, then calls `onClosed`.
 */

const MOVE_IN = 1.0 // s — card → slot
const MOVE_OUT = 0.8 // s — slot → card (return)
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)' // ease-in-out
const CARD_SHADOW = '0 6px 24px rgba(10, 9, 25, 0.35)'

const ENTER_DELAY = [0, 0.15, 0.3, 0.45] // title, eyebrow, p1, p2
const EXIT_DELAY = [0.15, 0.1, 0.05, 0] // reverse: bottom rises last

function computeSlot(startRect, navBottom, padX) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const left = vw * 0.52 // clear gutter between text and image
  const right = vw - padX // aligns with CONTACT's right edge
  const top = navBottom + padX // padding below the nav divider
  const bottom = vh - padX
  return { left, top, width: right - left, height: bottom - top }
}

export default function ProjectPage({ card, startRect, navBottom, padX, closing, onBack, onClosed }) {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [slot, setSlot] = useState(() => computeSlot(startRect, navBottom, padX))
  // Clone box: starts exactly on the card, then travels to `slot`.
  const [pos, setPos] = useState(startRect)
  const [atRest, setAtRest] = useState(false) // shadow/radius settle with the move
  const [moveDur, setMoveDur] = useState(MOVE_IN)
  const [textShown, setTextShown] = useState(false)
  const timers = useRef([])

  const addTimer = (fn, ms) => {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
    return id
  }
  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
  }

  // Keep alignment correct if the window resizes while the page is open.
  useEffect(() => {
    const onResize = () => {
      const next = computeSlot(startRect, navBottom, padX)
      setSlot(next)
      if (atRest) setPos(next)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [startRect, navBottom, padX, atRest])

  // ----- Entry sequence -----
  useLayoutEffect(() => {
    if (reduce) {
      setPos(slot)
      setAtRest(true)
      setTextShown(true)
      return
    }
    setMoveDur(MOVE_IN)
    // Next frame: flip from the captured card rect to the slot.
    const raf = requestAnimationFrame(() => {
      setPos(slot)
      setAtRest(true)
    })
    // Step B — text cascades in once the image has landed.
    addTimer(() => setTextShown(true), MOVE_IN * 1000)
    return () => {
      cancelAnimationFrame(raf)
      clearTimers()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ----- Exit sequence (reverse) -----
  useEffect(() => {
    if (!closing) return
    clearTimers()
    if (reduce) {
      setTextShown(false)
      setPos(startRect)
      addTimer(() => onClosed(), 60)
      return
    }
    // 1. Text out (fade + slide down, reverse stagger) — ~0.4s total.
    setTextShown(false)
    // 2. Image travels back to the card position.
    addTimer(() => {
      setMoveDur(MOVE_OUT)
      setAtRest(false)
      setPos(startRect)
    }, 400)
    // 3. Hand control back to Hero to fade the sphere in + resume the orbit.
    addTimer(() => onClosed(), 400 + MOVE_OUT * 1000)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing])

  const cloneTransition = reduce
    ? 'none'
    : ['left', 'top', 'width', 'height', 'box-shadow', 'border-radius']
        .map((p) => `${p} ${moveDur}s ${EASE}`)
        .join(', ')

  const textStyle = (idx) => {
    if (reduce) {
      return { opacity: textShown ? 1 : 0, transform: 'none', transition: 'none' }
    }
    const delay = textShown ? ENTER_DELAY[idx] : EXIT_DELAY[idx]
    const dur = textShown ? 0.4 : 0.25
    return {
      opacity: textShown ? 1 : 0,
      transform: textShown ? 'translateY(0)' : 'translateY(20px)',
      transition: `opacity ${dur}s ease ${delay}s, transform ${dur}s ease ${delay}s`,
    }
  }

  const colHeight = window.innerHeight - padX - (navBottom + padX)
  const colWidth = Math.min(slot.left - padX - 40, 460)

  return (
    <div className="fixed inset-0 z-[5000] select-none" style={{ pointerEvents: 'auto' }}>
      {/* Close (return to sphere). Top-right, aligned to the image's right edge;
          fades in with the page, out immediately when closing. */}
      <button
        type="button"
        onClick={onBack}
        aria-label="Close project"
        className="pointer-events-auto group flex items-center justify-center rounded-full hover:opacity-100"
        style={{
          position: 'fixed',
          top: navBottom + padX,
          right: padX,
          width: 44,
          height: 44,
          zIndex: 4,
          color: '#f2ebe4',
          border: '1px solid rgba(242,235,228,0.35)',
          background: 'rgba(13,13,48,0.35)',
          backdropFilter: 'blur(4px)',
          opacity: textShown ? 0.75 : 0,
          transition: `opacity 0.4s ease ${textShown ? 0.5 : 0}s, border-color 0.3s ease`,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      </button>

      {/* Travelling image clone. */}
      <img
        src={card.image}
        alt={card.alt}
        draggable="false"
        className="pointer-events-none object-cover"
        style={{
          position: 'fixed',
          left: pos.left,
          top: pos.top,
          width: pos.width,
          height: pos.height,
          borderRadius: atRest ? '0px' : '2px',
          boxShadow: atRest ? '0 0 0 rgba(0,0,0,0)' : CARD_SHADOW,
          transition: cloneTransition,
          zIndex: 2,
        }}
      />

      {/* Left column — text. */}
      <div
        className="pointer-events-none"
        style={{
          position: 'fixed',
          left: padX,
          top: navBottom + padX,
          height: colHeight,
          width: colWidth,
          zIndex: 3,
        }}
      >
        <h1
          className="font-tenor leading-[1.05] text-[clamp(2.75rem,4.6vw,3.5rem)]"
          style={{ color: '#f2ebe4', letterSpacing: 'normal', ...textStyle(0) }}
        >
          {card.name}
        </h1>

        {/* Eyebrow + paragraphs sit low in the column (large gap under title). */}
        <div style={{ position: 'absolute', top: '60%', left: 0, right: 0 }}>
          <p
            className="font-tenor uppercase text-[0.8rem]"
            style={{ color: '#f2ebe4', letterSpacing: '0.25em', ...textStyle(1) }}
          >
            {card.eyebrow}
          </p>
          <div style={{ maxWidth: 450 }}>
            {card.paragraphs.map((para, i) => (
              <p
                key={i}
                className="font-tenor text-[0.9rem]"
                style={{
                  color: '#f0edeb',
                  lineHeight: 1.6,
                  letterSpacing: 'normal',
                  marginTop: i === 0 ? '1rem' : '1rem',
                  ...textStyle(2 + i),
                }}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Subtle back control (INDEX in the nav also returns). */}
          <button
            type="button"
            onClick={onBack}
            className="pointer-events-auto mt-10 font-tenor uppercase text-[0.7rem] hover:opacity-100"
            style={{
              color: '#f2ebe4',
              letterSpacing: '0.25em',
              opacity: textShown ? 0.5 : 0,
              transition: `opacity 0.4s ease ${textShown ? 0.45 : 0}s`,
            }}
          >
            ← Back
          </button>
        </div>
      </div>
    </div>
  )
}
