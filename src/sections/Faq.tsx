import { Glass } from 'glisse'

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
    <section id="faq" className="border-b border-white/10 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">05 — FAQ</p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Good to know.
          </h2>
          <p className="mt-4 text-sm text-white/50">
            Still stuck? Mail us at{' '}
            <a href="mailto:itmeet@ku.edu.np" className="text-mint hover:text-white">
              itmeet@ku.edu.np
            </a>
            .
          </p>
        </div>

        <Glass style={{ borderRadius: 18 }} className="px-6 sm:px-7">
          <div className="divide-y divide-white/10">
            {faqs.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-white">
                {item.q}
                <span className="text-xl leading-none text-mint transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">{item.a}</p>
            </details>
            ))}
          </div>
        </Glass>
      </div>
    </section>
  )
}

export default Faq
