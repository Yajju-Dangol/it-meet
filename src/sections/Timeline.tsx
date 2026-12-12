const days = [
  {
    day: 'Day 01',
    date: '20 Jan',
    title: 'Empower Her opens',
    text: 'The week starts with Empower Her. Talks, a panel and a hands-on session for women in tech.',
    items: ['Opening session', 'Panel talk', 'Workshop'],
  },
  {
    day: 'Day 02',
    date: '21 Jan',
    title: 'Idea Pitching & Empower Her',
    text: 'Teams pitch early ideas to a panel. Empower Her close with a showcase and a meet-up.',
    items: ['Idea Pitching', 'Empower Her showcase', 'Meet-up'],
  },
  {
    day: 'Day 03',
    date: '22 Jan',
    title: 'Gaming Event',
    text: 'A full day of console and PC matches, with a knockout bracket on the main stage.',
    items: ['Gaming qualifiers', 'Knockout bracket', 'Final'],
  },
  {
    day: 'Day 04',
    date: '23 Jan',
    title: 'HackFest begins',
    text: 'Teams check in, get the theme and start building. Mentors walk the floor through the night.',
    items: ['Check-in', 'Theme reveal', 'Build sprint'],
  },
  {
    day: 'Day 05',
    date: '24 Jan',
    title: 'HackFest build day',
    text: 'Building continues with mentor check-ins. The last commit is at midnight.',
    items: ['Build sprint', 'Mentor check-ins', 'Submission'],
  },
  {
    day: 'Day 06',
    date: '25 Jan',
    title: 'Main Day & HackFest demos',
    text: 'The main day brings the demos, the stage programme and the prize ceremony.',
    items: ['HackFest demos', 'Main stage', 'Prize ceremony'],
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

        <ol className="mt-10 border-l border-white/15 sm:mt-14">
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
                <span className="font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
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
                    className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase"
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
