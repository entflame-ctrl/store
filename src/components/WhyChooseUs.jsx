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
            <h2 className="mt-3 font-tenor text-4xl leading-tight tracking-tight text-cream-50 md:text-5xl">
              A store Kathmandu <span className="text-clay-400">trusts.</span>
            </h2>
            <p className="mt-5 max-w-md text-cream-300/70">
              For over 15 years we've delivered genuine electronics with honest pricing and real
              after-sales care. Here's what sets us apart.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-cream-300 bg-cream-50 p-5 shadow-soft">
                  <p className="font-tenor text-3xl text-clay-500">{s.value}</p>
                  <p className="mt-1 text-sm text-bark-400">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — reason cards */}
          <Reveal className="flex flex-col gap-5" stagger={0.14} y={40}>
            {reasons.map((r) => (
              <div
                key={r.title}
                className="group flex items-start gap-5 rounded-3xl border border-cream-300 bg-cream-50 p-6 shadow-soft transition-all duration-500 hover:border-clay-300 hover:shadow-soft-lg"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-clay-500/10 text-clay-500 ring-1 ring-inset ring-clay-500/20 transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-clay-400 group-hover:to-clay-600 group-hover:text-white group-hover:ring-clay-500/40">
                  <Icon name={r.icon} className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="font-tenor text-xl text-bark-900">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-bark-500">{r.text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
