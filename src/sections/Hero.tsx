import { useEffect, useState } from 'react'
import StickerPeel from '../components/StickerPeel'
import { VaporCountdown } from '../components/ui/countdown-vapor-digits'
import { scrollToTarget } from '../lib/smooth-scroll'

const goTo = (href: string) => scrollToTarget(href)

// The component only shows HH:MM:SS (99h cap), so once we're weeks out this
// reads as a daily clock — it counts down the final 99 hours verbatim.
const EVENT_START = new Date('2026-12-18T10:00:00+05:45').getTime()

type StickerId =
  | 'pink'
  | 'clash'
  | 'claude'
  | 'docker'
  | 'ku'
  | 'purpose'
  | 'apple'

/** Placement of one sticker: offset from the stage centre + rendered width. */
type Place = { x: number; y: number; w: number }

type Layout = {
  stickers: Partial<Record<StickerId, Place>>
  buttons: { register: Place; explore: Place }
}

// The two CTA pills are peelable stickers too (btn-*.png, 640x320). A tap
// (press without a drag past the threshold) navigates; dragging peels them.
const ACTIONS = [
  { id: 'register', src: '/stickers/btn-register.png', rotate: -2, href: '#register', label: 'Register now' },
  { id: 'explore', src: '/stickers/btn-explore.png', rotate: 1, href: '#events', label: 'Explore events' },
] as const

const ART: { id: StickerId; src: string; rotate: number; finish?: 'gloss' | 'matte' | 'holo' }[] = [
  { id: 'pink', src: '/stickers/do-good-pink.png', rotate: -8 },
  { id: 'clash', src: '/clash-royale-sticker.webp', rotate: 6 },
  { id: 'claude', src: '/claude-sticker.webp', rotate: -6 },
  { id: 'docker', src: '/docker-sticker.webp', rotate: -5 },
  { id: 'ku', src: '/ku-sticker.webp', rotate: 5 },
  { id: 'purpose', src: '/stickers/give-a-purpose.png', rotate: -3, finish: 'holo' },
  { id: 'apple', src: '/stickers/apple.png', rotate: -4 },
]

// The hero text column (eyebrow + subline) is ~444px wide from 640px up, so the
// free gutter either side of it is (stageWidth - 444) / 2. Side stickers are
// parked inside that gutter with a gap, never over the copy.
const TEXT_HALF = 222

const sideAt = (width: number, size: number, y: number, dir: -1 | 1): Place => {
  const gutter = width / 2 - TEXT_HALF
  const gap = Math.max(12, Math.min(100, (gutter - size) / 2))
  return { w: size, x: Math.round(dir * (TEXT_HALF + gap + size / 2)), y: Math.round(y) }
}

// --- mobile (<640): stage 640px tall, no usable side gutter (the eyebrow and
// subline fill the width), so stickers live in the band above the eyebrow and
// the band under the CTA row. Checked against 320px text extremes:
// eyebrow top 226, subline bottom 426, CTA row 447-517, stage bottom 640.
const MOBILE: Layout = {
  stickers: {
    pink: { w: 103, x: -104, y: -208 },
    clash: { w: 55, x: -112, y: -134 },
    claude: { w: 77, x: 0, y: -134 },
    ku: { w: 67, x: 110, y: -130 },
    purpose: { w: 101, x: -108, y: 262 },
    docker: { w: 84, x: 6, y: 268 },
    apple: { w: 55, x: 112, y: 264 },
  },
  buttons: {
    register: { w: 140, x: -74, y: 162 },
    explore: { w: 140, x: 74, y: 162 },
  },
}

// --- tablet (640-1023): stage 640px tall, eyebrow top 158, subline bottom 444,
// gutters 98-289px wide. Pink/mascot sit in the band above the eyebrow, the
// remaining four park in the gutters, small purpose/apple under the CTA row.
// Placed against absolute stage rows, then converted to centre offsets.
const tablet = (width: number): Layout => {
  const CENTRE = 320
  const pinkW = Math.round(Math.min(195, width * 0.13))
  const sideW = (ref: number) =>
    Math.round(Math.min(ref, (width / 2 - TEXT_HALF) * 0.75, 131))
  return {
    stickers: {
      pink: { w: pinkW, x: -(pinkW / 2 + 40), y: 146 - pinkW / 2 - CENTRE },
      claude: sideAt(width, sideW(205), 221 - CENTRE, -1),
      clash: sideAt(width, sideW(118), 221 - CENTRE, 1),
      docker: sideAt(width, sideW(182), 387 - CENTRE, -1),
      ku: sideAt(width, sideW(138), 387 - CENTRE, 1),
      purpose: { w: 84, x: -140, y: 596 - CENTRE },
      apple: { w: 54, x: 148, y: 604 - CENTRE },
    },
    buttons: {
      register: { w: 156, x: -84, y: 497 - CENTRE },
      explore: { w: 176, x: 91, y: 502 - CENTRE },
    },
  }
}

