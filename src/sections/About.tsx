import Mascot from '../components/Mascot'

const highlights = ['Workshops', 'Competitions', 'Networking', 'Career Fair'] as const

function About() {
  return (
    <section id="about" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="text-[12px] text-white/40">01 — About</p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
            A festival built for people who make things.
          </h2>

          <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-white/50">
            {highlights.map((item) => (
              <li key={item} className="border-b border-white/15 pb-0.5">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
            <Mascot className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
            <p className="text-[13px] leading-relaxed text-white/50">
              <span className="text-white">Meet the mascot.</span> Our penguin turns up every year.
              Say hello if you see it on campus.
            </p>
          </div>
        </div>

        <div className="lg:pt-9">
          <p className="max-w-lg text-sm leading-relaxed text-white/55 sm:text-[15px]">
            IT Meet is an annual, national-level event by Kathmandu University Computer Club. It
            celebrates new work in information technology and brings together tech enthusiasts from
            all over Nepal.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/55 sm:text-[15px]">
            The week gives students a platform to share ideas, join workshops, enter competitions and
            meet the people who build Nepal&apos;s tech community.
          </p>
          <p className="mt-8 max-w-lg border-t border-white/10 pt-6 text-[13px] leading-relaxed text-white/40">
            Past editions brought in more than 10,000 participants from over 24 schools, colleges and
            universities across the country.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
