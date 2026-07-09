# Prakash Electronic Store

A premium, futuristic eCommerce landing page for **Prakash Electronic Store** (Kathmandu) — Apple-style scroll storytelling, glassmorphism UI, and a dark neon aesthetic.

## Highlights

- **Sticky, scroll-animated hero** — pinned full-screen section where products cross-fade/scale/slide as you scroll (GSAP ScrollTrigger), with a live chapter progress indicator matching the reference design.
- **Smooth scrolling** via Lenis, synced to the GSAP ticker.
- **Sections:** Navbar · Hero · Value marquee · Featured Products · Categories · Why Choose Us · Footer/Contact.
- **Micro-interactions:** glowing CTA sheen, image zoom-on-hover, animated cards, magnetic category tiles.
- **Responsive** and respects `prefers-reduced-motion` (animations disable gracefully).
- Lazy-loaded images, reusable components, clean structure.

## Tech

React 18 · Vite 5 · Tailwind CSS 3 · GSAP + ScrollTrigger · Lenis

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  App.jsx                # composition + smooth-scroll hook
  data.js                # products, categories, copy (edit content here)
  hooks/useSmoothScroll.js
  components/
    Navbar.jsx
    Hero.jsx             # ⭐ scroll-driven pinned hero
    Marquee.jsx
    FeaturedProducts.jsx
    Categories.jsx
    WhyChooseUs.jsx
    Footer.jsx
    Reveal.jsx           # reusable scroll-in wrapper
    Icons.jsx            # inline SVG icon set
```

## Customizing

- **Products / copy:** edit `src/data.js`.
- **Hero chapters:** add/remove entries in `heroProducts` — the hero auto-adjusts pin length and progress.
- **Colors / theme:** `tailwind.config.js` (`electric`, `neon`, `ink` palettes) and `src/index.css`.
- **Product images:** currently Unsplash URLs; swap `image` fields in `data.js` for your own product photos in `public/`.
