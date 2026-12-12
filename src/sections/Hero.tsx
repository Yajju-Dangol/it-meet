import Countdown from '../components/Countdown'
import HoloMosaic from '../components/HoloMosaic'

const facts = [
  { label: 'Dates', value: '20–25 January 2027' },
  { label: 'Venue', value: 'Kathmandu University, Dhulikhel' },
  { label: 'Prize Pool', value: 'Rs. 500K+' },
] as const

const ticker = ['Empower Her', 'Idea Pitching', 'Gaming', 'HackFest', 'Main Day'] as const

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <HoloMosaic
          color="#060f16"
          metalColor="#c9d8e4"
          spectrum="cool"
          tileSize={1.5}
          gap={0.14}
          roundness={0.12}
          bevel={0.4}
          scatter={0.35}
          tilt={0.3}
          bands={1.2}
          softness={0.5}
          intensity={1.15}
          saturation={0.6}
          glitter={0.45}
          sheen={0.65}
          grain={0.1}
          speed={0.4}
          opacity={0.9}
          intro={false}
          mouseInteraction
          mouseStrength={1}
          mouseRadius={0.3}
          flipOnClick
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/45 sm:to-ink/25" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-6xl px-5 pt-32 pb-12 sm:px-6 sm:pt-44 sm:pb-16">
        <h1 className="text-[clamp(2.9rem,13vw,9.5rem)] leading-[0.82] font-black tracking-[-0.03em] text-white">
          IT MEET
        </h1>
        <p className="mt-4 flex items-center gap-4 text-[clamp(1rem,3vw,2rem)] font-medium tracking-tight text-white/55">
          <span className="h-px w-10 bg-mint/70" />
          2026 Edition
        </p>

        <p className="mt-7 max-w-xl text-base text-white/80 sm:mt-9 sm:text-lg">
          Connect. Compute. Create. Nepal&apos;s national-level IT festival brings students,
          developers and makers together for a week of competitions, workshops and ideas.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
          <a
            href="#register"
            className="w-full rounded-full bg-mint px-7 py-3 text-center text-sm font-semibold text-ink transition hover:bg-white sm:w-auto"
          >
            Register now
          </a>
          <a
            href="#events"
            className="flex-1 rounded-full border border-white/20 bg-ink/40 px-7 py-3 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/40 hover:bg-white/10 sm:flex-none"
          >
            Explore events
          </a>
          <a
            href="#merch"
            className="flex-1 rounded-full border border-white/20 bg-ink/40 px-7 py-3 text-center text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/40 hover:bg-white/10 sm:flex-none"
          >
            Buy merch
          </a>
        </div>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:mt-16 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-ink/85 px-5 py-4 backdrop-blur-sm sm:px-6 sm:py-5">
              <dt className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 rounded-2xl border border-white/10 bg-ink/70 p-5 backdrop-blur-sm sm:p-7">
          <Countdown size="hero" label="Countdown until ITmeet 2026" />
        </div>

        <p className="mt-6 hidden font-mono text-[10px] tracking-[0.16em] text-white/50 uppercase sm:block">
          Move your cursor over the tiles · click to send a wave
        </p>
        <p className="mt-6 font-mono text-[10px] tracking-[0.16em] text-white/50 uppercase sm:hidden">
          Tap the tiles to send a wave
        </p>
      </div>

      <div className="relative overflow-hidden border-y border-white/10 bg-ink/70 px-4 py-4 backdrop-blur-sm">
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase sm:gap-x-8 sm:text-[11px] sm:tracking-[0.2em]">
          {ticker.map((item) => (
            <li key={item} className="flex items-center gap-4 sm:gap-8">
              <span>{item}</span>
              <span className="text-mint/60">/</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Hero
