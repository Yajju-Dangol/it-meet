const stats = [
  { value: 'Rs. 500K+', label: 'Prize pool' },
  { value: '25+', label: 'Events' },
  { value: '10K+', label: 'Participants' },
  { value: '24+', label: 'Institutions' },
]

function Legacy() {
  return (
    <section
      id="legacy"
      className="border-b border-white/10 pt-6 pb-16 [content-visibility:auto] [contain-intrinsic-size:auto_900px] sm:pt-10 sm:pb-20"
    >
      <div className="grid gap-6 sm:gap-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:px-10">
          <img
            src="/mascot-handshake-sticker.webp"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none w-44 select-none sm:w-64"
          />
          <h2 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Numbers from past editions.
          </h2>
        </div>

        <p className="mx-auto max-w-xl px-5 text-center text-balance text-sm font-medium text-white sm:px-10 sm:text-base lg:text-lg">
          Students from schools, +2 colleges and universities across Nepal join every year.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-5 sm:mt-14 sm:px-10">
        <dl className="legacy-stats grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/25 bg-white/15 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="legacy-stat bg-[#2f86c5]/60 p-8">
              <dd className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                {stat.value}
              </dd>
              <dt className="mt-2 font-mono text-[10px] tracking-[0.18em] text-white uppercase">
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
