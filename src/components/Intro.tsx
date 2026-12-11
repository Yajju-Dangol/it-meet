import { useEffect, useRef, useState } from 'react'
import Countdown from './Countdown'
import Mascot from './Mascot'

type IntroProps = {
  onEnter: () => void
}

type Stage = 'drop' | 'hi' | 'countdown' | 'ready' | 'leaving'

const LEAVE_MS = 600

function Intro({ onEnter }: IntroProps) {
  const [stage, setStage] = useState<Stage>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'ready' : 'drop',
  )
  const buttonRef = useRef<HTMLButtonElement>(null)
  const onEnterRef = useRef(onEnter)

  useEffect(() => {
    onEnterRef.current = onEnter
  }, [onEnter])

  // The penguin drops in, says hi, then the countdown pops up.
  useEffect(() => {
    if (stage === 'drop') {
      const hi = window.setTimeout(() => setStage('hi'), 900)
      return () => window.clearTimeout(hi)
    }
    if (stage === 'hi') {
      const countdown = window.setTimeout(() => setStage('countdown'), 1100)
      return () => window.clearTimeout(countdown)
    }
    if (stage === 'countdown') {
      const ready = window.setTimeout(() => setStage('ready'), 950)
      return () => window.clearTimeout(ready)
    }
  }, [stage])

  useEffect(() => {
    if (stage === 'ready') buttonRef.current?.focus()
  }, [stage])

  const enter = () => {
    setStage('leaving')
    window.setTimeout(() => onEnterRef.current(), LEAVE_MS)
  }

  const greeted = stage === 'hi' || stage === 'countdown' || stage === 'ready' || stage === 'leaving'
  const shown = stage === 'countdown' || stage === 'ready' || stage === 'leaving'

  const status =
    stage === 'drop'
      ? 'The penguin drops in.'
      : stage === 'hi'
        ? 'The penguin says hi.'
        : stage === 'countdown'
          ? 'The countdown pops up.'
          : 'Cross the countdown to enter.'

  return (
    <div
      className={`fixed inset-0 z-90 overflow-hidden bg-ink transition-opacity duration-500 ${
        stage === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-brand/20 blur-[130px]" />

      <div className="relative flex h-full flex-col overflow-y-auto px-6 py-8 sm:py-10">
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

        <div className="mx-auto grid w-full max-w-5xl flex-1 items-center gap-8 py-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="flex w-full max-w-md flex-col items-center justify-center">
            <div className="flex h-14 items-end justify-center">
              <div
                className={`relative rounded-2xl bg-white px-4 py-2 text-lg font-bold text-ink transition-all duration-300 ${
                  greeted ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
                style={{ transformOrigin: '50% 100%' }}
              >
                Hi!
                <span className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 rounded-sm bg-white" />
              </div>
            </div>

            <div className="penguin-drop mt-1 h-24 w-24 sm:h-28 sm:w-28">
              <Mascot className="h-full w-full" />
            </div>

            <div
              className={`mt-4 w-full max-w-[300px] transition-all duration-500 ease-out ${
                shown ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-90 opacity-0'
              }`}
            >
              <div className="rounded-xl border border-mint/30 bg-ink/95 p-4 backdrop-blur-sm">
                <Countdown label="Countdown until ITmeet 2026" />
              </div>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
              The gates open in
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-[-0.03em] text-white sm:text-6xl">
              IT MEET <span className="text-mint">2026</span>
            </h1>
            <p
              aria-live="polite"
              className="mx-auto mt-4 min-h-10 max-w-md text-sm leading-relaxed text-white/55 lg:mx-0"
            >
              {status}
            </p>

            <button
              ref={buttonRef}
              type="button"
              onClick={enter}
              disabled={stage !== 'ready'}
              className={`mt-6 w-full max-w-md rounded-full px-7 py-3.5 text-sm font-semibold transition sm:w-auto ${
                stage === 'ready' || stage === 'leaving'
                  ? 'bg-mint text-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint'
                  : 'cursor-not-allowed border border-white/15 text-white/35'
              }`}
            >
              {stage === 'ready' || stage === 'leaving' ? 'Enter the site' : 'Wait for the penguin'}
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
