import { SheenPillSurface } from '@/components/ui/sheen-pill-button'

const highlights = [
  { label: 'Workshops', width: 124 },
  { label: 'Competitions', width: 148 },
  { label: 'Networking', width: 134 },
  { label: 'Career Fair', width: 126 },
] as const

function About() {
  return (
    <section id="about" className="border-b border-white/10 py-24 [content-visibility:auto] [contain-intrinsic-size:auto_720px]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1fr] items-start">
        <div>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            A festival built for people who make things.
          </h2>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {highlights.map((item) => (
              <SheenPillSurface key={item.label} width={item.width} height={38}>
                <span className="font-mono text-[11px] tracking-[0.14em] text-white uppercase">
                  {item.label}
                </span>
              </SheenPillSurface>
            ))}
          </div>
        </div>

        <div className="lg:pt-9">
          <p className="max-w-lg text-base leading-relaxed font-medium text-[#0A2540]">
            IT Meet is an annual, national-level event by Kathmandu University Computer Club. It
            celebrates new work in information technology and brings together tech enthusiasts from
            all over Nepal.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed font-medium text-[#0A2540]">
            The week gives students a platform to share ideas, join workshops, enter competitions and
            meet the people who build Nepal&apos;s tech community.
          </p>
          <p className="mt-8 max-w-lg border-t border-white/10 pt-6 text-sm leading-relaxed font-medium text-[#0A2540]">
            Past editions brought in more than 10,000 participants from over 24 schools, colleges and
            universities across the country.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
