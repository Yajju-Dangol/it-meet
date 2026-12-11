import { useEffect, useRef, useState } from 'react'
import Countdown from '../components/Countdown'
import Mascot from '../components/Mascot'

function RopeCountdown() {
  const ropeRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const rope = ropeRef.current
      if (!rope) return
      const rect = rope.getBoundingClientRect()
      const passed = window.innerHeight - rect.top
      const total = window.innerHeight + rect.height
      setProgress(Math.min(1, Math.max(0, passed / total)))
    }

    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      id="countdown"
      className="relative overflow-hidden border-b border-white/10 bg-navy/40 py-16 sm:py-24"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-brand/20 blur-[110px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div
          ref={ropeRef}
          className="relative mx-auto h-[340px] w-28 sm:h-[400px]"
          aria-hidden="true"
        >
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-white/45 via-white/20 to-white/5" />
          <div className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.22)_0_4px,transparent_4px_18px)] opacity-60" />

          <div
            className="absolute left-1/2 -translate-x-1/2 transition-[top] duration-100 ease-linear"
            style={{ top: `calc(${progress * 62}% - 1.5rem)` }}
          >
            <div className="rope-sway flex flex-col items-center">
              <span className="h-3 w-3 rounded-full border border-mint/70 bg-ink" />
              <span className="h-4 w-px bg-mint/50" />
              <Mascot className="h-20 w-20 sm:h-24 sm:w-24" />
            </div>
          </div>

          <span className="absolute inset-x-0 bottom-0 border-t border-dashed border-white/20" />
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
            Countdown
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Down the rope to 21 January.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">
            Our penguin slides the rope as you scroll. Keep going and it reaches the start line on
            21 January 2027.
          </p>

          <Countdown />

          <p className="mt-6 font-mono text-[10px] tracking-[0.16em] text-white/35 uppercase">
            Kathmandu University · Dhulikhel
          </p>
        </div>
      </div>
    </section>
  )
}

export default RopeCountdown
