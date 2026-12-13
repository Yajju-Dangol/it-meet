import Countdown from '../components/Countdown'
import HeroStickers from '../components/HeroStickers'
import LogoMark from '../components/LogoMark'
import SpectrumFloor from '../components/SpectrumFloor'

const facts = [
  { label: 'Dates', value: '20–25 Jan 2027' },
  { label: 'Venue', value: 'KU, Dhulikhel' },
  { label: 'Prize pool', value: 'Rs. 500K+' },
] as const

function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-svh flex-col overflow-hidden border-b border-white/10 bg-[var(--hero-bg)]"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <SpectrumFloor className="absolute inset-0 h-full w-full" />
        <div className="hero-veil absolute inset-0" />
        <div className="hero-veil-side absolute inset-0" />
      </div>

      <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-5 pt-24 sm:px-8 sm:pt-32">
        <p
          className="hero-rise text-[13px] text-white/45"
          style={{ animationDelay: '0.05s' }}
        >
          Kathmandu University Computer Club
        </p>

        <h1
          className="hero-rise mt-6 max-w-[840px]"
          style={{ animationDelay: '0.1s', marginLeft: '-28px' }}
        >
          <LogoMark imgClassName="h-auto w-full" />
        </h1>

        <div
          className="hero-rise mt-8 border-t border-white/10 pt-6 sm:mt-14 sm:pt-8 lg:flex lg:items-start lg:justify-between lg:gap-16"
          style={{ animationDelay: '0.18s' }}
        >
          <div>
            <p className="font-display text-[clamp(1.25rem,2.1vw,1.75rem)] leading-tight font-medium tracking-[-0.015em] text-white">
              Connect. Compute. Create.
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/55">
              Six days of competitions, workshops and talks. Nepal&apos;s tech community, on one
              campus.
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-2 sm:flex-row lg:mt-0 lg:shrink-0">
            <a
              href="#register"
              className="rounded-sm bg-signal px-6 py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Register now
            </a>
            <a
              href="#events"
              className="rounded-sm border border-white/20 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.05]"
            >
              Explore events
            </a>
          </div>
        </div>
      </div>

      <HeroStickers />

      <div className="relative mt-8 border-t border-white/10 bg-[var(--hero-bg)] sm:mt-12">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-6 gap-y-6 px-5 py-6 sm:px-8 sm:py-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-0">
          <div className="col-span-2 lg:col-span-1 lg:pr-10">
            <Countdown />
          </div>

          {facts.map((fact) => (
            <div key={fact.label} className="lg:border-l lg:border-white/10 lg:pl-10">
              <p className="text-[12px] text-white/40">{fact.label}</p>
              <p className="mt-1.5 text-sm leading-snug text-white">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