// --- laptop (1024-1279): stage 800px tall, eyebrow top 236, subline bottom
// 524, gutters 290-417px wide. Same framing as tablet with room to breathe.
const laptop = (width: number): Layout => {
  const CENTRE = 400
  const pinkW = Math.round(Math.min(195, width * 0.13))
  const sideW = (ref: number) => Math.round(Math.min(ref, (width / 2 - TEXT_HALF) * 0.75))
  return {
    stickers: {
      pink: { w: pinkW, x: -(pinkW / 2 + 40), y: 224 - pinkW / 2 - CENTRE },
      claude: sideAt(width, sideW(205), 300 - CENTRE, -1),
      clash: sideAt(width, sideW(118), 300 - CENTRE, 1),
      docker: sideAt(width, sideW(182), 500 - CENTRE, -1),
      ku: sideAt(width, sideW(138), 500 - CENTRE, 1),
      purpose: { w: 140, x: -175, y: 706 - CENTRE },
      apple: { w: 82, x: 175, y: 706 - CENTRE },
    },
    buttons: {
      register: { w: 170, x: -92, y: 586 - CENTRE },
      explore: { w: 198, x: 97, y: 586 - CENTRE },
    },
  }
}

// --- laptop large / desktop (>=1280): the approved 1280px composition.
const WIDE: Layout = {
  stickers: {
    pink: { w: 195, x: -175, y: -235 },
    claude: { w: 205, x: -428, y: -90 },
    clash: { w: 118, x: 428, y: -90 },
    docker: { w: 182, x: -428, y: 90 },
    ku: { w: 138, x: 428, y: 90 },
    purpose: { w: 212, x: -175, y: 235 },
    apple: { w: 118, x: 175, y: 235 },
  },
  buttons: {
    register: { w: 170, x: -90, y: 158 },
    explore: { w: 198, x: 95, y: 158 },
  },
}

const layoutFor = (width: number): Layout =>
  width < 640 ? MOBILE : width >= 1280 ? WIDE : width >= 1024 ? laptop(width) : tablet(width)

