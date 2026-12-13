const stats = [
  { value: 'Rs. 500K+', label: 'Prize pool' },
  { value: '25+', label: 'Events' },
  { value: '10K+', label: 'Participants' },
  { value: '24+', label: 'Institutions' },
] as const

function Legacy() {
  return (
    <section id="legacy" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] text-white/40">02 — Legacy</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Numbers from past editions.
            </h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-white/45">
            Students from schools, +2 colleges and universities across Nepal join every year.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-px border-y border-white/10 bg-white/10 sm:mt-14 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-ink px-1 py-6 sm:px-6 sm:py-8">
              <dd className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2 text-[12px] text-white/40">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Legacy
