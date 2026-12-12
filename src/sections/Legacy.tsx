import { Glass } from 'glisse'

const stats = [
  { value: 'Rs. 500K+', label: 'Prize pool' },
  { value: '25+', label: 'Events' },
  { value: '10K+', label: 'Participants' },
  { value: '24+', label: 'Institutions' },
] as const

function Legacy() {
  return (
    <section id="legacy" className="border-b border-white/10 py-24">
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

        <Glass style={{ borderRadius: 20 }} className="mt-14 overflow-hidden">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`p-8 ${index > 0 ? 'border-white/10 max-lg:odd:border-l lg:border-l' : ''} ${index > 1 ? 'border-t lg:border-t-0' : ''} ${index === 2 ? 'border-white/10 max-lg:border-l-0' : ''}`}
              >
                <dd className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                  {stat.value}
                </dd>
                <dt className="mt-2 font-mono text-[10px] tracking-[0.18em] text-white/50 uppercase">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Glass>
      </div>
    </section>
  )
}

export default Legacy
