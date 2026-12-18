import { AwardBadge } from '../components/ui/award-badge'

// Diamond in the middle, one Gold on each side, Silver at the outer edges.
// Sizes step down from the centre: Diamond biggest, then Gold, then Silver.
const tiers = [
  { level: 'silver', title: 'Silver sponsor', subtitle: 'Silver tier', size: 'sm' },
  { level: 'gold', title: 'Gold sponsor', subtitle: 'Gold tier', size: 'md' },
  { level: 'diamond', title: 'Diamond sponsor', subtitle: 'Title partner', size: 'lg' },
  { level: 'gold', title: 'Gold sponsor', subtitle: 'Gold tier', size: 'md' },
  { level: 'silver', title: 'Silver sponsor', subtitle: 'Silver tier', size: 'sm' },
] as const

function Sponsors() {
  return (
    <section
      id="sponsors"
      className="border-b border-white/10 py-24 [content-visibility:auto] [contain-intrinsic-size:auto_700px]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Our Sponsors
        </h2>

        <div className="mt-14 flex flex-wrap items-end justify-center gap-x-2 gap-y-10 sm:gap-x-4">
          {tiers.map((tier, index) => (
            <AwardBadge
              key={`${tier.level}-${index}`}
              level={tier.level}
              title={tier.title}
              subtitle={tier.subtitle}
              size={tier.size}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Sponsors
