import { useRef, useState } from 'react'
import EventDialog from '../components/EventDialog'
import { events } from '../data/events'
import type { EventItem } from '../data/events'

type Open = { event: EventItem; from: DOMRect }

function Events() {
  const [open, setOpen] = useState<Open | null>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  const showEvent = (event: EventItem, trigger: HTMLButtonElement | null) => {
    if (!trigger) return
    lastTrigger.current = trigger
    setOpen({ event, from: trigger.getBoundingClientRect() })
  }

  const closeEvent = () => {
    setOpen(null)
    lastTrigger.current?.focus()
  }

  return (
    <section id="events" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
            Pick your arena.
          </h2>
          <a href="#timeline" className="text-sm font-semibold text-mint transition hover:text-white">
            See the timeline →
          </a>
        </div>

        <ul className="mt-8 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <li key={event.slug} className={index === 0 ? 'lg:col-span-1' : undefined}>
              <button
                type="button"
                onClick={(clickEvent) => showEvent(event, clickEvent.currentTarget)}
                aria-haspopup="dialog"
                className="group relative flex h-64 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-5 text-left transition hover:border-mint/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                style={{
                  background: 'linear-gradient(160deg, #08202b 0%, #10514a 62%, #2fae83 100%)',
                }}
              >
                <span className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/10" />

                <span className="relative flex items-start justify-between gap-3">
                  <span className="rounded-full border border-white/25 bg-ink/40 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white uppercase backdrop-blur-sm">
                    {event.tag}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-white/60 uppercase">
                    {event.meta.split('·')[0].trim()}
                  </span>
                </span>

                <span className="relative block">
                  <h3 className="text-2xl font-black tracking-[-0.02em] text-white">
                    {event.name}
                  </h3>
                  <span className="mt-2 block max-w-[34ch] text-sm leading-relaxed text-white/70">
                    {event.summary}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2 text-xs font-semibold text-ink transition group-hover:bg-white">
                    Open event
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <EventDialog event={open.event} from={open.from} onClose={closeEvent} />
      )}
    </section>
  )
}

export default Events
