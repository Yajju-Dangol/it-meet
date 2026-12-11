const days = [
  {
    day: 'Day 01',
    date: '18 Dec',
    title: 'Opening & Hackathon launch',
    text: 'Registration desk opens at 8 AM. The opening ceremony, theme reveal and the first sprint of the hackathon follow.',
    items: ['Opening ceremony', 'Hackathon theme reveal', 'Campus tour'],
  },
  {
    day: 'Day 02',
    date: '19 Dec',
    title: 'Workshops & Code Sprint',
    text: 'Hands-on workshops run through the morning. The individual Code Sprint starts after lunch.',
    items: ['Workshops', 'Code Sprint', 'Hackathon night shift'],
  },
  {
    day: 'Day 03',
    date: '20 Dec',
    title: 'CTF & Tech Talks',
    text: 'The security qualifier goes live and the main hall hosts the first set of talks.',
    items: ['CTF qualifier', 'Tech Talks — morning track', 'Mentor hours'],
  },
  {
    day: 'Day 04',
    date: '21 Dec',
    title: 'Career Fair & UI/UX',
    text: 'Companies meet students at the career fair while design teams work through the brief.',
    items: ['Career fair', 'UI/UX Challenge', 'Tech Talks — afternoon track'],
  },
  {
    day: 'Day 05',
    date: '22 Dec',
    title: 'Robotics & Hackathon demos',
    text: 'The arena course opens for time trials and hackathon teams present their builds.',
    items: ['Robotics time trials', 'Hackathon demo day', 'Networking evening'],
  },
  {
    day: 'Day 06',
    date: '23 Dec',
    title: 'Finals & closing',
    text: 'Knockout finals, the prize ceremony and the closing session with the KUCC team.',
    items: ['Robotics final', 'Prize ceremony', 'Closing session'],
  },
] as const

function Timeline() {
  return (
    <section id="timeline" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
              03 — Timeline
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Six days, in order.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/50">
            A plan of the week. Times are confirmed closer to the date.
          </p>
        </div>

        <ol className="mt-10 border-l border-white/10 sm:mt-14">
          {days.map((item) => (
            <li key={item.day} className="relative pb-8 pl-6 last:pb-0 sm:pl-10">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-mint ring-4 ring-ink"
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="font-mono text-[10px] tracking-[0.18em] text-mint uppercase">
                  {item.day}
                </span>
                <span className="font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase">
                  {item.date}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-white sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">{item.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.items.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/12 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Timeline
