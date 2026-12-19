import { useEffect, useState } from 'react'
import StickerPeel from '../components/StickerPeel'
import { FrostCountdown } from '../components/ui/countdown-frost-glass'
import { scrollToTarget } from '../lib/smooth-scroll'

const goTo = (href: string) => scrollToTarget(href)

// The component only shows HH:MM:SS (99h cap), so once we're weeks out this
// reads as a daily clock — it counts down the final 99 hours verbatim.
const EVENT_START = new Date('2027-01-25T10:00:00+05:45').getTime()

type StickerId =
  | 'pink'
  | 'clash'
  | 'claude'
  | 'mascot'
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
  { id: 'register', src: '/stickers/btn-register.png', rotate: -2, href: '#events', label: 'Register now' },
  { id: 'explore', src: '/stickers/btn-explore.png', rotate: 1, href: '#events', label: 'Explore events' },
] as const

const ART: { id: StickerId; src: string; rotate: number; finish?: 'gloss' | 'matte' | 'holo' }[] = [
  { id: 'pink', src: '/hackfest-sticker.webp', rotate: -8 },
  { id: 'clash', src: '/clash-royale-sticker.webp', rotate: 6 },
  { id: 'claude', src: '/claude-sticker.webp', rotate: -6 },
  { id: 'mascot', src: '/animation-mascot.svg', rotate: 4 },
  { id: 'docker', src: '/docker-sticker.webp', rotate: -5 },
  { id: 'ku', src: '/ku-sticker.webp', rotate: 5 },
  { id: 'purpose', src: '/diva-sticker.webp', rotate: -3 },
  { id: 'apple', src: '/acoustic-sticker.webp', rotate: -4 },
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
// the band under the CTA row. Sizes and positions follow the screen width so
// the stickers stay larger on phones while clearing the text at every width.
//
// Bounding-box ratios (rotated width and height over rendered width) measured
// from the live stickers; used to anchor edges and keep clear gaps.
const BOX = {
  pink: { w: 1.097, h: 0.835 },
  clash: { w: 1.11, h: 1.11 },
  claude: { w: 1.117, h: 1.117 },
  mascot: { w: 1.103, h: 1.379 },
  ku: { w: 1.09, h: 1.09 },
  purpose: { w: 1.023, h: 0.392 },
  docker: { w: 1.083, h: 1.083 },
  apple: { w: 1.073, h: 1.055 },
} as const

// Top of the readable text block on mobile. The text stack is vertically
// centred in the 640px stage; the title grows with 11vw and the subline is
// three lines on narrow phones, two above ~345px.
const mobileTextTop = (width: number) =>
  299.5 - width * 0.1078 - (width < 345 ? 29 : 19.5)

const mobile = (width: number): Layout => {
  const CENTRE = 320
  const W = width / 2
  const textTop = mobileTextTop(width)
  const topEdge = 66
  const bottomOfTopBand = textTop - 8

  const place = (box: { w: number; h: number }, w: number, cx: number, bottom: number): Place => {
    const bh = w * box.h
    return { w, x: cx - W, y: bottom - bh / 2 - CENTRE }
  }

  // Bottom band: three stickers between the CTA row and the stage bottom.
  const kb = Math.min(1.22, 1.08 + Math.max(0, width - 320) * 0.0008)
  const purposeW = Math.round(130 * kb)
  const dockerW = Math.round(84 * kb)
  const appleW = Math.round(55 * kb)
  const purposeBox = { w: purposeW * BOX.purpose.w, h: purposeW * BOX.purpose.h }
  const dockerBox = { w: dockerW * BOX.docker.w, h: dockerW * BOX.docker.h }
  const appleBox = { w: appleW * BOX.apple.w, h: appleW * BOX.apple.h }
  const bottomStickers: Record<'purpose' | 'docker' | 'apple', Place> = {
    purpose: {
      w: purposeW,
      x: 6 + purposeBox.w / 2 - W,
      y: 616 - purposeBox.h / 2 - CENTRE,
    },
    docker: {
      w: dockerW,
      x: (6 + purposeBox.w + (width - 6 - appleBox.w)) / 2 - W,
      y: 636 - dockerBox.h / 2 - CENTRE,
    },
    apple: {
      w: appleW,
      x: width - 6 - appleBox.w / 2 - W,
      y: 620 - appleBox.h / 2 - CENTRE,
    },
  }

  const topStickers: Partial<Record<StickerId, Place>> = {}

  if (width >= 480) {
    // Wide phones: pink and mascot hug the top corners and the other three
    // sit in the gap between them, bottom-aligned above the eyebrow.
    const k = Math.min(1.24, (width - 44) / 397)
    const pinkW = Math.round(103 * k)
    const mascotW = Math.round(58 * k)
    const clashW = Math.round(55 * k)
    const claudeW = Math.round(77 * k)
    const kuW = Math.round(67 * k)
    const pinkBox = { w: pinkW * BOX.pink.w, h: pinkW * BOX.pink.h }
    const mascotBox = { w: mascotW * BOX.mascot.w, h: mascotW * BOX.mascot.h }
    const clashBox = { w: clashW * BOX.clash.w, h: clashW * BOX.clash.h }
    const claudeBox = { w: claudeW * BOX.claude.w, h: claudeW * BOX.claude.h }
    const kuBox = { w: kuW * BOX.ku.w, h: kuW * BOX.ku.h }
    const pinkLeft = 8
    const mascotRight = width - 8
    const gapStart = pinkLeft + pinkBox.w
    const gapEnd = mascotRight - mascotBox.w
    const gap = Math.max(0, gapEnd - gapStart - (clashBox.w + claudeBox.w + kuBox.w)) / 4
    let cursor = gapStart + gap
    topStickers.pink = place(BOX.pink, pinkW, pinkLeft + pinkBox.w / 2, topEdge + pinkBox.h)
    topStickers.mascot = place(BOX.mascot, mascotW, mascotRight - mascotBox.w / 2, topEdge + mascotBox.h)
    topStickers.clash = place(BOX.clash, clashW, cursor + clashBox.w / 2, bottomOfTopBand)
    cursor += clashBox.w + gap
    topStickers.claude = place(BOX.claude, claudeW, cursor + claudeBox.w / 2, bottomOfTopBand)
    cursor += claudeBox.w + gap
    topStickers.ku = place(BOX.ku, kuW, cursor + kuBox.w / 2, bottomOfTopBand)
  } else {
    // Narrow phones: pink top-left, mascot top-right, clash under pink,
    // claude between them and ku under mascot. The right-hand stack (mascot
    // plus ku) sets the shared scale so it always fits the top band.
    const k = Math.min(1.16, 0.97 + Math.max(0, width - 320) * 0.0017)
    const bandHeight = bottomOfTopBand - topEdge
    const rightStack = Math.min(1.1, bandHeight / 153)
    const pinkW = Math.round(103 * k)
    const clashW = Math.round(55 * k)
    const claudeW = Math.round(77 * k)
    const mascotW = Math.round(58 * rightStack)
    const kuW = Math.round(67 * rightStack)
    const pinkBox = { w: pinkW * BOX.pink.w, h: pinkW * BOX.pink.h }
    const clashBox = { w: clashW * BOX.clash.w, h: clashW * BOX.clash.h }
    const mascotBox = { w: mascotW * BOX.mascot.w, h: mascotW * BOX.mascot.h }
    const kuBox = { w: kuW * BOX.ku.w, h: kuW * BOX.ku.h }
    const pinkLeft = 2
    topStickers.pink = place(BOX.pink, pinkW, pinkLeft + pinkBox.w / 2, topEdge + pinkBox.h)
    topStickers.clash = place(BOX.clash, clashW, 14 + clashBox.w / 2, bottomOfTopBand)
    topStickers.claude = place(BOX.claude, claudeW, W, bottomOfTopBand)
    topStickers.mascot = place(BOX.mascot, mascotW, width - 8 - mascotBox.w / 2, topEdge + mascotBox.h)
    topStickers.ku = place(BOX.ku, kuW, width - 8 - kuBox.w / 2, bottomOfTopBand)
  }

  return {
    stickers: { ...topStickers, ...bottomStickers },
    buttons: {
      register: { w: 140, x: -74, y: 162 },
      explore: { w: 140, x: 74, y: 162 },
    },
  }
}

// --- tablet (640-1023): stage 640px tall, eyebrow top 158, subline bottom 444,
// gutters 98-289px wide. Pink/mascot sit in the band above the eyebrow, the
// remaining four park in the gutters, small purpose/apple under the CTA row.
// Placed against absolute stage rows, then converted to centre offsets.
const tablet = (width: number): Layout => {
  const CENTRE = 320
  const pinkW = Math.round(Math.min(195, width * 0.13))
  const clashW = Math.round(Math.min(172, width * 0.115))
  const mascotW = Math.round(clashW * 0.7)
  const sideW = (ref: number) =>
    Math.round(Math.min(ref, (width / 2 - TEXT_HALF) * 0.75, 131))
  return {
    stickers: {
      pink: { w: pinkW, x: -(pinkW / 2 + 40), y: 146 - pinkW / 2 - CENTRE },
      mascot: { w: mascotW, x: mascotW / 2 + 40, y: 146 - mascotW / 2 - CENTRE },
      claude: sideAt(width, sideW(205), 221 - CENTRE, -1),
      clash: sideAt(width, sideW(118), 221 - CENTRE, 1),
      docker: sideAt(width, sideW(182), 387 - CENTRE, -1),
      ku: sideAt(width, sideW(138), 387 - CENTRE, 1),
      purpose: { w: 120, x: -140, y: 596 - CENTRE },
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
  const clashW = Math.round(Math.min(172, width * 0.115))
  const mascotW = Math.round(clashW * 0.7)
  const sideW = (ref: number) => Math.round(Math.min(ref, (width / 2 - TEXT_HALF) * 0.75))
  return {
    stickers: {
      pink: { w: pinkW, x: -(pinkW / 2 + 40), y: 224 - pinkW / 2 - CENTRE },
      mascot: { w: mascotW, x: mascotW / 2 + 40, y: 224 - mascotW / 2 - CENTRE },
      claude: sideAt(width, sideW(205), 300 - CENTRE, -1),
      clash: sideAt(width, sideW(118), 300 - CENTRE, 1),
      docker: sideAt(width, sideW(182), 500 - CENTRE, -1),
      ku: sideAt(width, sideW(138), 500 - CENTRE, 1),
      purpose: { w: 200, x: -175, y: 706 - CENTRE },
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
    mascot: { w: 120, x: 175, y: -235 },
    claude: { w: 205, x: -428, y: -90 },
    clash: { w: 118, x: 428, y: -90 },
    docker: { w: 182, x: -428, y: 90 },
    ku: { w: 138, x: 428, y: 90 },
    purpose: { w: 300, x: -185, y: 245 },
    apple: { w: 118, x: 175, y: 235 },
  },
  buttons: {
    register: { w: 170, x: -90, y: 158 },
    explore: { w: 198, x: 95, y: 158 },
  },
}

const layoutFor = (width: number): Layout =>
  width < 640 ? mobile(width) : width >= 1280 ? WIDE : width >= 1024 ? laptop(width) : tablet(width)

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
          <p className="w-full font-mono text-[8px] leading-relaxed font-bold tracking-[0.06em] text-[#0A2540] uppercase sm:w-auto sm:text-[11px] sm:tracking-[0.1em]">
            Kathmandu University Computer Club presents
          </p>
          <h1 className="mt-5 w-full max-w-full text-[clamp(2.2rem,11vw,5.5rem)] leading-[0.98] font-black tracking-[-0.03em] text-white">
            IT MEET
            <br />
            2026
          </h1>
          <p className="mt-5 w-full max-w-md px-2 text-sm leading-snug font-medium text-[#0A2540] sm:mt-6 sm:w-auto sm:px-0 sm:text-lg">
            itmeet &rsquo;26 — Nepal&rsquo;s national-level IT festival. Connect. Compute. Create.
          </p>
          {/* Spacer keeps the centred text block at the same height the old
              button row occupied, so the pill stickers land below the
              subline exactly where the buttons were. */}
          <div className="h-[44px] sm:h-[40px]" aria-hidden="true" />
        </div>

        {ART.map((art, i) => {
          const place = layout.stickers[art.id]
          if (!place) return null
          const breatheDelay = ((i % 5) * 0.45).toFixed(2) + 's'
          if (staticStickers) {
            return (
              <img
                key={`${art.id}-${key}`}
                src={art.src}
                alt=""
                draggable={false}
                aria-hidden="true"
                className="sticker-breathe pointer-events-none absolute top-1/2 left-1/2 max-w-none select-none"
                style={{
                  width: place.w,
                  transform: `translate(-50%, -50%) translate(${place.x}px, ${place.y}px) rotate(${art.rotate}deg)`,
                  filter: 'drop-shadow(0 10px 16px rgb(0 0 0 / 0.28))',
                  ['--breathe-delay' as string]: breatheDelay,
                }}
              />
            )
          }
          return (
            <StickerPeel
              key={`${art.id}-${key}`}
              className="sticker-breathe"
              style={{ ['--breathe-delay' as string]: breatheDelay }}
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
        <div className="mt-16 flex flex-col items-center pb-16 text-center">
          <p className="font-mono text-lg tracking-[0.18em] text-white uppercase sm:text-2xl lg:text-3xl">
            Countdown to IT Meet &rsquo;26
          </p>
          <div className="mt-3">
            <FrostCountdown targetDate={EVENT_START} className="text-[#0A2540]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
