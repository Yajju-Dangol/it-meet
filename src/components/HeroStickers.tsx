import { useCallback, useEffect, useRef, useState } from 'react'

type Shape = 'penguin' | 'div' | 'tokens' | 'good' | 'apple' | 'purpose'

const stickers: { shape: Shape; position: string; tilt: string }[] = [
  // Across the strip between the kicker and the top of the mark.
  { shape: 'apple', position: 'left-[27%] top-[9%] w-[62px]', tilt: '-9deg' },
  { shape: 'purpose', position: 'left-[41%] top-[8.5%] w-[74px]', tilt: '6deg' },
  { shape: 'div', position: 'left-[56%] top-[9%] w-[100px]', tilt: '-4deg' },
  // Under the mark, above the rule.
  { shape: 'tokens', position: 'left-[26%] top-[56%] w-[124px]', tilt: '-5deg' },
  { shape: 'good', position: 'left-[42%] top-[55.5%] w-[90px]', tilt: '5deg' },
  { shape: 'penguin', position: 'left-[54%] top-[55%] w-[70px]', tilt: '8deg' },
  // Down the right column.
  { shape: 'div', position: 'right-[12%] top-[20%] w-[112px]', tilt: '7deg' },
  { shape: 'tokens', position: 'right-[1.5%] top-[33%] w-[132px]', tilt: '-6deg' },
  { shape: 'good', position: 'right-[14%] top-[45%] w-[94px]', tilt: '4deg' },
]

function Art({ shape }: { shape: Shape }) {
  if (shape === 'penguin') {
    return (
      <span className="block overflow-hidden rounded-full bg-white shadow-[inset_0_0_0_6px_rgba(6,9,13,0.06)]">
        <img
          src="/penguin.png"
          alt=""
          className="block h-auto w-full scale-[1.05]"
          draggable={false}
        />
      </span>
    )
  }

  if (shape === 'div') {
    return (
      <svg viewBox="0 0 264 160" className="block h-auto w-full" aria-hidden="true">
        <rect
          x="12"
          y="12"
          width="240"
          height="136"
          rx="30"
          fill="#FF6FA5"
          stroke="#f7f8f6"
          strokeWidth="18"
          paintOrder="stroke"
        />
        <text
          x="132"
          y="108"
          textAnchor="middle"
          fontFamily="Archivo, system-ui, sans-serif"
          fontWeight="800"
          fontSize="82"
          letterSpacing="-3"
          fill="#0a0a0a"
        >
          &lt;div&gt;
        </text>
      </svg>
    )
  }

  if (shape === 'tokens') {
    return (
      <svg viewBox="0 0 300 156" className="block h-auto w-full" aria-hidden="true">
        <rect
          x="12"
          y="12"
          width="276"
          height="132"
          rx="20"
          fill="#f3ece0"
          stroke="#f7f8f6"
          strokeWidth="18"
          paintOrder="stroke"
        />
        <text
          x="150"
          y="72"
          textAnchor="middle"
          fontFamily="Archivo, system-ui, sans-serif"
          fontWeight="800"
          fontSize="30"
          letterSpacing="0.5"
          fill="#7c2b22"
        >
          WE REQUIRE
        </text>
        <text
          x="150"
          y="112"
          textAnchor="middle"
          fontFamily="Archivo, system-ui, sans-serif"
          fontWeight="800"
          fontSize="30"
          letterSpacing="0.5"
          fill="#7c2b22"
        >
          MORE TOKENS
        </text>
      </svg>
    )
  }

  if (shape === 'good') {
    return (
      <svg viewBox="0 0 240 200" className="block h-auto w-full" aria-hidden="true">
        <path
          d="M92 26c26-14 56-10 74 6 12 11 16 26 34 34 24 11 32 34 20 56-9 17-27 22-34 38-9 20-30 30-54 26-16-3-26-13-42-13-22 0-40-14-44-34-4-16 4-28 2-44-2-20 10-36 26-42 10-4 12-23 18-27Z"
          fill="#ffffff"
          stroke="#2f6fc4"
          strokeWidth="9"
          strokeLinejoin="round"
          paintOrder="stroke"
        />
        <text
          x="120"
          y="96"
          textAnchor="middle"
          fontFamily="Archivo, system-ui, sans-serif"
          fontWeight="800"
          fontSize="34"
          fill="#2f6fc4"
        >
          DO
        </text>
        <text
          x="120"
          y="132"
          textAnchor="middle"
          fontFamily="Archivo, system-ui, sans-serif"
          fontWeight="800"
          fontSize="34"
          fill="#2f6fc4"
        >
          GOOD
        </text>
      </svg>
    )
  }

  if (shape === 'apple') {
    return (
      <svg viewBox="0 0 160 160" className="block h-auto w-full" aria-hidden="true">
        <circle
          cx="80"
          cy="80"
          r="62"
          fill="#101a24"
          stroke="#f7f8f6"
          strokeWidth="16"
          paintOrder="stroke"
        />
        <path
          d="M80 58c-14-12-34-4-36 16-2 20 12 42 22 44 4 1 8-2 14-2s10 3 14 2c10-2 24-24 22-44-2-20-22-28-36-16Z"
          fill="#31e981"
        />
        <path
          d="M80 58c1-9 6-15 15-17"
          stroke="#31e981"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 260 280" className="block h-auto w-full" aria-hidden="true">
      <path
        d="M130 12 236 72v136l-106 60L24 208V72Z"
        fill="#101a24"
        stroke="#f7f8f6"
        strokeWidth="16"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
      <text
        x="130"
        y="118"
        textAnchor="middle"
        fontFamily="Archivo, system-ui, sans-serif"
        fontWeight="800"
        fontSize="30"
        fill="#ffffff"
      >
        I GIVE A
      </text>
      <text
        x="130"
        y="154"
        textAnchor="middle"
        fontFamily="Archivo, system-ui, sans-serif"
        fontWeight="800"
        fontSize="30"
        fill="#31e981"
      >
        PURPOSE!
      </text>
      <text
        x="130"
        y="196"
        textAnchor="middle"
        fontFamily="Archivo, system-ui, sans-serif"
        fontWeight="800"
        fontSize="24"
        fill="#ffffff"
        fillOpacity="0.6"
      >
        DO YOU?
      </text>
    </svg>
  )
}

/** Die-cut stickers over the hero. Hover curls a corner, click peels one off. */
function HeroStickers() {
  const [peeled, setPeeled] = useState<number[]>([])
  const timers = useRef(new Map<number, number>())

  const peel = useCallback((index: number) => {
    window.clearTimeout(timers.current.get(index))
    setPeeled((list) => (list.includes(index) ? list : [...list, index]))
    timers.current.set(
      index,
      window.setTimeout(() => {
        setPeeled((list) => list.filter((item) => item !== index))
      }, 2800),
    )
  }, [])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => window.clearTimeout(timer))
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
      {stickers.map((sticker, index) => (
        <button
          key={`${sticker.shape}-${index}`}
          type="button"
          tabIndex={-1}
          onClick={() => peel(index)}
          style={{ ['--tilt' as string]: sticker.tilt }}
          className={`sticker pointer-events-auto ${sticker.position} ${
            peeled.includes(index) ? 'sticker-gone' : ''
          }`}
        >
          <Art shape={sticker.shape} />
          <span className="sticker-curl" />
        </button>
      ))}
    </div>
  )
}

export default HeroStickers
