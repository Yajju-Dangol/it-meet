const faqs = [
  {
    q: 'Who can join IT Meet?',
    a: 'Students from schools, +2 colleges and universities across Nepal can join. Some events are open to everyone.',
  },
  {
    q: 'How do I register?',
    a: 'Registration opens with the event schedule. Follow our social pages or write to us to get the link first.',
  },
  {
    q: 'Where is the event held?',
    a: 'At Kathmandu University, Dhulikhel, Kavre. The campus is about an hour by road from Kathmandu.',
  },
  {
    q: 'Do I need a team?',
    a: 'Some competitions are solo and some need a team of two to four people. Each event card shows the format.',
  },
] as const

function Faq() {
  return (
    <section id="faq" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="text-[12px] text-white/40">07 — FAQ</p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
            Good to know.
          </h2>
          <p className="mt-4 text-[13px] leading-relaxed text-white/45">
            Still stuck? Mail us at{' '}
            <a href="mailto:itmeet@ku.edu.np" className="text-signal hover:text-white">
              itmeet@ku.edu.np
            </a>
            .
          </p>
        </div>

        <div className="border-t border-white/10">
          {faqs.map((item) => (
            <details key={item.q} className="group border-b border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-base font-medium text-white">
                {item.q}
                <span
                  aria-hidden="true"
                  className="text-xl leading-none text-white/35 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-xl pb-5 text-sm leading-relaxed text-white/55">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
