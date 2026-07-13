import { useEffect, useRef, useState } from 'react'
import { heroGallery } from '../data'
import ProjectPage from './ProjectPage'
import ProjectPageMobile from './ProjectPageMobile'

/**
 * Celestial-mobile hero.
 *
 * Twelve image cards are distributed over an invisible sphere using a Fibonacci
 * spiral, then projected to 2D every frame. Cards are billboarded — they never
 * rotate, so they always face the viewer; only their screen position, scale,
 * depth (z-index) and opacity change as the sphere turns. This is the classic
 * "sphere tag-cloud" technique done with plain CSS transforms + rAF, so no WebGL.
 *
 * The centre logo lives at the sphere's mid-depth (z-index between the back and
 * front cards) so photos orbit around it.
 */

const CARD_W = 180
const CARD_H = 240
// Below the desktop breakpoint the cards shrink and the sphere fills more of the
// (narrow) viewport. Desktop keeps the values above untouched.
const MOBILE_BP = 768 // px — full mobile layout below this
const DESKTOP_BP = 1024 // px — desktop layout at/above this
const CARD_W_MOBILE = 140
const CARD_H_MOBILE = 187 // 3:4
const RADIUS_FACTOR = 0.38 // sphere radius as a fraction of min(vw, vh)
const RADIUS_FACTOR_MOBILE = 0.47 // fraction of vw — sphere bleeds slightly off-screen
// Axis roll (2D rotation of the projected orbit) tilts the elliptical path toward
// vertical, so cards sweep up/down more than side to side. 0 on desktop.
const ROLL_MOBILE = (75 * Math.PI) / 180
const ROLL_TABLET = (38 * Math.PI) / 180
const PERSPECTIVE = 1000 // px — controls how strongly depth scales cards
const DEPTH_SCALE = 0.32 // extra ± size spread from front↔back (on top of perspective)
const OPACITY_MIN = 0.28 // opacity of the rear-most card (front-most is fully opaque)
const OPACITY_GAMMA = 1.6 // >1 keeps front cards near-opaque, fades the back faster
const CENTER_CLEARANCE = 260 // px pushed radially outward at screen centre (0 = off)
const CLEARANCE_FALLOFF = 330 // px — how quickly the push fades with distance from centre
const IDLE_SPEED = (Math.PI * 2) / 50 // rad/s → one revolution / 50s
const BOB_AMP = 6 // px
const BOB_PERIOD = 4 // s
const TILT_CLAMP = (25 * Math.PI) / 180 // ±25° axis tilt
const DRAG_YAW = 0.007 // rad per px of horizontal drag
const DRAG_TILT = 0.006 // rad per px of vertical drag
const FRICTION = 2.2 // momentum decay (higher = stops sooner)
const RETURN_TIME = 3 // s to blend momentum back to idle after release

// Evenly spread N points on a unit sphere (Fibonacci spiral — no pole clustering).
function fibonacciSphere(n) {
  const pts = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2 // 1 → -1
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = golden * i
    pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r])
  }
  return pts
}

