import { Fragment, useEffect, useState } from 'react'

// ---------------------------------------------------------------------------
// FrostCountdown — plain numeral countdown (days, hours, minutes). Large white
// digits above uppercase labels, generous top and bottom padding. Plain React
// state, one update per second, no canvas and no animation loop.
// ---------------------------------------------------------------------------

const DEFAULT_LABELS = ['DAY', 'HOUR', 'MINUTE'] as const

function remainingParts(targetMs: number, nowMs: number) {
  const rem = Math.max(0, Math.floor((targetMs - nowMs) / 1000))
  const d = Math.min(99, Math.floor(rem / 86400))
  const h = Math.floor((rem % 86400) / 3600)
  const m = Math.floor((rem % 3600) / 60)
  const pad = (n: number) => String(n).padStart(2, '0')
  return [pad(d), pad(h), pad(m)] as const
}

export function FrostCountdown({
  targetDate,
  labels = DEFAULT_LABELS,
  className = '',
}: {
  /** countdown target — Date, ISO string, or epoch ms; defaults to 24h from mount */
  targetDate?: Date | string | number
  /** labels under each group; null hides the row */
  labels?: readonly [string, string, string] | null
  /** extra classes merged onto the rendered root element */
  className?: string
}) {
  const targetKey =
    targetDate instanceof Date ? targetDate.getTime() : targetDate

  const [fallbackTarget] = useState(() => Date.now() + 86_400_000)
  const targetMs =
    targetKey == null
      ? fallbackTarget
      : typeof targetKey === 'number'
        ? targetKey
        : new Date(targetKey).getTime()

  const [now, setNow] = useState(() => Date.now())

  // Wake on each second boundary instead of polling on a fixed interval.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      setNow(Date.now())
      timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 15)
    }
    timer = setTimeout(tick, 1000 - (Date.now() % 1000) + 15)
    return () => clearTimeout(timer)
  }, [targetKey])

  const parts = remainingParts(targetMs, now)
  const datetime = `P${parts[0]}DT${parts[1]}H${parts[2]}M`

  return (
    <div
      className={`inline-flex items-end justify-center gap-6 py-8 sm:gap-12 sm:py-12 ${className}`}
      style={{ ['--num-size' as string]: 'clamp(4rem, 13vw, 8.5rem)' }}
    >
      <time dateTime={datetime} aria-live="off" className="contents">
        {parts.map((value, group) => (
          <Fragment key={group}>
            <span className="flex flex-col items-center gap-3">
              <span
                className="font-sans leading-none font-normal tracking-tight text-white tabular-nums"
                style={{ fontSize: 'var(--num-size)' }}
              >
                {value}
              </span>
              {labels && (
                <span className="font-mono text-xs font-semibold tracking-[0.3em] text-[#0A2540] uppercase sm:text-sm">
                  {labels[group]}
                </span>
              )}
            </span>
          </Fragment>
        ))}
      </time>
    </div>
  )
}
