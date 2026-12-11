import Mascot from '../components/Mascot'
import type { EventItem } from '../data/events'

type EventPageProps = {
  event: EventItem
}

function EventPage({ event }: EventPageProps) {
  return (
    <div className="pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <a
          href="#events"
          className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase transition hover:text-mint"
        >
          ← All events
        </a>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-mint/40 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-mint uppercase">
            {event.tag}
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase">
            {event.meta}
          </span>
        </div>

        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">
          {event.name}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
          {event.summary}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#register"
            className="rounded-full bg-mint px-7 py-3 text-sm font-semibold text-ink transition hover:bg-white"
          >
            Register for this event
          </a>
          <a
            href="#timeline"
            className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
          >
            See the timeline
          </a>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <h2 className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
              About this event
            </h2>
            <div className="mt-4 space-y-4">
              {event.description.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-white/60">
                  {paragraph}
                </p>
              ))}
            </div>

            <h2 className="mt-10 font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
              How it runs
            </h2>
            <ol className="mt-4 space-y-4 border-l border-white/10 pl-6">
              {event.rounds.map((round, index) => (
                <li key={round.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-2 -left-[30px] h-2 w-2 rounded-full bg-mint ring-4 ring-ink"
                  />
                  <p className="font-mono text-[10px] tracking-[0.16em] text-white/35 uppercase">
                    Step {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-white">{round.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/55">{round.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside>
            <div className="rounded-xl border border-white/10 bg-navy/50 p-5 sm:p-6">
              <h2 className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                Event details
              </h2>
              <dl className="mt-4 divide-y divide-white/10">
                {event.format.map((row) => (
                  <div key={row.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-sm text-white/75">{row.value}</dd>
                  </div>
                ))}
                <div className="py-3 last:pb-0">
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase">
                    Prize
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-mint">{event.prize}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-ink/70 p-4">
              <Mascot className="h-14 w-14 shrink-0" />
              <p className="text-sm leading-relaxed text-white/55">
                Bring your college ID. Our penguin checks it at the gate.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

export default EventPage
