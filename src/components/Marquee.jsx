import { Icon } from './Icons'

// Infinite marquee of brand / value keywords — soft luxury detail.
const items = [
  'Genuine Products',
  'Fast Delivery',
  'Warranty Support',
  'EMI Available',
  'Free Setup',
  'Trade-In',
  'Same-Day Dispatch',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="relative flex overflow-hidden border-y border-white/5 bg-white/[0.015] py-5">
      <div className="flex shrink-0 animate-shimmer-marquee items-center gap-10 pr-10">
        {row.map((t, i) => (
          <div key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-tenor text-lg uppercase tracking-[0.15em] text-cream-300/45">{t}</span>
            <Icon name="spark" className="h-4 w-4 text-clay-400/70" />
          </div>
        ))}
      </div>
    </div>
  )
}
