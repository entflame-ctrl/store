import { useEffect, useLayoutEffect, useRef, useState } from 'react'

/**
 * Mobile project detail overlay (< 768px).
 *
 * The vertical counterpart to ProjectPage. Same two-phase structure, adapted to a
 * single-column, scrollable layout:
 *
 *  1. A FLIP "clone" of the tapped image travels from the card's captured screen
 *     rect up to a full-width slot at the top of the viewport (below the nav
 *     divider). The sphere's rAF loop keeps rewriting the *real* card's transform
 *     underneath; the clone does the travelling so the two never fight.
 *  2. Once the clone lands it's swapped for an in-flow <img> (pixel-identical at
 *     scroll-top), and the text below cascades in (fade + slide-up, staggered).
 *
 * The overlay is its own fixed, vertically-scrollable surface — the page body is
 * scroll-locked by Hero while it's open, so this container owns the scroll.
 *
 * `closing` (raised by Hero via the back arrow or the menu's INDEX link) reverses
 * everything: text out (reverse stagger), image shrinks back to the card, then
 * `onClosed` hands control back to Hero to fade the sphere in + resume the orbit.
 */

const MOVE_IN = 1.0 // s — card → top slot
const MOVE_OUT = 0.8 // s — slot → card (return)
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)' // ease-in-out
const CARD_SHADOW = '0 6px 24px rgba(10, 9, 25, 0.35)'
const IMG_VH = 0.55 // image height as a fraction of the viewport (~50–60vh)
const GAP_BELOW_DIVIDER = 16 // px — image sits ~1rem below the nav divider

const ENTER_DELAY = [0, 0.15, 0.3, 0.45] // title, eyebrow, p1, p2
const EXIT_DELAY = [0.15, 0.1, 0.05, 0] // reverse: bottom (p2) leaves first

function computeSlot(navBottom, padX) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  return {
    left: padX,
    top: navBottom + GAP_BELOW_DIVIDER,
    width: vw - padX * 2,
    height: vh * IMG_VH,
  }
}

