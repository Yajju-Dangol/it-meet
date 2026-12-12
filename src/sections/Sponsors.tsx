import { Button, Glass } from 'glisse'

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
    <section id="sponsors" className="border-b border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
              04 — Sponsors
            </p>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Back the next wave of builders.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">
              Partner with IT Meet to meet students who are ready to work, and to put your brand in
              front of thousands of people from Nepal&apos;s tech community.
            </p>
            <Button
              variant="glass"
              tint="#24e077"
              size="lg"
              className="mt-7"
              onClick={() => {
                window.location.href = 'mailto:itmeet@ku.edu.np'
              }}
            >
              Become a sponsor
            </Button>
          </div>

          <Glass style={{ borderRadius: 16 }} className="overflow-hidden">
            <ul className="grid grid-cols-2 sm:grid-cols-4">
              {tiers.map((tier, index) => (
                <li
                  key={tier}
                  className={`flex min-h-24 items-end p-4 font-mono text-[10px] tracking-[0.14em] text-white/50 uppercase ${index % 4 !== 0 ? 'border-l border-white/10' : ''} ${index >= 4 ? 'border-t border-white/10' : ''} ${index % 2 === 1 ? 'max-sm:border-l' : ''}`}
                >
                  {tier}
                </li>
              ))}
            </ul>
          </Glass>
        </div>
      </div>
    </section>
  )
}

export default Sponsors
