import ImageStreamHero from '@/components/ui/image-stream-hero'

const CDN = 'https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev'

const IMAGES = [
  { src: `${CDN}/gradients/hero_gradient/hero-gradients-01.png` },
  { src: '/stickers/do-good-pink.png' },
  { src: `${CDN}/gradients/crimson_aura/crimson-aura-02.png` },
  { src: '/stickers/give-a-purpose.png' },
  { src: `${CDN}/gradients/hue-flow/hue-flow-01.png` },
  { src: '/ku-sticker.webp' },
  { src: `${CDN}/gradients/moon/moon-grade-03.png` },
  { src: '/clash-royale-sticker.webp' },
  { src: `${CDN}/gradients/hero_gradient/hero-gradients-03.png` },
  { src: '/docker-sticker.webp' },
  { src: `${CDN}/gradients/hue-flow/hue-flow-02.png` },
  { src: '/claude-sticker.webp' },
]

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
      {/* One grid: header, card corridor, paragraph. Each is its own row,
          so the moving cards can never cover the text. */}
      <div className="grid gap-6 sm:gap-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 text-center sm:px-10">
          <img
            src="/mascot-handshake-sticker.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="pointer-events-none w-28 select-none sm:w-40"
          />
          <h2 className="text-balance text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Numbers from past editions.
          </h2>
        </div>

        <ImageStreamHero
          images={IMAGES}
          axis={50}
          className="h-[48vh] max-h-[600px] min-h-[360px] w-full"
        />

        <p className="mx-auto max-w-xl px-5 text-center text-balance text-sm font-medium text-white sm:px-10 sm:text-base lg:text-lg">
          Students from schools, +2 colleges and universities across Nepal join every year.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-5 sm:mt-14 sm:px-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/25 bg-white/15 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-[#2f86c5]/60 p-8">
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
