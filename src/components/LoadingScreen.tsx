import { useEffect, useRef, useState } from 'react'
import AsciiDitherMedia from './ui/background-ascii-dither'

/**
 * The penguin strip `mascot-fastest-run.svg`: 4969x524 units, penguin body
 * drawn from x=24 to x=354 and its feet 45 units above the strip's bottom.
 * The strip is a copy of `mascot-fastest.svg` with the travel removed, so its
 * legs still run but its position is set from the counter below.
 */
const STRIP_W = 4969
const BODY_X = 24
const BODY_W = 331
const BODY_BOTTOM = 45
const STRIP_SCALE = STRIP_W / BODY_W
const BODY_LEFT = BODY_X / BODY_W
const BODY_FEET = BODY_BOTTOM / BODY_W

/** Count length. Linear from 0 to 100. */
const RUN_MS = 3360
/** Fade-out length once the counter is done. */
const FADE_MS = 400
/** Start even if the image never reports a load. */
const LOAD_FALLBACK_MS = 1200

/**
 * First-load screen: the landing page's blue ASCII field, the running penguin
 * crossing the bottom, and a big counter from 0 to 100 in a straight line.
 */
export default function LoadingScreen({ onDone }: { onDone?: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  // kept in a ref so the countdown effect never restarts on a new callback
  const doneRef = useRef(onDone)
  doneRef.current = onDone
  const [percent, setPercent] = useState(0)
  const [started, setStarted] = useState(false)
  const [fading, setFading] = useState(false)
  const [hidden, setHidden] = useState(false)

  // The penguin's run is kept by the SVG, so start counting once it is running.
  useEffect(() => {
    const timer = window.setTimeout(() => setStarted(true), LOAD_FALLBACK_MS)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!started) return

    const start = performance.now()
    const root = rootRef.current
    let raf = 0
    let timer = 0

    const tick = (now: number) => {
      const p = Math.min((now - start) / RUN_MS, 1)
      // The penguin follows the count itself, so it is at the left corner at
      // 0% and at the right corner at 100%, at any screen width.
      root?.style.setProperty('--p', String(p))
      const next = Math.round(p * 100)
      setPercent((prev) => (prev === next ? prev : next))

      if (p < 1) {
        raf = requestAnimationFrame(tick)
        return
      }

      setFading(true)
      timer = window.setTimeout(() => {
        setHidden(true)
        doneRef.current?.()
      }, FADE_MS)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [started])

  if (hidden) return null

  return (
    <div
      ref={rootRef}
      className={`fixed inset-0 z-[300] overflow-hidden bg-[#499ad6] transition-opacity duration-[400ms] ease-out ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      style={
        {
          '--p': 0,
          '--pw': 'clamp(56px, 13vw, 110px)',
        } as React.CSSProperties
      }
    >
      <span className="sr-only" role="status">
        Loading
      </span>

      {/* Same field as the landing page. Its own class keeps it out of the
          page's cursor forwarding, which looks up `.ascii-dither-bg`. */}
      <div
        className="loader-ascii pointer-events-none absolute inset-0 text-white/50"
        aria-hidden="true"
      >
        <AsciiDitherMedia mode="ascii" cellSize={16} cursorRadius={150} />
      </div>

      <div className="relative flex h-full flex-col items-center justify-center px-6 pb-[8vh]">
        <div
          className="flex items-start font-sans text-white tabular-nums"
          aria-hidden="true"
        >
          <span className="text-[clamp(4rem,18vw,14rem)] leading-none tracking-tight">
            {String(percent).padStart(2, '0')}
          </span>
          <span className="mt-[clamp(0.5rem,2.4vw,1.75rem)] ml-1 text-[clamp(1.25rem,5vw,3.5rem)] leading-none opacity-80">
            %
          </span>
        </div>
      </div>

      <img
        src="/mascot-fastest-run.svg"
        alt=""
        onLoad={() => setStarted(true)}
        onError={() => setStarted(true)}
        className="pointer-events-none absolute h-auto max-w-none select-none"
        style={{
          width: `calc(var(--pw) * ${STRIP_SCALE})`,
          left: `calc(var(--p) * (100% - var(--pw)) - var(--pw) * ${BODY_LEFT})`,
          bottom: `calc(8px - var(--pw) * ${BODY_FEET})`,
        }}
      />
    </div>
  )
}
