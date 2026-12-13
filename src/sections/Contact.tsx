import { socials } from '../data/socials'

type Person = { role: string; name: string; phone: string }

const people: Person[] = [
  {
    role: 'IT Meet Coordinator',
    name: 'Sahaj Wagle',
    phone: '',
  },
  {
    role: 'KUCC President',
    name: 'Mimansh Neupane',
    phone: '',
  },
]

function Contact() {
  return (
    <section id="contact" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="text-[12px] text-white/40">08 — Contact</p>
            <h2 className="mt-4 max-w-md text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Talk to us.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
              Questions about an event, a team entry or a partnership? Call the coordinators or send a
              mail. We reply on working days.
            </p>

            <ul className="mt-8 grid gap-px border-y border-white/10 bg-white/10 sm:grid-cols-2">
              {people.map((person) => (
                <li key={person.name} className="bg-ink p-5">
                  <p className="text-[12px] text-white/40">{person.role}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{person.name}</p>
                  {person.phone ? (
                    <a
                      href={`tel:${person.phone.replace(/\s/g, '')}`}
                      className="mt-1 inline-block text-sm text-signal hover:text-white"
                    >
                      {person.phone}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>

            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="text-[12px] text-white/40">Email</dt>
                <dd className="mt-1.5">
                  <a href="mailto:itmeet@ku.edu.np" className="text-base text-white hover:text-signal">
                    itmeet@ku.edu.np
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] text-white/40">Campus</dt>
                <dd className="mt-1.5 text-base leading-relaxed text-white">
                  Kathmandu University
                  <br />
                  Dhulikhel, Kavre 45200, Nepal
                </dd>
              </div>
            </dl>

            <h3 className="mt-8 text-[12px] text-white/40">Follow us</h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="border-t border-white/10 pt-8 lg:pt-0 lg:border-t-0"
          >
            <h3 className="text-lg font-semibold tracking-[-0.01em] text-white">Send a message</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[12px] text-white/40">Name</span>
                <input
                  name="name"
                  required
                  className="mt-2 w-full rounded-sm border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-signal focus:outline-none"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-[12px] text-white/40">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-sm border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-signal focus:outline-none"
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="text-[12px] text-white/40">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                className="mt-2 w-full resize-y rounded-sm border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-signal focus:outline-none"
                placeholder="How can we help?"
              />
            </label>
            <button
              type="submit"
              className="mt-5 w-full rounded-sm bg-signal px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white sm:w-auto"
            >
              Send message
            </button>
            <p className="mt-3 text-[12px] text-white/30">
              The form is a placeholder. Connect it to your mail service.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
