import { Glass } from 'glisse'

const events = [
  {
    name: 'Hackathon',
    tag: 'Competition',
    meta: '36 hours · Teams of 2–4',
    text: 'Build a working product around this year’s theme and present it to the judges.',
  },
  {
    name: 'Capture The Flag',
    tag: 'Competition',
    meta: 'Online qualifier · Teams of 2',
    text: 'Security challenges across web, binary, crypto and forensics.',
  },
  {
    name: 'Robotics Challenge',
    tag: 'Competition',
    meta: 'On-ground · Teams of 4',
    text: 'Design, build and drive a robot through a timed arena course.',
  },
  {
    name: 'Code Sprint',
    tag: 'Competition',
    meta: '3 hours · Individual',
    text: 'Solve algorithmic problems against the clock with live scoring.',
  },
  {
    name: 'UI/UX Challenge',
    tag: 'Competition',
    meta: '6 hours · Teams of 2',
    text: 'Take a real brief from concept sketches to a clickable prototype.',
  },
  {
    name: 'Tech Talks',
    tag: 'Open session',
    meta: 'All days · Free entry',
    text: 'Short sessions from engineers, founders and researchers in the community.',
  },
] as const

function Events() {
  return (
    <section id="events" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">03 — Events</p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Pick your arena.
            </h2>
          </div>
          <a href="#register" className="text-sm font-semibold text-mint transition hover:text-white">
            See full schedule →
          </a>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <li key={event.name}>
              <Glass
                interactive
                style={{ borderRadius: 18 }}
                className="group flex h-full flex-col justify-between p-6"
              >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <Glass key={event.tag} style={{ borderRadius: 999 }} className="px-2.5 py-1">
                    <span className="font-mono text-[9px] tracking-[0.16em] text-white/60 uppercase">
                      {event.tag}
                    </span>
                  </Glass>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-tight text-white">{event.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{event.text}</p>
              </div>
              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
                {event.meta}
              </p>
              </Glass>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Events
