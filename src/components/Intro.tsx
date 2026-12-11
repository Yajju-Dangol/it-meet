import { useEffect, useRef, useState } from 'react'
import Countdown from '../components/Countdown'
import Mascot from '../components/Mascot'

type IntroProps = {
  onEnter: () => void
}

function Intro({ onEnter }: IntroProps) {
  const [leaving, setLeaving] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    buttonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(onEnter, 700)
    return () => window.clearTimeout(timer)
  }, [leaving, onEnter])

  return (
    <div
      className={`fixed inset-0 z-90 overflow-hidden bg-ink transition-opacity duration-500 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-brand/20 blur-[130px]" />

      <div className="relative flex h-full flex-col overflow-y-auto px-6 py-8 sm:py-12">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
          <span className="flex items-baseline gap-1">
            <span className="text-xl leading-none font-extrabold tracking-tight text-white">
              it<span className="text-white/55">meet</span>
            </span>
            <span className="font-mono text-[10px] leading-none font-medium text-mint">26</span>
          </span>
          <span className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
            Kathmandu University
          </span>
        </div>

        <div className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-10 py-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="relative mx-auto h-[260px] w-24 sm:h-[340px]">
            <span className="absolute top-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-mint/80" />
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-white/45 via-white/20 to-white/5" />
            <div className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.22)_0_4px,transparent_4px_18px)] opacity-60" />

            <div
              className={`absolute top-2 left-1/2 -translate-x-1/2 transition-transform duration-700 ease-in ${
                leaving ? 'translate-y-[220px]' : ''
              }`}
            >
              <div className="rope-sway flex flex-col items-center">
                <span className="h-3 w-3 rounded-full border border-mint/70 bg-ink" />
                <span className="h-4 w-px bg-mint/50" />
                <Mascot className="h-24 w-24 sm:h-28 sm:w-28" />
              </div>
            </div>

            <span className="absolute inset-x-0 bottom-0 border-t border-dashed border-white/20" />
            <span className="absolute right-full bottom-0 mr-2 hidden font-mono text-[9px] tracking-[0.16em] whitespace-nowrap text-white/30 uppercase sm:block">
              Start line
            </span>
          </div>

          <div className="text-center lg:text-left">
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
              The gates open in
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-[-0.03em] text-white sm:text-6xl">
              IT MEET <span className="text-mint">2026</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/55 lg:mx-0">
              Our penguin is on the rope, counting down to 21 January. Drop in to see the festival.
            </p>

            <div className="mx-auto max-w-md lg:mx-0">
              <Countdown />
            </div>

            <button
              ref={buttonRef}
              type="button"
              onClick={() => setLeaving(true)}
              className="mt-8 w-full max-w-md rounded-full bg-mint px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint sm:w-auto"
            >
              Enter the site
            </button>
            <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-white/30 uppercase">
              Scroll is locked until you enter
            </p>
          </div>
        </div>

        <p className="mx-auto w-full max-w-5xl text-center font-mono text-[10px] tracking-[0.16em] text-white/25 uppercase lg:text-left">
          Connect. Compute. Create.
        </p>
      </div>
    </div>
  )
}

export default Intro
