import Mascot from '../components/Mascot'

const address = ['Kathmandu University', 'Dhulikhel, Kavre 45200', 'Nepal'] as const

const mapEmbed =
  'https://www.google.com/maps?q=Kathmandu%20University%2C%20Dhulikhel%2C%20Nepal&z=15&output=embed'

const mapLink =
  'https://www.google.com/maps/dir/?api=1&destination=Kathmandu+University,+Dhulikhel,+Nepal'

function Location() {
  return (
    <section id="location" className="relative overflow-hidden border-b border-white/10 py-16 sm:py-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-mint uppercase">
              05 — Location
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Find us in Dhulikhel.
            </h2>
          </div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
            27.6194° N · 85.5472° E
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <div className="overflow-hidden rounded-xl border border-white/12 bg-ink">
            <iframe
              title="Map of Kathmandu University, Dhulikhel"
              src={mapEmbed}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-64 w-full sm:h-[420px]"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-navy/60 p-5 sm:p-7">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                Venue
              </p>
              <address className="mt-3 space-y-0.5 text-lg leading-relaxed text-white not-italic">
                {address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-4 text-sm leading-relaxed text-white/55">
                About an hour by road from Kathmandu. Take the Arniko Highway towards Dhulikhel and
                follow the signs to the campus gate.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row lg:flex-col">
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-mint px-6 py-3 text-center text-sm font-semibold text-ink transition hover:bg-white"
              >
                Get directions
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Kathmandu+University+Dhulikhel"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/10"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4 rounded-xl border border-white/10 bg-ink/70 p-4">
          <Mascot className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
          <p className="text-sm leading-relaxed text-white/60">
            <span className="font-semibold text-white">Meet me at the gate.</span> Our penguin will
            be at the main entrance to point you to the registration desk.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Location
