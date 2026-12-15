import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { SPRINT_QUESTIONS, type SprintQuestion } from '../data/sprintQuestions'
import { copyToClipboard } from '../lib/clipboard'

const ROUNDS_PER_RUN = 5
const MIN_DISTANCE = 25
const MAX_DISTANCE = 1000
const SONIC_BONUS = 250
const MAX_RUN_DISTANCE = MAX_DISTANCE + SONIC_BONUS
const SPRINT_DURATION_BASE_MS = 850
const SPRINT_DURATION_SPAN_MS = 950

/** World-layout constants for the horizontal snow shelf (in CSS px). */
const START_X = 64
const PENGUIN_PAD = 44
const TRACK_PX = 1180
const PX_PER_M = TRACK_PX / MAX_DISTANCE
const TRACK_H = 124
const WORLD_W = START_X + PENGUIN_PAD + MAX_RUN_DISTANCE * PX_PER_M + 360

/** Running sprite strip: 4969x524 units with the penguin body at x=24..355. */
const RUN_STRIP_W = 4969
const RUN_STRIP_H = 524
const RUN_BODY_X = 24
const RUN_BODY_W = 331
const RUN_FEET_GAP = 45

const DISTANCE_FLAGS = [0, 250, 500, 750, 1000] as const

const STARS = Array.from({ length: 30 }, (_, i) => ({
  left: (i * 53 + 11) % 100,
  top: (i * 29 + 7) % 52,
  size: i % 5 === 0 ? 3 : 2,
  delay: ((i * 7) % 12) * 0.35,
}))

const FLAKES = [
  { left: 6, top: 14, size: 18, opacity: 0.85 },
  { left: 17, top: 34, size: 11, opacity: 0.6 },
  { left: 31, top: 8, size: 22, opacity: 0.9 },
  { left: 46, top: 28, size: 12, opacity: 0.65 },
  { left: 57, top: 10, size: 15, opacity: 0.75 },
  { left: 69, top: 36, size: 10, opacity: 0.55 },
  { left: 79, top: 16, size: 20, opacity: 0.85 },
  { left: 93, top: 30, size: 12, opacity: 0.65 },
] as const

const SPEED_LINES = [
  { y: 34, w: 46, delay: 0, duration: 0.5 },
  { y: 66, w: 64, delay: 0.12, duration: 0.55 },
  { y: 98, w: 52, delay: 0.24, duration: 0.48 },
  { y: 128, w: 74, delay: 0.06, duration: 0.6 },
  { y: 156, w: 40, delay: 0.3, duration: 0.5 },
] as const

const FROST = Array.from({ length: 12 }, (_, i) => ({
  y: 6 + ((i * 23) % 150),
  size: 3 + ((i * 5) % 4),
  delay: ((i * 7) % 10) * 0.07,
  duration: 0.55 + ((i * 3) % 5) * 0.1,
}))

type RarityId = 'common' | 'rare' | 'super' | 'epic' | 'legendary' | 'mythic'

type RarityTier = {
  id: RarityId
  label: string
  rank: number
  particleColor: string
}

const RARITY_TIERS = {
  common: { id: 'common', label: 'COMMON', rank: 0, particleColor: '#94a3b8' },
  rare: { id: 'rare', label: 'RARE', rank: 1, particleColor: '#34d399' },
  super: { id: 'super', label: 'SUPER RARE', rank: 2, particleColor: '#38bdf8' },
  epic: { id: 'epic', label: 'EPIC', rank: 3, particleColor: '#a855f7' },
  legendary: { id: 'legendary', label: 'LEGENDARY', rank: 4, particleColor: '#fbbf24' },
  mythic: { id: 'mythic', label: 'MYTHIC BULLSEYE', rank: 5, particleColor: '#fde68a' },
} as const satisfies Record<RarityId, RarityTier>

const RARITY_PARTICLES = Array.from({ length: 12 }, (_, i) => ({
  angle: (i * 360) / 12 + (i % 2 === 0 ? 6 : -8),
  dist: 38 + (i % 3) * 12,
  size: i % 2 === 0 ? 5 : 4,
  delay: (i % 4) * 35,
}))

function rarityFor(accuracy: number, exact: boolean): RarityTier {
  if (exact) return RARITY_TIERS.mythic
  if (accuracy >= 92) return RARITY_TIERS.legendary
  if (accuracy >= 80) return RARITY_TIERS.epic
  if (accuracy >= 65) return RARITY_TIERS.super
  if (accuracy >= 45) return RARITY_TIERS.rare
  return RARITY_TIERS.common
}

type SprintResult = {
  question: SprintQuestion
  guess: number
  accuracy: number
  distance: number
  sonic: boolean
  rarity: RarityTier
}

type SprintRank = {
  title: 'Snow Stumbler' | 'Glacier Jogger' | 'Blizzard Sprinter' | 'Arctic Speedster'
  blurb: string
}

