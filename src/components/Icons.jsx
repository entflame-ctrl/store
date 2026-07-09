// Lightweight inline SVG icon set — no icon library dependency.
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    truck: (
      <>
        <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
        <circle cx="7.5" cy="17.5" r="1.8" />
        <circle cx="17.5" cy="17.5" r="1.8" />
      </>
    ),
    shield: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
    wrench: (
      <path d="M14.5 6.5a3.5 3.5 0 0 0-4.9 4.4L4 16.5 7.5 20l5.6-5.6a3.5 3.5 0 0 0 4.4-4.9l-2.3 2.3-2-2z" />
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    mouse: (
      <>
        <rect x="8.5" y="4" width="7" height="12" rx="3.5" />
        <path d="M12 7v2" />
      </>
    ),
    cart: (
      <>
        <path d="M4 5h2l1.5 10.5A1.5 1.5 0 0 0 9 17h8" />
        <path d="M6.5 8H20l-1.5 6H8" />
        <circle cx="9.5" cy="20" r="1" />
        <circle cx="17" cy="20" r="1" />
      </>
    ),
    spark: <path d="M12 3v6m0 6v6m9-9h-6M9 12H3m13.5-4.5-3 3m-3 3-3 3m0-9 3 3m3 3 3 3" />,
    phone: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2.5" />
        <path d="M11 18h2" />
      </>
    ),
    star: <path d="M12 4l2.3 4.8 5.2.7-3.8 3.6.9 5.1L12 15.9 7.4 18.3l.9-5.1L4.5 9.5l5.2-.7z" />,
    map: (
      <>
        <path d="M12 21c4-4 7-7.2 7-11a7 7 0 1 0-14 0c0 3.8 3 7 7 11z" />
        <circle cx="12" cy="10" r="2.4" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M4 7l8 6 8-6" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" className={className} {...base} aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

// Simple social glyphs.
export function Social({ name, className = 'h-4 w-4' }) {
  const glyphs = {
    facebook: <path d="M14 8h2V5h-2c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.2l.8-3H14v-2c0-.3.2-.5.5-.5H14z" fill="currentColor" />,
    instagram: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="16.4" cy="7.6" r="1" fill="currentColor" />
      </>
    ),
    x: <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />,
    youtube: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M11 9.5l4 2.5-4 2.5z" fill="currentColor" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {glyphs[name]}
    </svg>
  )
}
