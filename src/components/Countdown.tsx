import { useEffect, useState } from 'react'

const eventStart = new Date('2027-01-20T09:00:00+05:45')

type Part = { label: string; value: number }

function diff(target: Date): Part[] {
  const left = Math.max(0, target.getTime() - Date.now())
  const totalSeconds = Math.floor(left / 1000)

  return [
    { label: 'Days', value: Math.floor(totalSeconds / 86400) },
    { label: 'Hours', value: Math.floor((totalSeconds % 86400) / 3600) },
    { label: 'Minutes', value: Math.floor((totalSeconds % 3600) / 60) },
    { label: 'Seconds', value: totalSeconds % 60 },
  ]
}

type CountdownProps = {
  label?: string
  /** "hero" fills its panel with very large digits. */
  size?: 'default' | 'hero'
}

function Countdown({ label = 'Countdown to 20 January 2027', size = 'default' }: CountdownProps) {
  const [parts, setParts] = useState(() => diff(eventStart))
  const hero = size === 'hero'

  useEffect(() => {
    const timer = window.setInterval(() => setParts(diff(eventStart)), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className={hero ? 'w-full' : 'mt-8 sm:mt-10'}>
      <p
        className={`font-mono tracking-[0.18em] text-white/40 uppercase ${
          hero ? 'text-center text-[10px] sm:text-[11px]' : 'text-[10px]'
        }`}
      >
        {label}
      </p>
      <div
        className={`grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 ${
          hero
            ? 'mt-4 grid-cols-2 rounded-2xl sm:mt-6 md:grid-cols-4'
            : 'mt-3 max-w-md grid-cols-4'
        }`}
        role="timer"
        aria-label="Countdown to IT Meet 2026"
      >
        {parts.map((part) => (
          <div
            key={part.label}
            className={`bg-ink/85 text-center backdrop-blur-sm ${
              hero ? 'px-2 py-5 sm:py-7' : 'px-3 py-3'
            }`}
          >
            <p
              className={`font-bold tabular-nums text-white ${
                hero ? 'text-[clamp(2.6rem,12vw,6rem)] leading-none' : 'text-xl sm:text-2xl'
              }`}
            >
              {String(part.value).padStart(2, '0')}
            </p>
            <p
              className={`mt-1 font-mono tracking-[0.14em] text-white/40 uppercase ${
                hero ? 'mt-2 text-[9px] sm:text-[11px]' : 'text-[9px]'
              }`}
            >
              {part.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Countdown
