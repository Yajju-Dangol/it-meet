import { useState } from 'react'

type MascotProps = {
  className?: string
}

const sources = ['/penguin.png', '/penguin.svg', '/penguin.webp', '/mascot.png'] as const

function PenguinSvg({ className }: MascotProps) {
  return (
    <svg
      viewBox="0 0 200 232"
      role="img"
      aria-label="IT Meet penguin mascot"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mascot-scarf" x1="58" y1="126" x2="142" y2="126" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2f8bf0" />
          <stop offset="1" stopColor="#3ed598" />
        </linearGradient>
        <linearGradient id="mascot-body" x1="100" y1="18" x2="100" y2="206" gradientUnits="userSpaceOnUse">
          <stop stopColor="#16394b" />
          <stop offset="1" stopColor="#0a1a24" />
        </linearGradient>
        <linearGradient id="mascot-belly" x1="100" y1="60" x2="100" y2="204" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f4fafd" />
          <stop offset="1" stopColor="#c8dde9" />
        </linearGradient>
      </defs>

      <ellipse cx="100" cy="216" rx="54" ry="9" fill="#3ed598" opacity="0.18" />

      <path d="M74 206c-8 0-12 4-12 8s6 6 14 6h14c4 0 6-3 6-7s-3-7-7-7H74Z" fill="#3ed598" />
      <path d="M126 206c8 0 12 4 12 8s-6 6-14 6h-14c-4 0-6-3-6-7s3-7 7-7h15Z" fill="#3ed598" />

      <path
        d="M100 16c40 0 64 42 64 100 0 58-28 92-64 92S36 174 36 116C36 58 60 16 100 16Z"
        fill="url(#mascot-body)"
        stroke="#2a5a72"
        strokeWidth="2"
      />

      <path
        d="M100 54c30 0 47 40 47 82 0 37-21 62-47 62s-47-25-47-62c0-42 17-82 47-82Z"
        fill="url(#mascot-belly)"
      />

      <path
        d="M44 104c-12 20-14 50-4 68 8-4 12-32 10-56l-6-12Z"
        fill="#0a1a24"
        stroke="#2a5a72"
        strokeWidth="2"
      />
      <path
        d="M156 104c12 20 14 50 4 68-8-4-12-32-10-56l6-12Z"
        fill="#0a1a24"
        stroke="#2a5a72"
        strokeWidth="2"
      />

      <ellipse cx="80" cy="80" rx="11" ry="12" fill="#ffffff" />
      <ellipse cx="120" cy="80" rx="11" ry="12" fill="#ffffff" />
      <ellipse cx="81" cy="82" rx="5.5" ry="6" fill="#060f16" />
      <ellipse cx="121" cy="82" rx="5.5" ry="6" fill="#060f16" />
      <circle cx="83" cy="79" r="1.8" fill="#ffffff" />
      <circle cx="123" cy="79" r="1.8" fill="#ffffff" />

      <path d="M100 92l15 11-15 11-15-11 15-11Z" fill="#3ed598" />
      <path d="M100 103v11" stroke="#060f16" strokeWidth="1.6" opacity="0.35" />

      <path d="M58 120c28 14 56 14 84 0v16c-28 14-56 14-84 0v-16Z" fill="url(#mascot-scarf)" />
      <path d="M134 132l18 32-13 6-12-32 7-6Z" fill="#2f8bf0" />
      <path d="M134 140l16 26-10 4-8-28 2-2Z" fill="#3ed598" opacity="0.5" />
    </svg>
  )
}

/**
 * Uses the official mascot art from /public when it is there.
 * Falls back to the placeholder drawing only until that file exists.
 */
function Mascot({ className }: MascotProps) {
  const [index, setIndex] = useState(0)

  if (index >= sources.length) {
    return <PenguinSvg className={className} />
  }

  return (
    <img
      src={sources[index]}
      alt="IT Meet penguin mascot"
      className={`object-contain ${className ?? ''}`}
      onError={() => setIndex((value) => value + 1)}
    />
  )
}

export default Mascot
