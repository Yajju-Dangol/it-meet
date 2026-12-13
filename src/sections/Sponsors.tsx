const tiers = [
  'Diamond',
  'Gold',
  'Silver',
  'Bronze',
  'Community',
  'Media',
  'Food & Refreshment',
  'Cloud Partner',
] as const

function Sponsors() {
  return (
    <section id="sponsors" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <p className="text-[12px] text-white/40">06 — Sponsors</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              Back the next wave of builders.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
              Partner with IT Meet to meet students who are ready to work, and to put your brand in
              front of thousands of people from Nepal&apos;s tech community.
            </p>
            <a
              href="mailto:itmeet@ku.edu.np"
              className="mt-7 inline-block rounded-sm border border-signal px-5 py-2.5 text-sm font-semibold text-signal transition-colors hover:bg-signal hover:text-ink"
            >
              Become a sponsor
            </a>
          </div>

          <ul className="border-t border-white/10">
            {tiers.map((tier, index) => (
              <li
                key={tier}
                className="flex items-center justify-between gap-4 border-b border-white/10 py-3.5 text-sm"
              >
                <span className="text-white">{tier}</span>
                <span className="text-[12px] text-white/30">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Sponsors
