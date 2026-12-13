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
          <div>
            <p className="text-[12px] text-white/40">04 — Events</p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Pick your arena.
            </h2>
          </div>
          <a
            href="#timeline"
            className="text-sm font-semibold text-signal transition-colors hover:text-white"
          >
            See the timeline
          </a>
        </div>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {events.map((event) => (
            <li key={event.slug}>
              <button
                type="button"
                onClick={(clickEvent) => showEvent(event, clickEvent.currentTarget)}
                aria-haspopup="dialog"
                className="folder group relative block h-[268px] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:h-[300px]"
              >
                <span aria-hidden="true" className="folder-back absolute inset-0" />
                <span aria-hidden="true" className="folder-face absolute inset-px" />

                <span className="relative flex h-full flex-col justify-between px-6 pt-[20%] pb-6">
                  <span className="flex items-start justify-between gap-3 text-[12px] text-white/45">
                    <span>{event.tag}</span>
                    <span>{event.meta.split('·')[0].trim()}</span>
                  </span>

                  <span className="block">
                    <span className="block font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                      {event.name}
                    </span>
                    <span className="mt-2 block max-w-[32ch] text-[13px] leading-relaxed text-white/60">
                      {event.summary}
                    </span>
                    <span className="mt-4 inline-block text-[13px] font-semibold text-signal transition-colors group-hover:text-white">
                      Open event
                    </span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && <EventDialog event={open.event} from={open.from} onClose={closeEvent} />}
    </section>
  )
}

export default Events
