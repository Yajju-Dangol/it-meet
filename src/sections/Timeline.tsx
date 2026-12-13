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
    text: 'Teams pitch early ideas to a panel. Empower Her closes with a showcase and a meet-up.',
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
            <p className="text-[12px] text-white/40">03 — Timeline</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Six days, in order.
            </h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-white/45">
            A plan of the week. Times are confirmed closer to the date.
          </p>
        </div>

        <ol className="mt-10 grid gap-px border-t border-white/10 sm:mt-14">
          {days.map((item) => (
            <li
              key={item.day}
              className="grid gap-3 border-b border-white/10 py-6 sm:grid-cols-[9rem_1fr] sm:gap-8 sm:py-7"
            >
              <div className="flex items-baseline gap-3 sm:block">
                <p className="text-[13px] font-medium text-white">{item.date}</p>
                <p className="text-[12px] text-white/35 sm:mt-1">{item.day}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">{item.text}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-white/40">
                  {item.items.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Timeline
