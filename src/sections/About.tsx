import { Glass } from 'glisse'

const highlights = ['Workshops', 'Competitions', 'Networking', 'Career Fair'] as const

function About() {
  return (
    <section id="about" className="border-b border-white/10 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1fr] items-start">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">01 — About</p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            A festival built for people who make things.
          </h2>
          <div className="mt-10 flex flex-wrap gap-2">
            {highlights.map((item) => (
              <Glass key={item} style={{ borderRadius: 999 }} className="px-4 py-1.5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-white/65 uppercase">
                  {item}
                </span>
              </Glass>
            ))}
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
