import { useEffect, useRef, useState } from 'react'
import { SPRINT_QUESTIONS, type SprintQuestion } from '../data/sprintQuestions'
import { copyToClipboard } from '../lib/clipboard'

const ROUNDS_PER_RUN = 5
const MIN_DISTANCE = 25
const MAX_DISTANCE = 1000
const SONIC_BONUS = 250
const MAX_RUN_DISTANCE = MAX_DISTANCE + SONIC_BONUS
const SPRINT_DURATION_BASE_MS = 850
const SPRINT_DURATION_SPAN_MS = 950

/** World-layout constants for the horizontal tundra track (in CSS px). */
const START_X = 64
const PENGUIN_PAD = 44
const TRACK_PX = 1180
const PX_PER_M = TRACK_PX / MAX_DISTANCE
const TRACK_H = 132
const WORLD_W = START_X + PENGUIN_PAD + MAX_RUN_DISTANCE * PX_PER_M + 360

/** Running sprite strip: 4969x524 units with the penguin body at x=24..355. */
const RUN_STRIP_W = 4969
const RUN_STRIP_H = 524
const RUN_BODY_X = 24
const RUN_BODY_W = 331
const RUN_FEET_GAP = 45

const DISTANCE_FLAGS = [0, 250, 500, 750, 1000] as const

const STARS = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 53 + 11) % 100,
  top: (i * 29 + 7) % 58,
  size: i % 5 === 0 ? 3 : 2,
  delay: ((i * 7) % 12) * 0.35,
}))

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

