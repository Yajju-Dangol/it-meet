import { useEffect, useState } from 'react'

const eventStart = new Date('2027-01-20T09:00:00+05:45')

type Part = { label: string; value: number }

function diff(target: Date): Part[] {
  const left = Math.max(0, target.getTime() - Date.now())
  const totalSeconds = Math.floor(left / 1000)

  return [
    { label: 'days', value: Math.floor(totalSeconds / 86400) },
    { label: 'hours', value: Math.floor((totalSeconds % 86400) / 3600) },
    { label: 'mins', value: Math.floor((totalSeconds % 3600) / 60) },
    { label: 'secs', value: totalSeconds % 60 },
  ]
}

function Countdown() {
  const [parts, setParts] = useState(() => diff(eventStart))

  useEffect(() => {
    const timer = window.setInterval(() => setParts(diff(eventStart)), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const spoken = parts.map((part) => `${part.value} ${part.label}`).join(', ')

  return (
    <div role="timer" aria-label={`Gates open in ${spoken}`}>
      <p className="text-[12px] text-white/40">Gates open in</p>
      <div className="mt-2 flex gap-5">
        {parts.map((part) => (
          <div key={part.label}>
            <p className="font-display text-[26px] leading-none font-semibold tabular-nums text-white sm:text-[30px]">
              {String(part.value).padStart(2, '0')}
            </p>
            <p className="mt-1 text-[11px] text-white/40">{part.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Countdown