function Hero() {
  const [width, setWidth] = useState(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth,
  )
  // Touch screens get plain pictures: the peel needs a hovering pointer, and
  // ten WebGL canvases cost a phone far more than they give back.
  const [staticStickers, setStaticStickers] = useState(false)

  useEffect(() => {
    const update = () => setWidth(window.innerWidth)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    const media = window.matchMedia('(pointer: coarse)')
    const sync = () => setStaticStickers(media.matches || window.innerWidth < 640)
    sync()
    media.addEventListener('change', sync)
    window.addEventListener('resize', sync)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])

  const layout = layoutFor(width)
  // StickerPeel only reads initialPosition on mount, so the key carries the
  // tier (and a coarse width bucket) to re-place stickers when the screen changes.
  const key = `${width < 640 ? 'm' : width < 1024 ? 't' : width < 1280 ? 'l' : 'w'}-${Math.round(width / 32)}`

  return (
    <section id="top" className="relative overflow-x-clip border-b border-white/10">
      <div className="relative h-[640px] sm:h-[640px] lg:h-[800px]">
        <div className="absolute inset-0 z-0 flex flex-col items-center justify-center px-6 pt-24 pb-10 text-center sm:pt-0 sm:pb-0">
          <p className="w-full font-mono text-[8px] leading-relaxed tracking-[0.14em] text-white/60 uppercase sm:w-auto sm:text-[11px] sm:tracking-[0.22em]">
            Kathmandu University Computer Club presents
          </p>
          <h1 className="mt-5 w-full max-w-full text-[clamp(2.2rem,11vw,5.5rem)] leading-[0.98] font-black tracking-[-0.03em] text-white">
            IT MEET
            <br />
            2026
          </h1>
          <p className="mt-5 w-full max-w-md px-2 text-sm leading-snug text-white/70 sm:mt-6 sm:w-auto sm:px-0 sm:text-lg">
            itmeet &rsquo;26 — Nepal&rsquo;s national-level IT festival. Connect. Compute. Create.
          </p>
          {/* Spacer keeps the centred text block at the same height the old
              button row occupied, so the pill stickers land below the
              subline exactly where the buttons were. */}
          <div className="h-[44px] sm:h-[40px]" aria-hidden="true" />
        </div>

        {ART.map((art) => {
          const place = layout.stickers[art.id]
          if (!place) return null
          if (staticStickers) {
            return (
              <img
                key={`${art.id}-${key}`}
                src={art.src}
                alt=""
                draggable={false}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 max-w-none select-none"
                style={{
                  width: place.w,
                  transform: `translate(-50%, -50%) translate(${place.x}px, ${place.y}px) rotate(${art.rotate}deg)`,
                  filter: 'drop-shadow(0 10px 16px rgb(0 0 0 / 0.28))',
                }}
              />
            )
          }
          return (
            <StickerPeel
              key={`${art.id}-${key}`}
              imageSrc={art.src}
              width={place.w}
              rotate={art.rotate}
              finish={art.finish ?? 'gloss'}
              peelBackHoverPct={25}
              peelBackActivePct={40}
              initialPosition={{ x: place.x, y: place.y }}
            />
          )
        })}

        {ACTIONS.map(({ id, src, rotate, href, label }) => {
          const place = layout.buttons[id]
          if (staticStickers) {
            return (
              <button
                key={`${id}-${key}`}
                type="button"
                onClick={() => goTo(href)}
                className="absolute top-1/2 left-1/2 border-0 bg-transparent p-0"
                style={{
                  width: place.w,
                  transform: `translate(-50%, -50%) translate(${place.x}px, ${place.y}px) rotate(${rotate}deg)`,
                  filter: 'drop-shadow(0 10px 16px rgb(0 0 0 / 0.28))',
                }}
              >
                <img src={src} alt={label} draggable={false} className="block h-auto w-full" />
              </button>
            )
          }
          return (
            <StickerPeel
              key={`${id}-${key}`}
              imageSrc={src}
              width={place.w}
              rotate={rotate}
              finish="gloss"
              draggable={false}
              peelBackHoverPct={25}
              peelBackActivePct={40}
              initialPosition={{ x: place.x, y: place.y }}
              onTap={() => goTo(href)}
            />
          )
        })}

        {/* Screen-reader / keyboard fallback for the sticker buttons */}
        <nav aria-label="Hero actions" className="sr-only">
          {ACTIONS.map(({ href, label }) => (
            <a key={href} href={href} onClick={(e) => { e.preventDefault(); goTo(href) }}>
              {label}
            </a>
          ))}
        </nav>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mt-14 grid items-stretch gap-5 pb-16 sm:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
          {/* Official mascot in an Obsidian-Mint bento card */}
          <div className="relative flex items-center justify-center overflow-hidden rounded-3xl border border-[#232A28] bg-[#141918] p-5">
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(70% 65% at 50% 56%, rgba(158,224,181,0.32) 0%, rgba(31,59,51,0.85) 48%, rgba(20,25,24,0) 78%)',
              }}
            />
            <img
              src="/animation-mascot.svg"
              alt="IT Meet ’26 penguin mascot"
              draggable={false}
              className="relative h-52 w-auto max-w-none select-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)] sm:h-60"
            />
            <span className="absolute bottom-4 left-4 rounded-full border border-[#9EE0B5]/35 bg-[#0B0E0D]/70 px-3 py-1 font-mono text-[9px] tracking-[0.18em] text-[#9EE0B5] uppercase">
              Official Mascot
            </span>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl border border-[#232A28] bg-[#141918] px-6 py-10 text-center">
            <p className="font-mono text-lg tracking-[0.18em] text-white uppercase sm:text-2xl lg:text-3xl">
              Countdown to IT Meet &rsquo;26
            </p>
            <div className="mt-3">
              <VaporCountdown
                targetDate={EVENT_START}
                className="text-white"
                fontSize="clamp(2.5rem, 6.5vw, 6rem)"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