type SprintResult = {
  question: SprintQuestion
  guess: number
  accuracy: number
  distance: number
  sonic: boolean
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

const shareTextFor = (totalDistance: number) =>
  `🐧 I sprinted ${formatNumber(totalDistance)}m across the tundra in IT MEET '26 Penguin Sprint! Can you outrun me?`

const PRIMARY_BTN =
  'inline-flex w-full items-center justify-center rounded-2xl bg-[#9EE0B5] px-6 py-4 text-sm font-black tracking-[0.18em] text-[#0B0E0D] uppercase transition hover:bg-[#b9edcb] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EE0B5] disabled:cursor-not-allowed disabled:opacity-60'
const SECONDARY_BTN =
  'inline-flex w-full items-center justify-center rounded-2xl border border-[#232A28] bg-[#0B0E0D] px-6 py-4 text-sm font-black tracking-[0.18em] text-white uppercase transition hover:border-[#9EE0B5]/60 hover:text-[#9EE0B5] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EE0B5]'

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

type Phase = 'idle' | 'running' | 'result' | 'summary'

function PenguinSprintGame() {
  const [questions, setQuestions] = useState<SprintQuestion[]>(() => pickQuestions())
  const [round, setRound] = useState(0)
  const [results, setResults] = useState<SprintResult[]>([])
  const [phase, setPhase] = useState<Phase>('idle')
  const [guess, setGuess] = useState(() => questions[0].min)
  const [guessText, setGuessText] = useState('')
  const [hasGuess, setHasGuess] = useState(false)
  const [penguinDistance, setPenguinDistance] = useState(0)
  const [copied, setCopied] = useState(false)
  const [stageWidth, setStageWidth] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef(0)

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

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
  const shareText = shareTextFor(totalDistance)
  const penguinWorldX = worldXFor(penguinDistance)
  const cameraX = cameraFor(penguinWorldX, stageWidth)
  const runWidth = stageWidth > 0 && stageWidth < 420 ? 104 : 132
  const runScale = runWidth / RUN_BODY_W

  const clampGuess = (value: number, q: SprintQuestion) =>
    Math.min(q.max, Math.max(q.min, Math.round(value)))

  const onSlider = (value: number) => {
    setGuess(value)
    setGuessText(String(value))
    setHasGuess(true)
  }

  const onNumberChange = (raw: string) => {
    setGuessText(raw)
    if (raw.trim() === '') {
      setHasGuess(false)
      return
    }
    if (!question) return
    const parsed = Number(raw)
    if (Number.isFinite(parsed)) {
      setGuess(clampGuess(parsed, question))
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
    setGuess(final)
    setGuessText(String(final))
    setHasGuess(true)
  }

  const handleSprint = () => {
    if (phase !== 'idle' || !question || !hasGuess) return
    const parsed = Number(guessText)
    const safeGuess = Number.isFinite(parsed)
      ? clampGuess(parsed, question)
      : clampGuess(guess, question)
    setGuess(safeGuess)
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
    const q = questions[next]
    setGuess(q.min)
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
    setGuess(nextQuestions[0].min)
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
      ? `Actual answer ${lastResult.question.answer} ${lastResult.question.unit}. Your guess ${lastResult.guess}. Accuracy ${lastResult.accuracy} percent. Distance sprinted ${lastResult.distance} metres.`
      : phase === 'summary'
        ? `Run complete. Total distance ${totalDistance} metres. Rank ${rank.title}.`
        : ''

  return (
    <div className="overflow-hidden rounded-3xl border border-[#232A28] bg-[#141918]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* ── Icy tundra stage ───────────────────────────────────────── */}
        <div
          ref={stageRef}
          className="relative h-[360px] overflow-hidden bg-[#0B0E0D] sm:h-[400px] lg:h-auto lg:min-h-[440px]"
        >
          {/* Night sky: aurora glow and pixel stars */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(70% 55% at 26% 6%, rgba(158,224,181,0.16), transparent 62%), radial-gradient(55% 45% at 78% 16%, rgba(31,59,51,0.9), transparent 70%)',
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[66%]" aria-hidden="true">
            {STARS.map((star, index) => (
              <span
                key={index}
                className="ps-star absolute bg-[#9EE0B5]"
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

          {/* Scrolling world */}
          <div
            className="absolute inset-y-0 left-0"
            style={{
              width: WORLD_W,
              transform: `translateX(${-cameraX}px)`,
              transition:
                phase === 'running' ? 'none' : 'transform 480ms cubic-bezier(0.22,0.7,0.2,1)',
            }}
          >
            {/* Frosted ice track with #232A28 grid lines */}
            <div
              className="absolute inset-x-0 bottom-0 border-t border-[#232A28]"
              style={{
                height: TRACK_H,
                background: [
                  'repeating-linear-gradient(90deg, rgba(35,42,40,0.9) 0 1px, transparent 1px 59px)',
                  'repeating-linear-gradient(180deg, rgba(35,42,40,0.9) 0 1px, transparent 1px 44px)',
                  'linear-gradient(180deg, #1B2321 0%, #141918 42%, #0C100F 100%)',
                ].join(', '),
              }}
              aria-hidden="true"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-[#9EE0B5]/35 shadow-[0_0_12px_rgba(158,224,181,0.35)]" />
            </div>

            {/* Distance flags at 0m, 250m, 500m, 750m, 1000m */}
            {DISTANCE_FLAGS.map((meters) => (
              <div
                key={meters}
                className="pointer-events-none absolute z-10"
                style={{ left: worldXFor(meters), bottom: TRACK_H }}
                aria-hidden="true"
              >
                <span className="absolute -bottom-3 left-0 h-3 w-px -translate-x-1/2 bg-[#9EE0B5]/70 shadow-[0_0_8px_rgba(158,224,181,0.6)]" />
                <div className="absolute bottom-0 -left-16 flex -translate-x-1/2 flex-col items-center">
                  <span className="mb-1 rounded-md border border-[#232A28] bg-[#0B0E0D]/85 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-[#9EE0B5]/80 whitespace-nowrap">
                    {meters}m
                  </span>
                  <span className="block h-10 w-px bg-gradient-to-b from-[#9EE0B5]/80 to-[#9EE0B5]/10" />
                </div>
              </div>
            ))}

            {/* Result marker and flag at the earned distance */}
            {phase === 'result' && lastResult && (
              <div
                className="pointer-events-none absolute inset-y-0 z-10"
                style={{ left: penguinWorldX }}
                aria-hidden="true"
              >
                <div className="absolute bottom-0 h-full w-px -translate-x-1/2 bg-gradient-to-t from-[#9EE0B5]/70 via-[#9EE0B5]/25 to-transparent" />
                <div className="absolute bottom-0 left-12 flex flex-col items-center">
                  <span className="mb-1.5 rounded-full border border-[#9EE0B5]/50 bg-[#0B0E0D]/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#9EE0B5] whitespace-nowrap shadow-[0_0_12px_rgba(158,224,181,0.35)]">
                    {formatNumber(lastResult.distance)}m
                  </span>
                  <div className="relative h-16 w-0.5 bg-[#9EE0B5] shadow-[0_0_8px_rgba(158,224,181,0.7)]">
                    <span
                      className="absolute top-0.5 left-0.5 h-3.5 w-6 bg-[#9EE0B5] shadow-[0_0_10px_rgba(158,224,181,0.8)]"
                      style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Snow/frost particles and speed lines while sprinting */}
            {phase === 'running' && (
              <div
                className="pointer-events-none absolute z-10"
                style={{ left: penguinWorldX, bottom: TRACK_H - 10 }}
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
                  bottom: TRACK_H - RUN_FEET_GAP * runScale,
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
                className="pointer-events-none absolute z-20 h-[136px] w-auto max-w-none -translate-x-1/2 select-none sm:h-[168px]"
                style={{ left: penguinWorldX, bottom: TRACK_H - 2 }}
              />
            )}
          </div>

          {/* Live distance HUD */}
          <div className="pointer-events-none absolute top-3 left-3 z-30 rounded-xl border border-[#232A28] bg-[#0B0E0D]/75 px-3 py-2 backdrop-blur-sm">
            <p className="font-mono text-[9px] tracking-[0.18em] text-[#9EE0B5] uppercase">
              Distance
            </p>
            <p className="font-mono text-sm text-white">{formatNumber(Math.round(penguinDistance))}m</p>
          </div>
        </div>

        {/* ── Control panel ──────────────────────────────────────────── */}
        <div className="flex flex-col border-t border-[#232A28] p-5 sm:p-7 lg:border-t-0 lg:border-l">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#9EE0B5] uppercase">
              {phase === 'summary'
                ? 'Run complete'
                : `Round ${Math.min(round + 1, questions.length)} / ${questions.length}`}
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-white/45 uppercase">
              Total {formatNumber(totalDistance)}m
            </span>
          </div>
          <div className="mt-3 flex gap-1.5">
            {questions.map((_, index) => (
              <span
                key={index}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  index < results.length
                    ? 'bg-[#9EE0B5]'
                    : index === round && phase !== 'summary'
                      ? 'bg-[#9EE0B5]/40'
                      : 'bg-[#232A28]'
                }`}
              />
            ))}
          </div>

          {/* Guess controls */}
          {question && (phase === 'idle' || phase === 'running') && (
            <div className="mt-6 flex flex-1 flex-col">
              <p className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                Guess the number
              </p>
              <h3 className="mt-2 text-xl leading-snug font-bold text-white sm:text-2xl">
                {question.question}
              </h3>
              <p className="mt-2 text-xs text-white/40">
                Pick a number between {question.min} and {question.max}.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="ps-slider"
                    className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase"
                  >
                    Drag to guess
                  </label>
                  <input
                    id="ps-slider"
                    type="range"
                    min={question.min}
                    max={question.max}
                    step={1}
                    value={guess}
                    disabled={phase === 'running'}
                    onChange={(event) => onSlider(Number(event.target.value))}
                    className="ps-range mt-3 w-full"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[10px] tracking-[0.12em] text-white/35">
                    <span>{question.min}</span>
                    <span>{question.max}</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ps-number"
                    className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase"
                  >
                    Or type an exact number
                  </label>
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#232A28] bg-[#0B0E0D] px-4 py-2.5 transition focus-within:border-[#9EE0B5]/60">
                    <input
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
                      className="w-full bg-transparent text-lg font-bold text-white outline-none placeholder:font-normal placeholder:tracking-normal placeholder:text-white/30 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
                      {question.unit}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSprint}
                disabled={phase === 'running' || !hasGuess}
                className={`${PRIMARY_BTN} mt-8 ${phase === 'running' ? 'cursor-wait' : ''}`}
              >
                {phase === 'running' ? 'Sprinting…' : 'SPRINT!'}
              </button>
              {!hasGuess && phase === 'idle' && (
                <p className="mt-3 text-center font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase">
                  Drag the slider or type a number first
                </p>
              )}
            </div>
          )}

          {/* Round result */}
          {phase === 'result' && lastResult && (
            <div className="mt-6 flex flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {lastResult.sonic
                    ? 'Sonic Dash!'
                    : lastResult.accuracy >= 80
                      ? 'Blazing sprint!'
                      : lastResult.accuracy >= 45
                        ? 'Strong run!'
                        : 'Snow stumble!'}
                </h3>
                {lastResult.sonic && (
                  <span className="rounded-full border border-[#9EE0B5]/50 bg-[#9EE0B5]/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#9EE0B5] uppercase">
                    +250m Sonic Dash bonus
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-white/45">{lastResult.question.question}</p>

              <dl className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#232A28] bg-[#0B0E0D] p-4">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                    Actual Answer
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-white">
                    {lastResult.question.answer}
                    <span className="ml-1.5 font-mono text-[10px] font-normal tracking-[0.12em] text-white/40 uppercase">
                      {lastResult.question.unit}
                    </span>
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#232A28] bg-[#0B0E0D] p-4">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                    Your Guess
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-white">
                    {lastResult.guess}
                    <span className="ml-1.5 font-mono text-[10px] font-normal tracking-[0.12em] text-white/40 uppercase">
                      {lastResult.question.unit}
                    </span>
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#232A28] bg-[#0B0E0D] p-4">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                    Accuracy
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-white">{lastResult.accuracy}%</dd>
                </div>
                <div className="rounded-2xl border border-[#9EE0B5]/40 bg-[#9EE0B5]/10 p-4">
                  <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9EE0B5]/80 uppercase">
                    Distance Sprinted
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-[#9EE0B5]">
                    +{formatNumber(lastResult.distance)}m
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-2xl border border-[#232A28] bg-[#0B0E0D]/70 p-4">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#9EE0B5] uppercase">
                  Did You Know?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {lastResult.question.funFact}
                </p>
              </div>

              <button type="button" onClick={nextRound} className={`${PRIMARY_BTN} mt-8`}>
                {round === questions.length - 1 ? 'See My Score →' : 'Next Sprint →'}
              </button>
            </div>
          )}

          {/* Run summary */}
          {phase === 'summary' && (
            <div className="mt-6 flex flex-1 flex-col">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#9EE0B5] uppercase">
                Final Distance
              </p>
              <p className="mt-2 text-5xl font-black tracking-tight text-white sm:text-6xl">
                {formatNumber(totalDistance)}
                <span className="ml-1 text-2xl text-[#9EE0B5]">m</span>
              </p>
              <p className="mt-3 inline-flex w-fit items-center rounded-full border border-[#9EE0B5]/40 bg-[#9EE0B5]/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#9EE0B5] uppercase">
                {rank.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{rank.blurb}</p>

              <div className="mt-6 rounded-2xl border border-[#232A28] bg-[#0B0E0D] p-4">
                <p className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
                  Your share text
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{shareText}</p>
              </div>

              <div className="mt-8 grid gap-2 sm:grid-cols-2">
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
  )
}

export default PenguinSprintGame
