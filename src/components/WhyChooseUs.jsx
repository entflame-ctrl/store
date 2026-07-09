import { reasons, stats } from '../data'
import { Icon } from './Icons'
import Reveal from './Reveal'

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          {/* Left — heading + stats */}
          <Reveal>
            <span className="eyebrow">Why Prakash</span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              A store Kathmandu <span className="text-gradient-blue">trusts.</span>
            </h2>
            <p className="mt-5 max-w-md text-white/55">
              For over 15 years we've delivered genuine electronics with honest pricing and real
              after-sales care. Here's what sets us apart.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl glass p-5">
                  <p className="font-display text-3xl font-bold text-gradient-blue">{s.value}</p>
                  <p className="mt-1 text-sm text-white/50">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — reason cards */}
          <Reveal className="flex flex-col gap-5" stagger={0.14} y={40}>
            {reasons.map((r) => (
              <div
                key={r.title}
                className="group flex items-start gap-5 rounded-3xl glass p-6 transition-all duration-500 hover:border-neon/30 hover:bg-white/[0.06]"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-electric-500/20 to-neon/10 text-neon ring-1 ring-inset ring-neon/20 transition-all duration-500 group-hover:from-neon group-hover:to-electric-600 group-hover:text-ink-950 group-hover:shadow-glow">
                  <Icon name={r.icon} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/55">{r.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
