import Mascot from '../components/Mascot'

const highlights = ['Workshops', 'Competitions', 'Networking', 'Career Fair'] as const

function About() {
  return (
    <section id="about" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">01 — About</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            A festival built for people who make things.
          </h2>
          <ul className="mt-8 flex flex-wrap gap-2 sm:mt-10">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/12 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="relative mt-8 flex items-end gap-4 overflow-hidden rounded-xl border border-white/10 bg-navy/60 p-5 sm:mt-10">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
            <div className="pointer-events-none absolute -top-16 -left-10 h-40 w-40 rounded-full bg-blue-brand/25 blur-3xl" />
            <Mascot className="relative h-28 w-28 shrink-0 sm:h-36 sm:w-36" />
            <div className="relative pb-1">
              <p className="font-mono text-[10px] tracking-[0.18em] text-mint uppercase">
                Meet the mascot
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Our penguin turns up every year. Say hello if you see it on campus.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:pt-9">
          <p className="max-w-lg text-base leading-relaxed text-white/60">
            IT Meet is an annual, national-level event by Kathmandu University Computer Club. It
            celebrates new work in information technology and brings together tech enthusiasts from
            all over Nepal.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/60">
            The week gives students a platform to share ideas, join workshops, enter competitions and
            meet the people who build Nepal&apos;s tech community.
          </p>
          <p className="mt-8 max-w-lg border-t border-white/10 pt-6 text-sm leading-relaxed text-white/40">
            Past editions brought in more than 10,000 participants from over 24 schools, colleges and
            universities across the country.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
