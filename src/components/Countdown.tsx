import { useEffect, useState } from 'react'

const eventStart = new Date('2027-01-21T09:00:00+05:45')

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
}

function Countdown({ label = 'Countdown to 21 January 2027' }: CountdownProps) {
  const [parts, setParts] = useState(() => diff(eventStart))

  useEffect(() => {
    const timer = window.setInterval(() => setParts(diff(eventStart)), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="mt-8 sm:mt-10">
      <p className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
        {label}
      </p>
      <div
        className="mt-3 grid max-w-md grid-cols-4 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10"
        role="timer"
        aria-label="Countdown to IT Meet 2026"
      >
        {parts.map((part) => (
          <div key={part.label} className="bg-ink/85 px-3 py-3 text-center backdrop-blur-sm">
            <p className="text-xl font-bold tabular-nums text-white sm:text-2xl">
              {String(part.value).padStart(2, '0')}
            </p>
            <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-white/40 uppercase">
              {part.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Countdown