export default function ProjectPageMobile({
  card,
  startRect,
  navBottom,
  padX,
  closing,
  onBack,
  onClosed,
}) {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const [slot, setSlot] = useState(() => computeSlot(navBottom, padX))
  // Travelling clone box: starts on the card, animates to `slot` (and back).
  const [pos, setPos] = useState(startRect)
  const [cloneOn, setCloneOn] = useState(true) // clone visible during travel
  const [cloneSnap, setCloneSnap] = useState(false) // one frame w/o transition on return
  const [atRest, setAtRest] = useState(false) // radius/shadow settle with the move
  const [moveDur, setMoveDur] = useState(MOVE_IN)
  const [textShown, setTextShown] = useState(false)
  const [imgVisible, setImgVisible] = useState(false) // the in-flow (scrollable) image

  const inFlowImgRef = useRef(null)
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

  // Keep the slot aligned if the viewport changes while the page is open. Only
  // re-seat the resting clone (during travel it's mid-animation).
  useEffect(() => {
    const onResize = () => {
      const next = computeSlot(navBottom, padX)
      setSlot(next)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [navBottom, padX])

  // ----- Entry sequence -----
  useLayoutEffect(() => {
    if (reduce) {
      setImgVisible(true)
      setCloneOn(false)
      setTextShown(true)
      return
    }
    setMoveDur(MOVE_IN)
    // Next frame: FLIP from the captured card rect up to the top slot.
    const raf = requestAnimationFrame(() => {
      setPos(slot)
      setAtRest(true)
    })
    // Step B — once the clone has landed, swap it for the in-flow image (identical
    // position at scroll-top) and cascade the text in.
    addTimer(() => {
      setImgVisible(true)
      setCloneOn(false)
      setTextShown(true)
    }, MOVE_IN * 1000)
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
      addTimer(() => onClosed(), 60)
      return
    }
    // 1. Text out (fade + slide down, reverse stagger) — ~0.4s total.
    setTextShown(false)
    // 2. Hand the image back to a fixed clone at its *current* on-screen position
    //    (accounts for any scroll), then animate it home to the card.
    addTimer(() => {
      const el = inFlowImgRef.current
      const rect = el
        ? el.getBoundingClientRect()
        : { left: slot.left, top: slot.top, width: slot.width, height: slot.height }
      setPos({ left: rect.left, top: rect.top, width: rect.width, height: rect.height })
      setCloneSnap(true) // place the clone with no transition first…
      setCloneOn(true)
      setImgVisible(false)
      setAtRest(false)
      requestAnimationFrame(() => {
        // …then animate it back to the sphere card on the next frame.
        setCloneSnap(false)
        setMoveDur(MOVE_OUT)
        setPos(startRect)
      })
    }, 400)
    // 3. Hand control back to Hero to fade the sphere in + resume the orbit.
    addTimer(() => onClosed(), 400 + MOVE_OUT * 1000)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closing])

  const cloneTransition =
    reduce || cloneSnap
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

  return (
    <div
      className="fixed inset-0 z-[5000] select-none"
      style={{
        background: '#0d0d30',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
        pointerEvents: 'auto',
      }}
    >
      {/* Back arrow — top-left, aligned to the image's left edge, fixed so it stays
          reachable while scrolling. Fades in with the page, out immediately when
          closing. The menu's INDEX link returns too. */}
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to gallery"
        className="pointer-events-auto flex items-center justify-center rounded-full"
        style={{
          position: 'fixed',
          top: navBottom + GAP_BELOW_DIVIDER + 8,
          left: padX + 8,
          width: 40,
          height: 40,
          zIndex: 20,
          color: '#f2ebe4',
          border: '1px solid rgba(242,235,228,0.35)',
          background: 'rgba(13,13,48,0.4)',
          backdropFilter: 'blur(4px)',
          opacity: textShown ? 0.85 : 0,
          transition: `opacity 0.4s ease ${textShown ? 0.5 : 0}s`,
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M10 2L4 8l6 6"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* In-flow, scrollable content. Left/right padding aligns with the nav edges;
          the image sits ~1rem below the divider. */}
      <div style={{ paddingLeft: padX, paddingRight: padX }}>
        {/* Image (top). Rendered in flow; hidden until the travelling clone lands,
            then revealed pixel-identical at scroll-top. */}
        <img
          ref={inFlowImgRef}
          src={card.image}
          alt={card.alt}
          draggable="false"
          className="w-full object-cover"
          style={{
            marginTop: navBottom + GAP_BELOW_DIVIDER,
            height: `${IMG_VH * 100}vh`,
            borderRadius: 0,
            opacity: imgVisible ? 1 : 0,
          }}
        />

        {/* Project title. */}
        <h1
          className="font-tenor"
          style={{
            color: '#dbd6d0',
            fontSize: '2.25rem',
            lineHeight: 1.1,
            letterSpacing: 'normal',
            marginTop: '2rem',
            ...textStyle(0),
          }}
        >
          {card.name}
        </h1>

        {/* Eyebrow. */}
        <p
          className="font-tenor uppercase"
          style={{
            color: '#f2ebe4',
            fontSize: '0.75rem',
            letterSpacing: '0.28em',
            marginTop: '2.75rem',
            ...textStyle(1),
          }}
        >
          {card.eyebrow}
        </p>

        {/* Paragraphs. */}
        <div style={{ paddingBottom: '3rem' }}>
          {card.paragraphs.map((para, i) => (
            <p
              key={i}
              className="font-tenor"
              style={{
                color: '#d8d2ca',
                fontSize: '0.875rem',
                lineHeight: 1.6,
                letterSpacing: 'normal',
                marginTop: '1rem',
                ...textStyle(2 + i),
              }}
            >
              {para}
            </p>
          ))}
        </div>
      </div>

      {/* Travelling image clone — fixed, above the in-flow content while it moves. */}
      {cloneOn && (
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
            zIndex: 10,
          }}
        />
      )}
    </div>
  )
}
