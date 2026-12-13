import Mascot from '../components/Mascot'

const orderHref =
  'mailto:merch@ku.edu.np?subject=' + encodeURIComponent('Merch order: IT Meet Hoodie')

const sizes = ['S', 'M', 'L', 'XL', 'XXL'] as const

function Merch() {
  return (
    <section id="merch" className="border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] text-white/40">10 — Merch</p>
            <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
              One hoodie this year.
            </h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-white/45">
            Brushed fleece with the mint logo. Order by mail and pay at the campus desk.
          </p>
        </div>

        <div className="mt-10 grid border-y border-white/10 sm:mt-14 sm:grid-cols-[1fr_1.1fr]">
          <div className="flex items-end gap-5 border-b border-white/10 bg-white/[0.02] p-6 sm:min-h-80 sm:border-r sm:border-b-0 sm:p-8">
            <Mascot className="h-24 w-24 shrink-0 sm:h-32 sm:w-32" />
            <p className="pb-1 text-[12px] leading-relaxed text-white/45">
              IT Meet 2026
              <br />
              Hoodie
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8">
            <div>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-white">IT Meet Hoodie</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                Heavy fleece, kangaroo pocket, small mint logo on the chest and the event mark on the
                back.
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
                <div>
                  <dt className="text-[12px] text-white/40">Price</dt>
                  <dd className="mt-1 text-white">Rs. 2,800</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-white/40">Pickup</dt>
                  <dd className="mt-1 text-white">At the campus desk</dd>
                </div>
              </dl>

              <p className="mt-6 text-[12px] text-white/40">Sizes</p>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/70">
                {sizes.map((size) => (
                  <li key={size} className="border-b border-white/15 pb-0.5">
                    {size}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <a
                href={orderHref}
                className="inline-block rounded-sm bg-signal px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
              >
                Buy the hoodie
              </a>
              <p className="mt-3 text-[12px] text-white/35">
                The order opens a mail with the item name. We reply with payment and pickup details.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Merch