function scoreSprint(question: SprintQuestion, rawGuess: number): SprintResult {
  const guess = Math.min(question.max, Math.max(question.min, Math.round(rawGuess)))
  const span = question.max - question.min
  const error = Math.abs(guess - question.answer) / Math.max(span * 0.5, 1)
  const accuracy = Math.min(100, Math.max(0, Math.round((1 - error) * 100)))
  const sonic = guess === question.answer
  const baseDistance = Math.max(MIN_DISTANCE, Math.round((accuracy / 100) * MAX_DISTANCE))
  return {
    question,
    guess,
    accuracy,
    distance: baseDistance + (sonic ? SONIC_BONUS : 0),
    sonic,
    rarity: rarityFor(accuracy, sonic),
  }
}

function rankForDistance(total: number): SprintRank {
  if (total >= 4000) {
    return {
      title: 'Arctic Speedster',
      blurb: 'You crossed the whole tundra at top speed. A true Arctic Speedster.',
    }
  }
  if (total >= 2200) {
    return {
      title: 'Blizzard Sprinter',
      blurb: 'You flew past the frozen ridges. Strong running.',
    }
  }
  if (total >= 900) {
    return {
      title: 'Glacier Jogger',
      blurb: 'You found a steady pace across the ice. Keep pushing.',
    }
  }
  return {
    title: 'Snow Stumbler',
    blurb: 'You found your feet in the snow. One more run will go farther.',
  }
}

function pickQuestions(
  count: number = ROUNDS_PER_RUN,
  pool: SprintQuestion[] = SPRINT_QUESTIONS,
): SprintQuestion[] {
  const copy = [...pool]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = copy[i]
    copy[i] = copy[j]
    copy[j] = swap
  }
  return copy.slice(0, Math.min(count, copy.length))
}

const worldXFor = (distance: number) => START_X + PENGUIN_PAD + distance * PX_PER_M

function cameraFor(penguinWorldX: number, stageWidth: number): number {
  if (stageWidth <= 0) return 0
  const maxCamera = Math.max(0, WORLD_W - stageWidth)
  const target = penguinWorldX - stageWidth * 0.38
  return Math.max(0, Math.min(maxCamera, target))
}

const formatNumber = (value: number) => value.toLocaleString('en-US')

const shareTextFor = (totalDistance: number, rarityLabel: string) =>
  `🐧 I sprinted ${formatNumber(totalDistance)}m and hit a ${rarityLabel} guess in IT MEET '26 Penguin Sprint!`

const PRIMARY_BTN =
  'inline-flex w-full items-center justify-center rounded-2xl border-[3px] border-white/90 bg-gradient-to-b from-[#bdf2cc] via-[#8fdfab] to-[#63c98a] px-5 py-3.5 text-[14px] font-black tracking-[0.06em] text-[#17472f] uppercase shadow-[0_4px_0_#3f9a67,0_9px_16px_rgba(23,58,85,0.22)] transition hover:brightness-[1.04] active:translate-y-[3px] active:shadow-[0_1px_0_#3f9a67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7bb0] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:translate-y-0'
const SECONDARY_BTN =
  'inline-flex w-full items-center justify-center rounded-2xl border-[3px] border-white/90 bg-gradient-to-b from-[#4f97cc] via-[#2f74aa] to-[#1f5b8c] px-5 py-3.5 text-[14px] font-black tracking-[0.06em] text-white uppercase shadow-[0_4px_0_#153f63,0_9px_16px_rgba(23,58,85,0.25)] transition hover:brightness-[1.06] active:translate-y-[3px] active:shadow-[0_1px_0_#153f63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b7bb0]'

/** Official running mascot: shows only the penguin body of the wide strip. */
function RunningPenguin({ width }: { width: number }) {
  const scale = width / RUN_BODY_W
  return (
    <div
      className="relative select-none"
      style={{ width, height: RUN_STRIP_H * scale }}
      aria-hidden="true"
    >
      <img
        src="/mascot-fastest-run.svg"
        alt=""
        draggable={false}
        className="absolute top-0 max-w-none"
        style={{
          width: RUN_STRIP_W * scale,
          height: RUN_STRIP_H * scale,
          left: -RUN_BODY_X * scale,
        }}
      />
    </div>
  )
}

function StarIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-.9z"
        fill="#f7c948"
        stroke="#b9862a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type RarityVariant = 'float' | 'card' | 'summary'

const RARITY_PILL_SIZE: Record<RarityVariant, string> = {
  float: 'gap-1.5 px-3.5 py-1.5 text-[12px] tracking-[0.08em]',
  card: 'gap-2 px-4 py-2 text-[13px] tracking-[0.08em]',
  summary: 'gap-1.5 px-3 py-1.5 text-[11px] tracking-[0.06em]',
}

