import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { setSmoothScrollPaused } from '../lib/smooth-scroll'

type StorySlide = {
  /** Optional photo. Drop real photos in `public/legacy/` and set e.g. `/legacy/2025-1.jpg`. */
  src?: string
  title: string
  caption: string
}

type Edition = {
  year: string
  accent: string
  slides: StorySlide[]
}

const YEARS = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016']
const ACCENTS = [
  '#24e077',
  '#45d0a0',
  '#38bdf8',
  '#8b5cf6',
  '#f472b6',
  '#f59e0b',
  '#22d3ee',
  '#a3e635',
  '#fb7185',
  '#60a5fa',
]

/** One story highlight per past edition. Replace titles/captions or add `src` photos as needed. */
const editions: Edition[] = YEARS.map((year, i) => ({
  year,
  accent: ACCENTS[i % ACCENTS.length],
  slides: [
    {
      title: 'Doors open',
      caption: `IT Meet ${year} welcomed students, schools and colleges from across Nepal.`,
    },
    {
      title: 'On stage',
      caption: 'Talks, demos and the ideas that lit up the hall.',
    },
    {
      title: 'The finish',
      caption: 'Prizes, applause and one last group photo.',
    },
  ],
}))

type FlatSlide = { ed: Edition; edIndex: number; local: number; slide: StorySlide }

const flat: FlatSlide[] = []
editions.forEach((ed, edIndex) => {
  ed.slides.forEach((slide, local) => flat.push({ ed, edIndex, local, slide }))
})

const startOfEdition = (edIndex: number) => flat.findIndex((f) => f.edIndex === edIndex)
const STORY_MS = 5000

/**
 * Instagram-style story highlights for every past IT Meet edition.
 * Clicking a ring opens a full-screen story carousel over the page. The
 * slides run across all editions, so the carousel keeps going into the next
 * year when one edition finishes.
 */
export default function LegacyStories() {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const [slide, setSlide] = useState(0)
  const [origin, setOrigin] = useState('50% 50%')
  const closeTimer = useRef<number | null>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const current = flat[slide]

  const next = useCallback(() => setSlide((s) => (s + 1) % flat.length), [])
  const prev = useCallback(() => setSlide((s) => (s - 1 + flat.length) % flat.length), [])

  const openAt = (edIndex: number, e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ox = ((rect.left + rect.width / 2) / window.innerWidth) * 100
    const oy = ((rect.top + rect.height / 2) / window.innerHeight) * 100
    setOrigin(`${ox.toFixed(1)}% ${oy.toFixed(1)}%`)
    returnFocus.current = e.currentTarget
    setSlide(startOfEdition(edIndex))
    setClosing(false)
    setOpen(true)
  }

  const close = useCallback(() => {
    if (closing) return
    setClosing(true)
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => {
      setOpen(false)
      setClosing(false)
      returnFocus.current?.focus()
    }, 230)
  }, [closing])

  // Lock page scroll while the story is open.
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    setSmoothScrollPaused(true)
    return () => {
      document.documentElement.style.overflow = prevOverflow
      setSmoothScrollPaused(false)
    }
  }, [open])

  // Auto-advance each slide; restarts whenever the slide changes.
  useEffect(() => {
    if (!open || closing) return
    const t = window.setTimeout(next, STORY_MS)
    return () => window.clearTimeout(t)
  }, [open, closing, slide, next])

  // Focus the close button on open and clear timers on unmount.
  useEffect(() => {
    if (open) closeBtnRef.current?.focus()
  }, [open])

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    },
    [],
  )

  // Keyboard: Esc closes, arrows move between slides.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        next()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close, next, prev])

  return (
    <>
      <div className="site-stories" role="list" aria-label="Stories from past editions">
        {editions.map((ed, i) => (
          <button
            key={ed.year}
            type="button"
            role="listitem"
            className="story-ring-btn"
            aria-label={`Open IT Meet ${ed.year} stories`}
            onClick={(e) => openAt(i, e)}
          >
            <span className="story-ring">
              <span className="story-ring-gap">
                <span
                  className="story-ring-face"
                  style={{
                    background: `radial-gradient(120% 120% at 25% 0%, ${ed.accent}66 0%, transparent 58%), linear-gradient(160deg, #0f3554 0%, #0a2540 55%, #061a2e 100%)`,
                  }}
                >
                  <span className="story-ring-year">{ed.year}</span>
                </span>
              </span>
            </span>
            <span className="story-ring-label">IT Meet {ed.year}</span>
          </button>
        ))}
      </div>

      {open &&
        createPortal(
          <div
            className={`story-overlay${closing ? ' is-closing' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={`IT Meet ${current.ed.year} story`}
          >
            <button
              type="button"
              className="story-scrim"
              aria-label="Close stories"
              tabIndex={-1}
              onClick={close}
            />
            <div className="story-card" style={{ transformOrigin: origin }} onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              if (e.clientX < rect.left + rect.width / 2) prev()
              else next()
            }}>
              <div className="story-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                {flat.map(({ ed, slide: s, local }, idx) => (
                  <div className="story-slide" key={`${ed.year}-${local}`} aria-hidden={idx !== slide}>
                    {s.src ? (
                      <img className="story-img" src={s.src} alt="" draggable={false} loading="lazy" />
                    ) : (
                      <div
                        className="story-poster"
                        style={{
                          background: `radial-gradient(120% 85% at 82% 0%, ${ed.accent}80 0%, ${ed.accent}1f 38%, transparent 68%), linear-gradient(160deg, #0d3556 0%, #0a2540 52%, #04101d 100%)`,
                        }}
                      >
                        <span className="story-poster-word">IT MEET</span>
                        <span className="story-poster-year" style={{ color: ed.accent }}>
                          {ed.year}
                        </span>
                      </div>
                    )}
                    <div className="story-shade" aria-hidden="true" />
                    <div className="story-copy">
                      <p className="story-kicker" style={{ color: ed.accent }}>
                        IT Meet {ed.year}
                      </p>
                      <h3 className="story-title">{s.title}</h3>
                      <p className="story-caption">{s.caption}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress bars for the current edition */}
              <div className="story-bars" key={`${current.ed.year}-${slide}`}>
                {current.ed.slides.map((_, i) => (
                  <span className="story-bar" key={i}>
                    <span
                      className={`story-bar-fill${i === current.local ? ' is-active' : ''}`}
                      style={
                        i === current.local
                          ? { animationDuration: `${STORY_MS}ms` }
                          : { transform: i < current.local ? 'scaleX(1)' : 'scaleX(0)' }
                      }
                    />
                  </span>
                ))}
              </div>

              <div className="story-head">
                <span className="story-head-avatar" style={{ borderColor: current.ed.accent }}>
                  {current.ed.year.slice(2)}
                </span>
                <span className="story-head-name">IT Meet {current.ed.year}</span>
                <span className="story-head-count">
                  {current.local + 1}/{current.ed.slides.length}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="story-close"
                  aria-label="Close stories"
                  onClick={(e) => {
                    e.stopPropagation()
                    close()
                  }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <button
                type="button"
                className="story-arrow story-arrow-prev"
                aria-label="Previous story"
                onClick={(e) => {
                  e.stopPropagation()
                  prev()
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14.5 5.5 8 12l6.5 6.5" />
                </svg>
              </button>
              <button
                type="button"
                className="story-arrow story-arrow-next"
                aria-label="Next story"
                onClick={(e) => {
                  e.stopPropagation()
                  next()
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9.5 5.5 16 12l-6.5 6.5" />
                </svg>
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
