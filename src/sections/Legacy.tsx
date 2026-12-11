const stats = [
  { value: 'Rs. 500K+', label: 'Prize pool' },
  { value: '25+', label: 'Events' },
  { value: '10K+', label: 'Participants' },
  { value: '24+', label: 'Institutions' },
] as const

function Legacy() {
  return (
    <section id="legacy" className="border-b border-white/10 bg-navy/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">02 — Legacy</p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Numbers from past editions.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/50">
            Students from schools, +2 colleges and universities across Nepal join every year.
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-ink p-8">
              <dd className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2 font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default Legacy