function RarityBadge({
  rarity,
  variant = 'card',
}: {
  rarity: RarityTier
  variant?: RarityVariant
}) {
  const burst = rarity.rank >= 2
  return (
    <span className="ps-rarity-wrap" data-rarity={rarity.id}>
      {burst && <span className="ps-rarity-aura" aria-hidden="true" />}
      <span
        className={`ps-rarity relative z-10 overflow-hidden ${RARITY_PILL_SIZE[variant]}`}
        data-rarity={rarity.id}
      >
        <span className="ps-rarity-sheen" aria-hidden="true" />
        {burst && (
          <span className="ps-rarity-label relative z-10 text-[9px] leading-none" aria-hidden="true">
            ✦
          </span>
        )}
        <span className="ps-rarity-label relative z-10 whitespace-nowrap uppercase">
          {rarity.label}
        </span>
      </span>
      {burst && (
        <span className="ps-rarity-burst" aria-hidden="true">
          {RARITY_PARTICLES.map((particle, index) => (
            <span
              key={index}
              className="ps-rarity-particle"
              style={
                {
                  '--ps-angle': `${particle.angle}deg`,
                  '--ps-dist': `${particle.dist + (rarity.id === 'mythic' ? 14 : 0)}px`,
                  '--ps-delay': `${particle.delay}ms`,
                  '--ps-pc': rarity.particleColor,
                  width: particle.size,
                  height: particle.size,
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}
    </span>
  )
}

function SneakerIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
      <path
        d="M4 21c3-1 5-1 8-4l3-5 4 3c2 2 5 2 8 4l1 3H4z"
        fill="#f2fbff"
        stroke="#1c4f78"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M4 22h21" stroke="#1c4f78" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M11 18l3 2M14 15l3 2" stroke="#5aa7d6" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 64" className={className} aria-hidden="true">
      <g fill="#ffffff" fillOpacity="0.82">
        <ellipse cx="50" cy="42" rx="44" ry="20" />
        <ellipse cx="84" cy="30" rx="30" ry="22" />
        <ellipse cx="116" cy="42" rx="36" ry="17" />
      </g>
      <ellipse cx="82" cy="54" rx="62" ry="8" fill="#bfe4f6" fillOpacity="0.55" />
    </svg>
  )
}

function Snowflake({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10" />
      <path d="M9.6 4.4L12 6.4l2.4-2M9.6 19.6L12 17.6l2.4 2M4.7 10.2l2.9.6-.8-2.9M19.3 13.8l-2.9-.6.8 2.9M4.7 13.8l2.9-.6-.8 2.9M19.3 10.2l-2.9.6.8-2.9" />
    </svg>
  )
}

type Phase = 'idle' | 'running' | 'result' | 'summary'

function PenguinSprintGame() {
  const [questions, setQuestions] = useState<SprintQuestion[]>(() => pickQuestions())
  const [round, setRound] = useState(0)
  const [results, setResults] = useState<SprintResult[]>([])
  const [phase, setPhase] = useState<Phase>('idle')
  const [guessText, setGuessText] = useState('')
  const [hasGuess, setHasGuess] = useState(false)
  const [penguinDistance, setPenguinDistance] = useState(0)
  const [copied, setCopied] = useState(false)
  const [stageWidth, setStageWidth] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const rafRef = useRef(0)

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  useEffect(() => {
    if (phase === 'idle') inputRef.current?.focus({ preventScroll: true })
  }, [phase, round, questions])

  useEffect(() => {
    const node = stageRef.current
    if (!node) return
    const measure = () => setStageWidth(node.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const question = questions[round]
  const totalDistance = results.reduce((sum, r) => sum + r.distance, 0)
  const lastResult = results.length > 0 ? results[results.length - 1] : null
  const rank = rankForDistance(totalDistance)
  const bestRarity = results.reduce<RarityTier>(
    (best, result) => (result.rarity.rank > best.rank ? result.rarity : best),
    RARITY_TIERS.common,
  )
  const shareText = shareTextFor(totalDistance, bestRarity.label)
  const penguinWorldX = worldXFor(penguinDistance)
  const cameraX = cameraFor(penguinWorldX, stageWidth)
  const runWidth = stageWidth > 0 && stageWidth < 420 ? 116 : 150

  const clampGuess = (value: number, q: SprintQuestion) =>
    Math.min(q.max, Math.max(q.min, Math.round(value)))

  const onNumberChange = (raw: string) => {
    setGuessText(raw)
    if (raw.trim() === '') {
      setHasGuess(false)
      return
    }
    if (!question) return
    const parsed = Number(raw)
    if (Number.isFinite(parsed)) {
      setHasGuess(true)
    }
  }

  const onNumberBlur = () => {
    if (!question) return
    if (guessText.trim() === '') {
      setGuessText('')
      setHasGuess(false)
      return
    }
    const parsed = Number(guessText)
    if (!Number.isFinite(parsed)) {
      setGuessText('')
      setHasGuess(false)
      return
    }
    const final = clampGuess(parsed, question)
    setGuessText(String(final))
    setHasGuess(true)
  }

  const handleSprint = () => {
    if (phase !== 'idle' || !question || !hasGuess) return
    const parsed = Number(guessText)
    const safeGuess = Number.isFinite(parsed)
      ? clampGuess(parsed, question)
      : question.min
    setGuessText(String(safeGuess))

    const result = scoreSprint(question, safeGuess)
    setPhase('running')
    setPenguinDistance(0)

    const finish = () => {
      setPenguinDistance(result.distance)
      setResults((prev) => [...prev, result])
      setPhase('result')
    }

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      finish()
      return
    }

    const duration =
      SPRINT_DURATION_BASE_MS + (result.distance / MAX_RUN_DISTANCE) * SPRINT_DURATION_SPAN_MS
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setPenguinDistance(result.distance * eased)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        finish()
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }

  const nextRound = () => {
    const next = round + 1
    if (next >= questions.length) {
      setPhase('summary')
      return
    }
    setRound(next)
    setGuessText('')
    setHasGuess(false)
    setPenguinDistance(0)
    setPhase('idle')
  }

  const playAgain = () => {
    const nextQuestions = pickQuestions()
    setQuestions(nextQuestions)
    setResults([])
    setRound(0)
    setGuessText('')
    setHasGuess(false)
    setPenguinDistance(0)
    setPhase('idle')
    setCopied(false)
  }

  const copyScore = async () => {
    const ok = await copyToClipboard(shareText)
    setCopied(ok)
    if (ok) window.setTimeout(() => setCopied(false), 2200)
  }

  const liveMessage =
    phase === 'result' && lastResult
      ? `Rarity ${lastResult.rarity.label}. Actual answer ${lastResult.question.answer} ${lastResult.question.unit}. Your guess ${lastResult.guess}. Accuracy ${lastResult.accuracy} percent. Distance sprinted ${lastResult.distance} metres.`
      : phase === 'summary'
        ? `Run complete. Total distance ${totalDistance} metres. Highest rarity ${bestRarity.label}. Rank ${rank.title}.`
        : ''

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#2f76a8] to-[#1d5280] p-[6px] shadow-[0_22px_50px_rgba(4,30,52,0.45)] sm:rounded-[34px] sm:p-2">
      <div className="overflow-hidden rounded-[20px] border-[3px] border-white/85 sm:rounded-[26px]">
        <div className="grid lg:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)]">
          {/* ── Icy tundra stage ─────────────────────────────────────── */}
          <div
            ref={stageRef}
            className="relative h-[380px] overflow-hidden bg-[#8fd0ef] sm:h-[440px] lg:h-auto lg:min-h-[540px]"
          >
            {/* Sky */}
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'linear-gradient(180deg, #5aa8d8 0%, #86c9ec 32%, #c3e8f8 56%, #e9f8ff 70%)',
              }}
            />
            {/* Aurora glow */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
              aria-hidden="true"
              style={{
                background: [
                  'radial-gradient(38% 62% at 42% 24%, rgba(120,240,190,0.5), transparent 70%)',
                  'radial-gradient(26% 50% at 56% 16%, rgba(80,215,190,0.42), transparent 72%)',
                  'radial-gradient(30% 48% at 70% 28%, rgba(120,200,255,0.35), transparent 72%)',
                ].join(', '),
              }}
            />

            {/* Twinkling dots */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[52%]" aria-hidden="true">
              {STARS.map((star, index) => (
                <span
                  key={index}
                  className="ps-star absolute rounded-full bg-white"
                  style={{
                    left: `${star.left}%`,
                    top: `${star.top}%`,
                    width: star.size,
                    height: star.size,
                    animationDelay: `${star.delay}s`,
                  }}
                />
              ))}
            </div>

            {/* Snowflakes */}
            {FLAKES.map((flake, index) => (
              <Snowflake
                key={index}
                className="ps-star pointer-events-none absolute"
                style={{
                  left: `${flake.left}%`,
                  top: `${flake.top}%`,
                  width: flake.size,
                  height: flake.size,
                  opacity: flake.opacity,
                  animationDelay: `${(index % 5) * 0.6}s`,
                }}
              />
            ))}

            {/* Clouds */}
            <Cloud className="pointer-events-none absolute top-[8%] left-[-5%] w-40 opacity-90 sm:w-52" />
            <Cloud className="pointer-events-none absolute top-[16%] right-[2%] w-36 opacity-85 sm:w-44" />
            <Cloud className="pointer-events-none absolute top-[34%] left-[34%] w-28 opacity-70 sm:w-36" />

            {/* Snowy mountains and icebergs */}
            <svg
              viewBox="0 0 900 260"
              preserveAspectRatio="xMidYMax slice"
              className="pointer-events-none absolute inset-x-0 w-full"
              style={{ bottom: TRACK_H + 34, height: '46%' }}
              aria-hidden="true"
            >
              {/* far ridge */}
              <path
                d="M0 260V172l64-50 44 34 62-72 58 62 54-84 72 92 62-58 58 74 64-96 70 84 58-48 66 66 72-58 56 52 36-22v140Z"
                fill="#bfe2f5"
              />
              <path d="M170 84l30 34-18 8-14-14-14 12-16-10Z" fill="#eef9ff" />
              <path d="M354 60l40 52-22 10-16-16-16 14-20-12Z" fill="#eef9ff" />
              <path d="M578 122l34 38-20 8-14-12-14 12-18-12Z" fill="#eaf7ff" />
              <path d="M704 62l38 46-20 10-16-14-16 12-20-12Z" fill="#eef9ff" />
              {/* mid ridge */}
              <path
                d="M0 260V214l92-56 74 46 84-70 92 74 86-48 88 56 82-64 96 70 74-46 88 58 44-24v110Z"
                fill="#9fd3ee"
              />
              {/* left iceberg */}
              <path d="M28 260V150c0-18 14-30 34-30h44c22 0 38 12 40 34l10 106Z" fill="#d9f0fb" />
              <path
                d="M34 152c2-18 16-30 36-30h34c18 0 30 9 34 24-18-8-40-8-60-4-16 3-32 6-44 10Z"
                fill="#ffffff"
              />
              <path
                d="M84 178l8 70M62 190l4 54"
                stroke="#9fd0e9"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
              {/* right iceberg */}
              <path d="M640 260V148c0-20 16-34 40-34h68c26 0 44 14 48 40l12 106Z" fill="#cfeaf8" />
              <path
                d="M646 150c2-20 18-34 42-34h52c22 0 38 12 44 30-22-10-48-10-74-6-24 4-46 6-64 10Z"
                fill="#ffffff"
              />
              <path
                d="M702 170l6 78M738 178l-2 68"
                stroke="#9fd0e9"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            </svg>

            {/* Icy water band */}
            <div
              className="pointer-events-none absolute inset-x-0"
              style={{
                bottom: TRACK_H - 2,
                height: 96,
                background:
                  'linear-gradient(180deg, #e3f6fd 0%, #9ed8f2 26%, #5fb0dc 62%, #3f8fc4 100%)',
              }}
              aria-hidden="true"
            >
              <span className="absolute top-[22%] left-[8%] h-2.5 w-24 rounded-full bg-white/75" />
              <span className="absolute top-[40%] left-[38%] h-2 w-16 rounded-full bg-white/60" />
              <span className="absolute top-[30%] right-[12%] h-2.5 w-20 rounded-full bg-white/70" />
              <span className="absolute top-[62%] left-[20%] h-1.5 w-28 rounded-full bg-white/35" />
              <span className="absolute top-[56%] right-[24%] h-1.5 w-24 rounded-full bg-white/35" />
            </div>

            {/* Scrolling snow shelf and runners */}
            <div
              className="absolute inset-y-0 left-0 z-10"
              style={{
                width: WORLD_W,
                transform: `translateX(${-cameraX}px)`,
                transition:
                  phase === 'running' ? 'none' : 'transform 480ms cubic-bezier(0.22,0.7,0.2,1)',
              }}
            >
              {/* Snow shelf with icy cliff face */}
              <div
                className="absolute inset-x-0 bottom-0"
                style={{ height: TRACK_H }}
                aria-hidden="true"
              >
                <div
                  className="absolute inset-x-0 top-[20px] bottom-0"
                  style={{
                    background: [
                      'repeating-linear-gradient(90deg, rgba(255,255,255,0.4) 0 2px, transparent 2px 92px)',
                      'repeating-linear-gradient(90deg, rgba(43,128,178,0.16) 0 2px, transparent 2px 46px)',
                      'linear-gradient(180deg, #eaf7fd 0%, #c2e6f7 24%, #93cdea 52%, #6ab4dd 78%, #4e97c6 100%)',
                    ].join(', '),
                  }}
                />
                <div className="ps-snow-lip absolute inset-x-0 top-0 h-[36px]" />
              </div>

              {/* Distance flags at 0m, 250m, 500m, 750m, 1000m */}
              {DISTANCE_FLAGS.map((meters) => (
                <div
                  key={meters}
                  className="pointer-events-none absolute z-10"
                  style={{ left: worldXFor(meters), bottom: TRACK_H - 2 }}
                  aria-hidden="true"
                >
                  <div className="absolute bottom-0 -left-16 flex -translate-x-1/2 flex-col items-center">
                    <span className="mb-1 rounded-lg border-2 border-[#4f96c4] bg-white px-2 py-0.5 text-[10px] font-black tracking-[0.06em] text-[#173a55] whitespace-nowrap shadow-[0_2px_0_rgba(79,150,196,0.5)]">
                      {meters}m
                    </span>
                    <span className="block h-10 w-1 rounded-full bg-gradient-to-b from-[#2b7bb0] to-[#8fc9e9]" />
                  </div>
                </div>
              ))}

              {/* Result marker and flag at the earned distance */}
              {phase === 'result' && lastResult && (
                <div
                  className="pointer-events-none absolute z-10 flex -translate-x-1/2 flex-col items-center"
                  style={{ left: penguinWorldX + 62, bottom: TRACK_H - 2 }}
                  aria-hidden="true"
                >
                  <span className="mb-1.5 rounded-full border-2 border-[#2b7bb0] bg-white px-2.5 py-0.5 text-[11px] font-black tracking-[0.04em] text-[#173a55] whitespace-nowrap shadow-[0_2px_0_rgba(43,123,176,0.45)]">
                    {formatNumber(lastResult.distance)}m
                  </span>
                  <div className="relative h-16 w-1 rounded-full bg-white shadow-[0_0_0_1px_#2b7bb0]">
                    <span
                      className="absolute top-1 left-1 h-4 w-7 bg-[#3f93c8]"
                      style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
                    />
                  </div>
                </div>
              )}

              {/* Floating rarity banner above the penguin when it lands */}
              {phase === 'result' && lastResult && (
                <div
                  key={`float-rarity-${round}`}
                  className="pointer-events-none absolute z-30 bottom-[278px] flex -translate-x-1/2 items-end justify-center sm:bottom-[320px] lg:bottom-[338px]"
                  style={{ left: penguinWorldX }}
                  aria-hidden="true"
                >
                  <RarityBadge rarity={lastResult.rarity} variant="float" />
                </div>
              )}

              {/* Speed lines and snow spray while sprinting */}
              {phase === 'running' && (
                <div
                  className="pointer-events-none absolute z-10"
                  style={{ left: penguinWorldX, bottom: TRACK_H - 6 }}
                  aria-hidden="true"
                >
                  {SPEED_LINES.map((line, index) => (
                    <span
                      key={`line-${index}`}
                      className="ps-speed"
                      style={{
                        bottom: line.y,
                        width: line.w,
                        animationDelay: `${line.delay}s`,
                        animationDuration: `${line.duration}s`,
                      }}
                    />
                  ))}
                  {FROST.map((particle, index) => (
                    <span
                      key={`frost-${index}`}
                      className="ps-frost"
                      style={{
                        bottom: particle.y,
                        width: particle.size,
                        height: particle.size,
                        animationDelay: `${particle.delay}s`,
                        animationDuration: `${particle.duration}s`,
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Official mascot: standing ready, running, then standing at the flag */}
              {phase === 'running' ? (
                <div
                  className="pointer-events-none absolute z-20 -translate-x-1/2"
                  style={{
                    left: penguinWorldX,
                    bottom: TRACK_H - RUN_FEET_GAP * (runWidth / RUN_BODY_W),
                  }}
                >
                  <RunningPenguin width={runWidth} />
                </div>
              ) : (
                <img
                  src="/animation-mascot.svg"
                  alt={
                    phase === 'result' && lastResult
                      ? `Penguin mascot at the ${formatNumber(lastResult.distance)} metre finish flag`
                      : 'Penguin mascot at the starting line'
                  }
                  draggable={false}
                  className="pointer-events-none absolute z-20 h-[150px] w-auto max-w-none -translate-x-1/2 select-none sm:h-[190px] lg:h-[208px]"
                  style={{ left: penguinWorldX, bottom: TRACK_H - 2 }}
                />
              )}
            </div>

            {/* Live distance HUD */}
            <div className="pointer-events-none absolute top-3 left-3 z-30 flex items-center gap-2.5 rounded-2xl border-2 border-[#1c4f78] bg-gradient-to-b from-[#f6fcff] via-[#d3ebf8] to-[#9fd4ef] px-3.5 py-2 shadow-[0_4px_0_#1c4f78,0_9px_16px_rgba(10,50,80,0.25)] sm:top-4 sm:left-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-white/90 bg-gradient-to-b from-[#6ab5de] to-[#2b7bb0] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                <SneakerIcon />
              </span>
              <div className="leading-tight">
                <p className="text-[10px] font-black tracking-[0.1em] text-[#173a55] uppercase">
                  Distance
                </p>
                <p className="text-[20px] font-black tracking-tight text-[#123a5c]">
                  {formatNumber(Math.round(penguinDistance))}m
                </p>
              </div>
            </div>
          </div>

          {/* ── Frosted control panel ─────────────────────────────────── */}
          <div className="flex flex-col border-t-[4px] border-white/85 bg-gradient-to-b from-[#f4fbff] via-[#e0f3fd] to-[#c8e9f9] p-5 shadow-[inset_0_0_0_1px_rgba(140,198,230,0.5)] sm:p-7 lg:border-t-0 lg:border-l-[4px] lg:p-6 xl:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[12px] font-black tracking-[0.08em] text-[#173a55] uppercase sm:text-[13px]">
                {phase === 'summary'
                  ? 'Run complete'
                  : `Round ${Math.min(round + 1, questions.length)} / ${questions.length}`}
              </span>
              <span className="text-[12px] font-black tracking-[0.06em] text-[#173a55] uppercase sm:text-[13px]">
                Total {formatNumber(totalDistance)}m
              </span>
            </div>
            <div className="mt-3 flex gap-1.5">
              {questions.map((_, index) => {
                const done = index < results.length || phase === 'summary'
                const active = index === round && phase !== 'summary' && !done
                return (
                  <span key={index} className="relative h-2.5 flex-1">
                    <span
                      className={`block h-full w-full rounded-full border-2 transition-colors ${
                        done
                          ? 'border-[#3f9a67] bg-gradient-to-b from-[#c4f4d0] to-[#79d79d] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'
                          : active
                            ? 'border-[#4f96c4] bg-white'
                            : 'border-[#8cc6e6] bg-[#b3dbf0]'
                      }`}
                    />
                    {phase === 'summary' && index === questions.length - 1 && (
                      <StarIcon className="absolute -top-2.5 -right-2 h-4 w-4" />
                    )}
                  </span>
                )
              })}
            </div>

            {/* Guess controls */}
            {question && (phase === 'idle' || phase === 'running') && (
              <div className="mt-5 flex flex-1 flex-col sm:mt-6">
                <p className="text-[11px] font-black tracking-[0.12em] text-[#3c6d8f] uppercase">
                  Guess the number
                </p>
                <h3 className="mt-1.5 text-[19px] leading-snug font-black text-[#123a5c] sm:text-[21px]">
                  {question.question}
                </h3>
                <p className="mt-1.5 text-[12px] font-bold text-[#3c6d8f]">
                  Pick a number between {question.min} and {question.max}.
                </p>

                <div className="mt-5">
                  <label
                    htmlFor="ps-number"
                    className="text-[11px] font-black tracking-[0.12em] text-[#3c6d8f] uppercase"
                  >
                    Enter your guess
                  </label>
                  <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-[#8cc6e6] bg-white px-4 py-2.5 shadow-[inset_0_2px_4px_rgba(60,130,175,0.15)] transition focus-within:border-[#2b7bb0]">
                    <input
                      ref={inputRef}
                      id="ps-number"
                      type="number"
                      inputMode="numeric"
                      min={question.min}
                      max={question.max}
                      step={1}
                      value={guessText}
                      disabled={phase === 'running'}
                      placeholder="Your answer"
                      onChange={(event) => onNumberChange(event.target.value)}
                      onBlur={onNumberBlur}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') handleSprint()
                      }}
                      className="w-full bg-transparent text-lg font-black text-[#123a5c] outline-none placeholder:font-bold placeholder:tracking-normal placeholder:text-[#9bbfd6] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <span className="shrink-0 text-[11px] font-black tracking-[0.1em] text-[#4f7f9f] uppercase">
                      {question.unit}
                    </span>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={handleSprint}
                    disabled={phase === 'running' || !hasGuess}
                    className={`${PRIMARY_BTN} ${phase === 'running' ? 'cursor-wait' : ''}`}
                  >
                    {phase === 'running' ? 'Sprinting…' : 'SPRINT!'}
                  </button>
                  {phase === 'idle' && (
                    <p className="mt-3 text-center text-[10px] font-black tracking-[0.1em] text-[#5f8ba8] uppercase">
                      Type a number and press Enter to sprint
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Round result */}
            {phase === 'result' && lastResult && (
              <div className="mt-5 flex flex-1 flex-col sm:mt-6">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[20px] font-black text-[#123a5c] sm:text-[22px]">
                    {lastResult.sonic
                      ? 'Sonic Dash!'
                      : lastResult.accuracy >= 80
                        ? 'Blazing sprint!'
                        : lastResult.accuracy >= 45
                          ? 'Strong run!'
                          : 'Snow stumble!'}
                  </h3>
                  {lastResult.sonic && (
                    <span className="rounded-full border-2 border-[#3f9a67] bg-[#c9f4d5] px-2.5 py-0.5 text-[10px] font-black tracking-[0.08em] text-[#1f6b45] uppercase">
                      +250m Sonic bonus
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[12px] font-bold text-[#3c6d8f]">
                  {lastResult.question.question}
                </p>

                <div className="mt-3.5 flex items-center justify-center rounded-2xl border-2 border-[#9ed3ee] bg-white/85 px-3 py-3 shadow-[inset_0_1px_0_#fff]">
                  <RarityBadge key={`card-rarity-${round}`} rarity={lastResult.rarity} variant="card" />
                </div>

                <dl className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl border-2 border-[#9ed3ee] bg-white/85 p-3.5 shadow-[inset_0_1px_0_#fff]">
                    <dt className="text-[10px] font-black tracking-[0.1em] text-[#4f7f9f] uppercase">
                      Actual Answer
                    </dt>
                    <dd className="mt-1 text-[22px] font-black text-[#123a5c]">
                      {lastResult.question.answer}
                      <span className="ml-1.5 text-[10px] font-black tracking-[0.1em] text-[#4f7f9f] uppercase">
                        {lastResult.question.unit}
                      </span>
                    </dd>
                  </div>
                  <div className="rounded-2xl border-2 border-[#9ed3ee] bg-white/85 p-3.5 shadow-[inset_0_1px_0_#fff]">
                    <dt className="text-[10px] font-black tracking-[0.1em] text-[#4f7f9f] uppercase">
                      Your Guess
                    </dt>
                    <dd className="mt-1 text-[22px] font-black text-[#123a5c]">
                      {lastResult.guess}
                      <span className="ml-1.5 text-[10px] font-black tracking-[0.1em] text-[#4f7f9f] uppercase">
                        {lastResult.question.unit}
                      </span>
                    </dd>
                  </div>
                  <div className="rounded-2xl border-2 border-[#9ed3ee] bg-white/85 p-3.5 shadow-[inset_0_1px_0_#fff]">
                    <dt className="text-[10px] font-black tracking-[0.1em] text-[#4f7f9f] uppercase">
                      Accuracy
                    </dt>
                    <dd className="mt-1 text-[22px] font-black text-[#123a5c]">
                      {lastResult.accuracy}%
                    </dd>
                  </div>
                  <div className="rounded-2xl border-2 border-[#3f9a67] bg-gradient-to-b from-[#e3fbeb] to-[#c4f4d0] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                    <dt className="text-[10px] font-black tracking-[0.1em] text-[#1f6b45] uppercase">
                      Distance Earned
                    </dt>
                    <dd className="mt-1 text-[22px] font-black text-[#1f6b45]">
                      +{formatNumber(lastResult.distance)}m
                    </dd>
                  </div>
                </dl>

                <div className="mt-3.5 rounded-2xl border-2 border-[#9ed3ee] bg-white/70 p-3.5">
                  <p className="text-[10px] font-black tracking-[0.1em] text-[#2b7bb0] uppercase">
                    Did You Know?
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed font-bold text-[#28506e]">
                    {lastResult.question.funFact}
                  </p>
                </div>

                <div className="mt-auto pt-6">
                  <button type="button" onClick={nextRound} className={PRIMARY_BTN}>
                    {round === questions.length - 1 ? 'See My Score →' : 'Next Sprint →'}
                  </button>
                </div>
              </div>
            )}

            {/* Run summary */}
            {phase === 'summary' && (
              <div className="mt-5 flex flex-1 flex-col sm:mt-6">
                <p className="text-[12px] font-black tracking-[0.1em] text-[#173a55] uppercase">
                  Final Distance
                </p>
                <p className="ps-big-number mt-1 leading-none whitespace-nowrap">
                  <span className="text-[56px] sm:text-[64px]">
                    {formatNumber(totalDistance)}
                  </span>
                  <span className="ml-1 text-[30px] sm:text-[34px]">m</span>
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-black tracking-[0.1em] text-[#3c6d8f] uppercase">
                    Highest Rarity
                  </span>
                  <RarityBadge key={`best-rarity-${bestRarity.id}`} rarity={bestRarity} variant="summary" />
                </div>
                <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-xl border-2 border-[#7fbde0] bg-gradient-to-b from-white to-[#d3eefb] px-3 py-1.5 text-[12px] font-black tracking-[0.05em] text-[#173a55] uppercase shadow-[inset_0_1px_0_#fff,0_2px_0_rgba(127,189,224,0.5)]">
                  <StarIcon className="h-4 w-4" />
                  {rank.title}
                  <StarIcon className="h-4 w-4" />
                </p>
                <p className="mt-3.5 text-[14px] leading-snug font-bold text-[#173a55] sm:text-[15px]">
                  {rank.blurb}
                </p>

                <div className="mt-4 rounded-2xl border-2 border-[#9ed3ee] bg-white/85 p-3.5 shadow-[inset_0_2px_4px_rgba(60,130,175,0.12)] sm:p-4">
                  <p className="text-[11px] font-black tracking-[0.1em] text-[#3c6d8f] uppercase">
                    Your share text
                  </p>
                  <p className="mt-1.5 text-[13px] leading-snug font-bold text-[#173a55] sm:text-[14px]">
                    {shareText}
                  </p>
                </div>

                <div className="mt-auto grid gap-2.5 pt-5 sm:grid-cols-2">
                  <button type="button" onClick={copyScore} className={PRIMARY_BTN}>
                    {copied ? 'Copied!' : 'Copy Score'}
                  </button>
                  <button type="button" onClick={playAgain} className={SECONDARY_BTN}>
                    Play Again
                  </button>
                </div>
              </div>
            )}

            <p className="sr-only" role="status" aria-live="polite">
              {liveMessage}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PenguinSprintGame
