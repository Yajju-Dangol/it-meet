import { events } from '../data/events'

function Events() {
  return (
    <section id="events" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">04 — Events</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Pick your arena.
            </h2>
          </div>
          <a href="#timeline" className="text-sm font-semibold text-mint transition hover:text-white">
            See the timeline →
          </a>
        </div>

        <ul className="mt-8 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <li key={event.slug}>
              <a
                href={`#/events/${event.slug}`}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-navy/50 p-5 transition hover:border-mint/40 hover:bg-slate-deep sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-white/55 uppercase">
                      {event.tag}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">{event.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{event.summary}</p>
                </div>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
                    {event.meta}
                  </p>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-mint uppercase transition group-hover:text-white">
                    Details →
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Events
