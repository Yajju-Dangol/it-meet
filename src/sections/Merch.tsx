import Mascot from '../components/Mascot'

const orderHref =
  'mailto:merch@ku.edu.np?subject=' + encodeURIComponent('Merch order: IT Meet Hoodie')

const sizes = ['S', 'M', 'L', 'XL', 'XXL'] as const

function Merch() {
  return (
    <section id="merch" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
            One hoodie this year.
          </h2>
          <p className="max-w-sm text-sm text-white/50">
            Brushed fleece with the mint logo. Order by mail and pay at the campus desk.
          </p>
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-14 sm:grid-cols-[1.1fr_1fr]">
          <div className="relative flex min-h-56 items-end overflow-hidden bg-navy p-6 sm:min-h-72">
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(158deg, #08202b 0%, #10514a 60%, #2fae83 100%)',
              }}
            />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
            <Mascot className="relative mr-4 h-28 w-28 shrink-0 sm:h-36 sm:w-36" />
            <p className="relative font-mono text-[10px] tracking-[0.18em] text-white/70 uppercase">
              IT Meet 2026
              <br />
              Hoodie
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 bg-navy p-6 sm:p-8">
            <div>
              <h3 className="text-2xl font-black tracking-[-0.02em] text-white">
                IT Meet Hoodie
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                Heavy fleece, kangaroo pocket, small mint logo on the chest and the event mark on
                the back.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="font-mono text-[9px] tracking-[0.16em] text-white/45 uppercase">
                    Price
                  </dt>
                  <dd className="mt-1 text-white">Rs. 2,800</dd>
                </div>
                <div>
                  <dt className="font-mono text-[9px] tracking-[0.16em] text-white/45 uppercase">
                    Pickup
                  </dt>
                  <dd className="mt-1 text-white">At the campus desk</dd>
                </div>
              </dl>

              <p className="mt-6 font-mono text-[9px] tracking-[0.16em] text-white/45 uppercase">
                Sizes
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <li
                    key={size}
                    className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[10px] text-white/70"
                  >
                    {size}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <a
                href={orderHref}
                className="inline-flex rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
              >
                Buy the hoodie
              </a>
              <p className="mt-3 text-xs text-white/45">
                The order opens a mail with the item name. We reply with payment and pickup
                details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Merch
