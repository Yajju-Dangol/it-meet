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
    <section id="sponsors" className="border-b border-white/10 bg-navy/40 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
              06 — Sponsors
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Back the next wave of builders.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
              Partner with IT Meet to meet students who are ready to work, and to put your brand in
              front of thousands of people from Nepal&apos;s tech community.
            </p>
            <a
              href="mailto:itmeet@ku.edu.np"
              className="mt-7 inline-block rounded-full border border-mint/50 px-6 py-2.5 text-sm font-semibold text-mint transition hover:bg-mint hover:text-ink"
            >
              Become a sponsor
            </a>
          </div>

          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {tiers.map((tier) => (
              <li
                key={tier}
                className="flex min-h-24 items-end bg-ink p-4 font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase"
              >
                {tier}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Sponsors