export default function Hero() {
  const stageRef = useRef(null)
  const headerRef = useRef(null)
  const logoRef = useRef(null)
  const cardRefs = useRef([])

  // ----- Project-page overlay state (additive — the sphere loop is untouched
  // except that it reads `controlRef` each frame to know whether to freeze and
  // fade). `controlRef` is a ref so the loop sees updates without re-running. -----
  const [project, setProject] = useState(null) // { card, startRect, navBottom, padX }
  const [closing, setClosing] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  // frozen  — halt rotation + bob and hide the selected card (clone takes over)
  // faded   — fade the other cards + centre logo out
  // selected — index of the clicked card (hidden while its clone travels)
  const controlRef = useRef({ frozen: false, faded: false, selected: -1, frozenT: 0, lastT: 0 })

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stage = stageRef.current
    const cards = cardRefs.current
    const base = fibonacciSphere(heroGallery.length)
    // Random-ish but deterministic phase offset per card for the bob.
    const phase = base.map((_, i) => (i * 2.399963) % (Math.PI * 2))

    // othersFade: 0 = fully visible orbit, 1 = other cards + logo fully faded.
    // Eased in the loop toward controlRef.mode so the Phase-1 clear is smooth.
    let othersFade = 0
    // Latches true on the first project open; afterwards we always drive the
    // logo's inline opacity so it settles to exactly 1 on return (before that,
    // the CSS intro animation owns it).
    let everFaded = false

    // Rotation state.
    let yaw = 0 // rotation around vertical axis
    let tilt = 0 // rotation around horizontal axis (clamped)
    let yawVel = IDLE_SPEED // rad/s
    let tiltVel = 0
    let radius = 0
    // Responsive layout, recomputed in measure(): axis roll, card size and the
    // centre-clearance push (all default to the desktop values / no roll).
    let roll = 0
    let cardW = CARD_W
    let cardH = CARD_H
    let clearance = CENTER_CLEARANCE

    // Drag state.
    let dragging = false
    let lastX = 0
    let lastY = 0
    let pointerVX = 0 // px/frame, smoothed — feeds momentum on release
    let pointerVY = 0
    let releaseAt = -Infinity // timestamp of last pointer release

    // Hover state — `hovered` is the target card; hoverProg eases 0→1 per card
    // so scale / forward-lift animate smoothly (the transform is rewritten every
    // frame, so a CSS transition on it wouldn't take — we ease in JS instead).
    let hovered = -1
    const hoverProg = base.map(() => 0)

    function measure() {
      const vw = window.innerWidth
      const vh = window.innerHeight
      const mobile = vw < MOBILE_BP
      const tablet = vw >= MOBILE_BP && vw < DESKTOP_BP

      if (mobile) {
        // Radius keys off viewport WIDTH so the sphere fills the narrow screen and
        // its top/bottom cards bleed slightly past the edges.
        radius = vw * RADIUS_FACTOR_MOBILE
        roll = ROLL_MOBILE
        cardW = CARD_W_MOBILE
        cardH = CARD_H_MOBILE
        // Smaller cards + smaller logo → a proportionally smaller keep-clear push.
        clearance = CENTER_CLEARANCE * 0.55
      } else if (tablet) {
        radius = Math.min(vw, vh) * RADIUS_FACTOR
        roll = ROLL_TABLET // partway toward the vertical mobile orientation
        cardW = CARD_W
        cardH = CARD_H
        clearance = CENTER_CLEARANCE
      } else {
        // Desktop — unchanged.
        radius = Math.min(vw, vh) * RADIUS_FACTOR
        roll = 0
        cardW = CARD_W
        cardH = CARD_H
        clearance = CENTER_CLEARANCE
      }

      // Keep each card element sized to the current breakpoint.
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        if (!el) continue
        el.style.width = `${cardW}px`
        el.style.height = `${cardH}px`
      }

      // Clip the stage to below the nav so no card paints into the nav band.
      // clip-path masks rendering only — it leaves the sphere's coordinate
      // system (and the logo/card depth ordering) completely unchanged.
      const navH = headerRef.current ? headerRef.current.offsetHeight : 0
      stage.style.clipPath = `inset(${navH}px 0 0 0)`
    }
    measure()
    window.addEventListener('resize', measure)

    // Intro: bloom outward in spiral order.
    const start = performance.now()
    const INTRO_STAGGER = 120 // ms between cards
    const INTRO_DUR = 600 // ms per card

    let raf = 0
    let prev = start

    function frame(now) {
      const dt = Math.min(0.05, (now - prev) / 1000) // clamp for tab-switch jumps
      prev = now
      const t = (now - start) / 1000

      // Freeze rotation + bob the moment a card is selected (Phase 1). The
      // clicked card holds its exact position; the clone in ProjectPage takes
      // over the travel. The bob uses a frozen timestamp so it stops mid-motion.
      const control = controlRef.current
      control.lastT = t
      const frozen = control.frozen
      const bobT = frozen ? control.frozenT : t

      // Ease othersFade toward `faded` (0.5s each way, per spec). Only drive the
      // logo's inline opacity once a fade has started — otherwise leave it to the
      // CSS intro animation on first load.
      const fadeTarget = control.faded ? 1 : 0
      const fadeRate = dt / 0.5
      if (othersFade < fadeTarget) othersFade = Math.min(fadeTarget, othersFade + fadeRate)
      else if (othersFade > fadeTarget) othersFade = Math.max(fadeTarget, othersFade - fadeRate)
      if (control.faded && !everFaded) {
        everFaded = true
        // The centre logo's CSS intro animation (heroSoftIn, fill `both`) would
        // otherwise win the cascade over our inline opacity. It has long since
        // finished by the time a card can be clicked, so drop it — inline
        // opacity now owns the logo for the fade out / back in.
        if (logoRef.current) logoRef.current.style.animation = 'none'
      }
      if (logoRef.current && everFaded) {
        logoRef.current.style.opacity = String(1 - othersFade)
      }

      if (!reduce && !frozen) {
        if (dragging) {
          // Direct control while dragging.
          yaw += pointerVX * DRAG_YAW
          tilt += pointerVY * DRAG_TILT
          tilt = Math.max(-TILT_CLAMP, Math.min(TILT_CLAMP, tilt))
          // Decay the sampled pointer velocity so a held-still pointer stops.
          pointerVX *= 0.6
          pointerVY *= 0.6
        } else {
          // Momentum → idle blend after release.
          const since = (now - releaseAt) / 1000
          const blend = Math.min(1, since / RETURN_TIME)
          // Friction bleeds the thrown velocity away…
          yawVel += (IDLE_SPEED - yawVel) * (1 - Math.exp(-FRICTION * dt))
          yaw += yawVel * dt
          // …and the tilt eases back to level over the return window.
          tilt += (0 - tilt) * blend * dt * 3
          if (Math.abs(tilt) < 0.0002) tilt = 0
        }
      }

      const cosY = Math.cos(yaw)
      const sinY = Math.sin(yaw)
      const cosT = Math.cos(tilt)
      const sinT = Math.sin(tilt)
      // Screen-space roll: rotates the whole projected orbit toward vertical on
      // mobile/tablet (0 on desktop, so this is a no-op there).
      const cosR = Math.cos(roll)
      const sinR = Math.sin(roll)

      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        if (!el) continue
        let [x, y, z] = base[i]

        // Rotate around Y (yaw), then around X (tilt).
        let x1 = x * cosY + z * sinY
        let z1 = -x * sinY + z * cosY
        let y2 = y * cosT - z1 * sinT
        let z2 = y * sinT + z1 * cosT

        // Project: depth scale via perspective.
        const depth = z2 * radius
        const persp = PERSPECTIVE / (PERSPECTIVE - depth)
        let sx = x1 * radius * persp
        let sy = y2 * radius * persp

        // Roll the projected point so the orbit's long axis tilts toward vertical
        // (mobile/tablet). No-op on desktop where roll = 0.
        if (roll !== 0) {
          const rx = sx * cosR - sy * sinR
          const ry = sx * sinR + sy * cosR
          sx = rx
          sy = ry
        }

        // Gentle bob (skipped for reduced motion). Uses `bobT`, which is frozen
        // while a project page is open so the sphere holds perfectly still.
        if (!reduce) {
          sy += Math.sin((bobT / BOB_PERIOD) * Math.PI * 2 + phase[i]) * BOB_AMP
        }

        // Keep the centre logo clear: nudge cards radially outward from screen
        // centre, strongest in the middle and fading with distance. Weighted by
        // front-ness — only front cards actually cover the logo, so back cards
        // (which sit behind it) are left in place to keep the sphere full.
        const rad = Math.hypot(sx, sy)
        if (rad > 0.001) {
          const frontness = (z2 + 1) / 2 // 0 back … 1 front
          const push = clearance * Math.exp(-rad / CLEARANCE_FALLOFF) * frontness
          sx += (sx / rad) * push
          sy += (sy / rad) * push
        }

        // Depth scale: front cards grow, back cards shrink — an explicit size
        // spread on top of the perspective foreshortening (z2: -1 back … +1 front).
        const depthScale = 1 + DEPTH_SCALE * z2
        let scale = persp * depthScale
        let z3 = z2 // -1 (back) … 1 (front)

        // Ease hover progress: 0.4s in, 0.6s out (per spec).
        const target = i === hovered ? 1 : 0
        const rate = target > hoverProg[i] ? dt / 0.4 : dt / 0.6
        if (hoverProg[i] < target) hoverProg[i] = Math.min(target, hoverProg[i] + rate)
        else if (hoverProg[i] > target) hoverProg[i] = Math.max(target, hoverProg[i] - rate)
        const hp = hoverProg[i]

        if (hp > 0) {
          // Detach: enlarge to 1.15x and pull ~40px toward the camera.
          scale = persp * depthScale * (1 + 0.15 * hp) + (40 / PERSPECTIVE) * hp
          z3 = z2 + (1.4 - z2) * hp // lift above logo + neighbouring cards
        }

        // Depth opacity falloff: front-most card is fully opaque, rear-most fades
        // to OPACITY_MIN. Gamma > 1 holds the front near-opaque and fades the back
        // faster, so depth reads clearly (depthT: 0 back … 1 front).
        const depthT = (z2 + 1) / 2
        const opacity = OPACITY_MIN + (1 - OPACITY_MIN) * Math.pow(depthT, OPACITY_GAMMA)

        // Intro bloom (spiral order = index order from the Fibonacci walk).
        let intro = 1
        if (!reduce) {
          const e = (now - start - i * INTRO_STAGGER) / INTRO_DUR
          intro = Math.max(0, Math.min(1, e))
        }
        const introScale = 0.7 + 0.3 * intro // 0.7 → 1.0

        el.style.transform =
          `translate(-50%, -50%) translate3d(${sx}px, ${sy}px, 0) ` +
          `scale(${scale * introScale})`
        // The selected card is hidden (its clone in ProjectPage represents it);
        // every other card is dimmed by othersFade during the Phase-1 clear.
        const clear = i === control.selected ? 0 : 1 - othersFade
        el.style.opacity = String(opacity * intro * clear)
        el.style.zIndex = String(Math.round((z3 + 2) * 1000))
      }

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    // ----- Pointer / drag -----
    // Click-vs-drag: a pointer gesture that starts on a card and travels < 6px
    // total is treated as a click (opens that card's project page). Anything
    // more is a drag and rotates the sphere exactly as before.
    let downCardEl = null
    let moved = 0

    function openProject(i) {
      const navEl = headerRef.current
      const el = cards[i]
      if (!navEl || !el) return
      // Lock page scroll so the sections below the hero can't slide up behind
      // the fixed overlay while a project page is open (Lenis + a native fallback
      // for reduced-motion, where Lenis isn't running).
      window.__lenis?.stop()
      document.body.style.overflow = 'hidden'
      const navBottom = navEl.getBoundingClientRect().bottom
      const inner = navEl.firstElementChild
      const padX = inner ? parseFloat(getComputedStyle(inner).paddingLeft) : 32
      const r = el.getBoundingClientRect()
      const c = controlRef.current
      c.frozen = true
      c.faded = true
      c.selected = i
      c.frozenT = c.lastT
      setClosing(false)
      setProject({
        card: heroGallery[i],
        startRect: { left: r.left, top: r.top, width: r.width, height: r.height },
        navBottom,
        padX,
        // Snapshot the layout at open time so the correct project page renders and
        // both entry + return use one consistent geometry.
        mobile: window.innerWidth < MOBILE_BP,
      })
    }

    function onDown(e) {
      // Ignore drags that begin on a card (those are hovers) is unnecessary —
      // dragging anywhere rotates; hover just adds a local offset.
      if (controlRef.current.frozen) return // ignore while a project page is open
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      pointerVX = 0
      pointerVY = 0
      moved = 0
      downCardEl = e.target && e.target.closest ? e.target.closest('.hero-card') : null
      stage.setPointerCapture?.(e.pointerId)
      stage.style.cursor = 'grabbing'
    }
    function onMove(e) {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      pointerVX = dx
      pointerVY = dy
      moved += Math.abs(dx) + Math.abs(dy)
    }
    function onUp(e) {
      if (!dragging) return
      dragging = false
      // Convert the last sampled pointer motion into thrown angular velocity.
      yawVel = pointerVX * DRAG_YAW * 60 // px/frame → rad/s (assume ~60fps sample)
      releaseAt = performance.now()
      stage.releasePointerCapture?.(e.pointerId)
      stage.style.cursor = 'grab'
      // A near-stationary release on a card = click → open its project page.
      if (moved < 6 && downCardEl) {
        const i = cards.indexOf(downCardEl)
        if (i >= 0) openProject(i)
      }
      downCardEl = null
    }

    stage.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)

    // ----- Hover: set/clear the detached card -----
    function bindHover(el, i) {
      const enter = () => {
        hovered = i
        el.style.transition =
          'box-shadow 0.4s ease, filter 0.4s ease'
        el.dataset.hover = '1'
      }
      const leave = () => {
        if (hovered === i) hovered = -1
        el.dataset.hover = '0'
      }
      el.addEventListener('pointerenter', enter)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointerenter', enter)
        el.removeEventListener('pointerleave', leave)
      }
    }
    const unbinds = cards.map((el, i) => (el ? bindHover(el, i) : null))

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', measure)
      stage.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      unbinds.forEach((u) => u && u())
      // Safety: never leave the page scroll-locked if we unmount mid-overlay.
      document.body.style.overflow = ''
      window.__lenis?.start()
    }
  }, [])

  const closeTimer = useRef(null)

  // Lock page scroll while the full-screen menu is open (mirrors the project-page
  // lock) so the sections below the hero can't peek behind the overlay.
  useEffect(() => {
    if (!menuOpen) return
    window.__lenis?.stop()
    document.body.style.overflow = 'hidden'
    return () => {
      // Only release if a project page isn't also holding the lock.
      if (!project) {
        document.body.style.overflow = ''
        window.__lenis?.start()
      }
    }
  }, [menuOpen, project])

  // INDEX / Back → start the return. No-op unless a project page is open, so the
  // nav link behaves normally the rest of the time.
  function requestClose() {
    if (project && !closing) setClosing(true)
  }

  // A tap inside the full-screen menu: always close the menu; and if a project
  // page is open, INDEX doubles as the return trigger (per spec).
  function onMenuLink(e, isIndex) {
    setMenuOpen(false)
    if (isIndex && project) {
      e.preventDefault()
      requestClose()
    }
  }

  // ProjectPage calls this once the text is out AND the clone image has landed
  // back on the card. Fade the sphere + logo back in (0.5s), then — still frozen
  // so nothing drifts — resume the orbit and reveal the real card underneath.
  function handleReturned() {
    const c = controlRef.current
    c.faded = false
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      c.frozen = false
      c.selected = -1
      setProject(null)
      setClosing(false)
      // Restore page scrolling.
      document.body.style.overflow = ''
      window.__lenis?.start()
    }, 500)
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-[#0d0d30] hero-fade-in"
    >
      {/* NAV */}
      <header ref={headerRef} className="pointer-events-none absolute inset-x-0 top-0 z-[6000] hero-nav">
        <div className="flex w-full items-center justify-between px-8 py-7 md:px-12">
          {/* Desktop nav — hidden below the 1024px breakpoint (moves into the menu). */}
          <nav className="pointer-events-auto hidden items-center gap-10 lg:flex lg:gap-14">
            <a
              href="#"
              className="hero-nav-link"
              onClick={(e) => {
                // Return to the sphere when a project page is open; otherwise the
                // link behaves exactly as before.
                if (project) {
                  e.preventDefault()
                  requestClose()
                }
              }}
            >
              Index
            </a>
            <a href="#products" className="hero-nav-link">Journal</a>
          </nav>
          {/* Brand — centred on desktop, sits at the left edge (INDEX's spot) once
              the nav groups are hidden below lg. */}
          <a href="#home" className="pointer-events-auto hero-brand">
            Prakash Electronics
          </a>
          <nav className="pointer-events-auto hidden items-center gap-10 lg:flex lg:gap-14">
            <a href="#" className="hero-nav-link">Info</a>
            <a href="#contact" className="hero-nav-link">Contact</a>
          </nav>
        </div>
        {/* Hairline divider — spans the full width, inset by the same side padding. */}
        <div className="w-full px-8 md:px-12">
          <div className="h-px w-full bg-white/25" />
        </div>
      </header>

      {/* Hamburger — below lg only (CSS-gated). Fixed top-right; morphs to ✕ when
          the menu is open. z-index above the menu so it always toggles it. */}
      <button
        type="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        className={`hamburger-fixed${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Full-screen mobile menu — sits above the sphere, cards and any project
          page (CSS z-9000). The four links live here below lg. */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mobile-menu-nav">
          <a
            href="#"
            className="mobile-menu-link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => onMenuLink(e, true)}
          >
            Index
          </a>
          <a
            href="#products"
            className="mobile-menu-link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => onMenuLink(e, false)}
          >
            Journal
          </a>
          <a
            href="#"
            className="mobile-menu-link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => onMenuLink(e, false)}
          >
            Info
          </a>
          <a
            href="#contact"
            className="mobile-menu-link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => onMenuLink(e, false)}
          >
            Contact
          </a>
        </nav>
      </div>

      {/* SPHERE STAGE */}
      <div
        ref={stageRef}
        className="absolute inset-0 touch-none select-none"
        style={{ cursor: 'grab', perspective: `${PERSPECTIVE}px` }}
      >
        {/* Centre logo — sits at mid-depth so cards orbit around it. */}
        <div
          ref={logoRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[2000] -translate-x-1/2 -translate-y-1/2 text-center hero-logo"
        >
          <span className="hero-logo-word block whitespace-nowrap font-tenor uppercase leading-none text-white text-[clamp(2.75rem,8vw,6rem)] tracking-[0.12em]">
            Prakash
          </span>
          <span className="hero-logo-sub mt-3 block font-tenor uppercase text-white text-[clamp(0.7rem,1.4vw,1rem)] tracking-[0.55em]">
            Electronics
          </span>
        </div>

        {/* Orbiting cards. */}
        {heroGallery.map((card, i) => (
          <div
            key={card.id}
            ref={(el) => (cardRefs.current[i] = el)}
            data-hover="0"
            className="hero-card absolute left-1/2 top-1/2"
            style={{
              width: CARD_W,
              height: CARD_H,
              opacity: 0,
              willChange: 'transform, opacity',
            }}
          >
            <img
              src={card.image}
              alt={card.alt}
              loading={i < 4 ? 'eager' : 'lazy'}
              decoding="async"
              draggable="false"
              className="pointer-events-none h-full w-full rounded-[2px] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Scroll cue — mobile/tablet only (CSS-gated). Centred at the bottom of the
          hero; taps scroll smoothly to the first section below. Hidden while a
          project page or the menu is open so it never floats over them. */}
      {!project && !menuOpen && (
        <button
          type="button"
          aria-label="Scroll to content"
          className="hero-scroll-cue"
          onClick={() => {
            const target = document.getElementById('products')
            if (window.__lenis) window.__lenis.scrollTo(target, { offset: 0 })
            else target?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* Project detail overlay — sits above the sphere (z-5000) but below the
          nav (z-6000) so the nav / hamburger stay usable throughout. Mobile gets a
          vertical, scrollable variant; tablet + desktop keep the two-column page. */}
      {project &&
        (project.mobile ? (
          <ProjectPageMobile
            card={project.card}
            startRect={project.startRect}
            navBottom={project.navBottom}
            padX={project.padX}
            closing={closing}
            onBack={requestClose}
            onClosed={handleReturned}
          />
        ) : (
          <ProjectPage
            card={project.card}
            startRect={project.startRect}
            navBottom={project.navBottom}
            padX={project.padX}
            closing={closing}
            onBack={requestClose}
            onClosed={handleReturned}
          />
        ))}
    </section>
  )
}
