import { useEffect, useRef, useState } from 'react'
import { DIVE_QUESTIONS, type DiveQuestion } from '../data/diveQuestions'

const ROUNDS_PER_RUN = 5
const MIN_DEPTH = 25
const MAX_DEPTH = 1000
const SONIC_BONUS = 250
const MAX_PLOT_DEPTH = 4500
const DIVE_DURATION_MS = 1550
const DEPTH_LOG_MAX = Math.log10(1 + MAX_PLOT_DEPTH / 100)

type DiveResult = {
  question: DiveQuestion
  guess: number
  accuracy: number
  depth: number
  sonic: boolean
}

type DiveRank = {
  title: 'Surface Splasher' | 'Reef Explorer' | 'Deep Sea Diver' | 'Mariana Legend'
  blurb: string
}

function scoreDive(question: DiveQuestion, rawGuess: number): DiveResult {
  const guess = Math.min(question.max, Math.max(question.min, Math.round(rawGuess)))
  const span = question.max - question.min
  const error = Math.abs(guess - question.answer) / Math.max(span * 0.5, 1)
  const accuracy = Math.min(100, Math.max(0, Math.round((1 - error) * 100)))
  const sonic = guess === question.answer
  const baseDepth = Math.max(MIN_DEPTH, Math.round((accuracy / 100) * MAX_DEPTH))
  return {
    question,
    guess,
    accuracy,
    depth: baseDepth + (sonic ? SONIC_BONUS : 0),
    sonic,
  }
}

function rankForDepth(total: number): DiveRank {
  if (total >= 4000) {
    return {
      title: 'Mariana Legend',
      blurb: 'You went past the deepest trenches. That was a legendary run.',
    }
  }
  if (total >= 2200) {
    return {
      title: 'Deep Sea Diver',
      blurb: 'You reached the deep ocean floor. Sharp guessing.',
    }
  }
  if (total >= 900) {
    return {
      title: 'Reef Explorer',
      blurb: 'You explored the lively reef. Keep diving for deeper water.',
    }
  }
  return {
    title: 'Surface Splasher',
    blurb: 'You made a splash at the surface. One more run will go deeper.',
  }
}

function pickQuestions(
  count: number = ROUNDS_PER_RUN,
  pool: DiveQuestion[] = DIVE_QUESTIONS,
): DiveQuestion[] {
  const copy = [...pool]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const swap = copy[i]
    copy[i] = copy[j]
    copy[j] = swap
  }
  return copy.slice(0, Math.min(count, copy.length))
}

/** Maps a depth in metres to a percentage down the ocean stage (log scale). */
function depthToPercent(depth: number): number {
  const clamped = Math.max(0, Math.min(MAX_PLOT_DEPTH, depth))
  const ratio = Math.log10(1 + clamped / 100) / DEPTH_LOG_MAX
  return 10 + ratio * 84
}

const formatNumber = (value: number) => value.toLocaleString('en-US')

const shareTextFor = (totalDepth: number) =>
  `🐧 I dove ${formatNumber(totalDepth)}m in IT MEET '26 Penguin Plunge! Can you beat my depth?`

const DEPTH_MARKERS = [
  { depth: 200, label: '200m' },
  { depth: 500, label: '500m' },
  { depth: 1000, label: '1000m' },
  { depth: 2500, label: '2500m' },
  { depth: 4000, label: '4000m+' },
] as const

const BUBBLES = Array.from({ length: 12 }, (_, i) => ({
  left: ((i * 37) % 44) - 22,
  size: 4 + ((i * 7) % 6),
  delay: ((i * 13) % 10) * 0.08,
  duration: 0.9 + ((i * 5) % 5) * 0.12,
}))

const ICE_CLIP =
  'polygon(0 0, 100% 0, 100% 42%, 88% 58%, 76% 44%, 64% 68%, 50% 52%, 38% 76%, 24% 60%, 12% 82%, 0 70%)'

const PRIMARY_BTN =
  'inline-flex w-full items-center justify-center rounded-2xl bg-[#9EE0B5] px-6 py-4 text-sm font-black tracking-[0.18em] text-[#0B0E0D] uppercase transition hover:bg-[#b9edcb] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EE0B5] disabled:cursor-wait disabled:opacity-70'
const SECONDARY_BTN =
  'inline-flex w-full items-center justify-center rounded-2xl border border-[#232A28] bg-[#0B0E0D] px-6 py-4 text-sm font-black tracking-[0.18em] text-white uppercase transition hover:border-[#9EE0B5]/60 hover:text-[#9EE0B5] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9EE0B5]'

/** Clean geometric penguin shown if /mascot.svg is missing. */
function PenguinFallback() {
  return (
    <svg viewBox="0 0 64 68" className="h-full w-full" role="img" aria-label="Penguin">
      <ellipse cx="32" cy="56" rx="15" ry="3.5" fill="#9EE0B5" opacity="0.22" />
      <path
        d="M14 32 q-7 10 0 20 q4 -8 2 -20 z M50 32 q7 10 0 20 q-4 -8 -2 -20 z"
        fill="#0B0E0D"
        stroke="#9EE0B5"
        strokeWidth="1.5"
      />
      <ellipse cx="32" cy="35" rx="18" ry="24" fill="#101614" stroke="#9EE0B5" strokeWidth="2" />
      <ellipse cx="32" cy="40" rx="11.5" ry="15" fill="#E8F1EE" />
      <ellipse cx="32" cy="24" rx="11" ry="9" fill="#E8F1EE" />
      <circle cx="27" cy="23.5" r="2.1" fill="#0B0E0D" />
      <circle cx="37" cy="23.5" r="2.1" fill="#0B0E0D" />
      <path d="M28 28 L32 33 L36 28 Z" fill="#F2A33A" />
      <path d="M22 58 h8 l-4 5 z M42 58 h-8 l4 5 z" fill="#F2A33A" />
    </svg>
  )
}

type Phase = 'idle' | 'diving' | 'result' | 'summary'

const initialGuessFor = (q: DiveQuestion) => Math.round((q.min + q.max) / 2)

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the legacy path.
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

function PenguinDiveGame() {
  const [questions, setQuestions] = useState<DiveQuestion[]>(() => pickQuestions())
  const [round, setRound] = useState(0)
  const [results, setResults] = useState<DiveResult[]>([])
  const [phase, setPhase] = useState<Phase>('idle')
  const [guess, setGuess] = useState(() => initialGuessFor(questions[0]))
  const [guessText, setGuessText] = useState(() => String(initialGuessFor(questions[0])))
  const [penguinDepth, setPenguinDepth] = useState(0)
  const [rotation, setRotation] = useState(0)
  const [imgFailed, setImgFailed] = useState(false)
  const [copied, setCopied] = useState(false)
  const rafRef = useRef(0)

  useEffect(() => () => cancelAnimationFrame(rafRef.current), [])

  const question = questions[round]
  const totalDepth = results.reduce((sum, r) => sum + r.depth, 0)
  const lastResult = results.length > 0 ? results[results.length - 1] : null
  const rank = rankForDepth(totalDepth)
  const shareText = shareTextFor(totalDepth)
  const liveLeap = Math.sin((rotation / 180) * Math.PI) * 26
  const penguinTop = `${depthToPercent(penguinDepth)}%`

  const clampGuess = (value: number, q: DiveQuestion) =>
    Math.min(q.max, Math.max(q.min, Math.round(value)))

  const onSlider = (value: number) => {
    setGuess(value)
    setGuessText(String(value))
  }

  const onNumberChange = (raw: string) => {
    setGuessText(raw)
    if (raw.trim() === '' || !question) return
    const parsed = Number(raw)
    if (Number.isFinite(parsed)) setGuess(clampGuess(parsed, question))
  }

  const onNumberBlur = () => {
    if (!question) return
    const parsed = Number(guessText)
    const final =
      guessText.trim() !== '' && Number.isFinite(parsed) ? clampGuess(parsed, question) : guess
    setGuess(final)
    setGuessText(String(final))
  }

  const handleDive = () => {
    if (phase !== 'idle' || !question) return
    const parsed = Number(guessText)
    const safeGuess =
      guessText.trim() !== '' && Number.isFinite(parsed)
        ? clampGuess(parsed, question)
        : clampGuess(guess, question)
    setGuess(safeGuess)
    setGuessText(String(safeGuess))

    const result = scoreDive(question, safeGuess)
    setPhase('diving')
    setRotation(0)
    setPenguinDepth(0)

    const finish = () => {
      setPenguinDepth(result.depth)
      setRotation(180)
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

    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DIVE_DURATION_MS)
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      setPenguinDepth(result.depth * eased)
      setRotation(180 * eased)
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
    const mid = initialGuessFor(q)
    setGuess(mid)
    setGuessText(String(mid))
    setPenguinDepth(0)
    setRotation(0)
    setPhase('idle')
  }

  const playAgain = () => {
    const nextQuestions = pickQuestions()
    setQuestions(nextQuestions)
    setResults([])
    setRound(0)
    const mid = initialGuessFor(nextQuestions[0])
    setGuess(mid)
    setGuessText(String(mid))
    setPenguinDepth(0)
    setRotation(0)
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
      ? `Actual answer ${lastResult.question.answer} ${lastResult.question.unit}. Your guess ${lastResult.guess}. Accuracy ${lastResult.accuracy} percent. Depth ${lastResult.depth} metres.`
      : phase === 'summary'
        ? `Run complete. Total depth ${totalDepth} metres. Rank ${rank.title}.`
        : ''

  return (
    <div className="overflow-hidden rounded-3xl border border-[#232A28] bg-[#141918]">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* ── Ocean viewport ─────────────────────────────────────────── */}
        <div
          className="relative h-[460px] overflow-hidden sm:h-[540px] lg:h-[640px]"
          style={{
            background:
              'linear-gradient(180deg, #0B0E0D 0%, #0A1210 40%, #08110F 70%, #071310 100%)',
          }}
        >
          {/* Soft surface glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(120% 65% at 22% 0%, rgba(158,224,181,0.12), transparent 55%)',
            }}
            aria-hidden="true"
          />

          {/* Depth markers */}
          {DEPTH_MARKERS.map((marker) => (
            <div
              key={marker.depth}
              className="pointer-events-none absolute inset-x-0 z-0"
              style={{ top: `${depthToPercent(marker.depth)}%` }}
              aria-hidden="true"
            >
              <div
                className="h-px w-full"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(158,224,181,0.06), rgba(158,224,181,0.42) 35%, rgba(158,224,181,0.42) 75%, rgba(158,224,181,0.1))',
                  boxShadow: '0 0 10px rgba(158,224,181,0.22)',
                }}
              />
              <span className="absolute top-1.5 right-4 font-mono text-[10px] tracking-[0.16em] text-[#9EE0B5]/65 sm:right-5">
                {marker.label}
              </span>
            </div>
          ))}

          {/* Icy cliff ledge at 0m */}
          <div
            className="pointer-events-none absolute top-0 left-0 z-10 h-[13%] min-w-[150px] w-[46%]"
            style={{ clipPath: ICE_CLIP }}
            aria-hidden="true"
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  'linear-gradient(180deg, #e9f6f2 0%, #b9dcd8 42%, #6f9ea3 78%, #3c6169 100%)',
              }}
            />
            <div className="absolute inset-x-0 top-0 h-1/2 bg-white/35" />
          </div>
          <span
            className="pointer-events-none absolute top-3 left-4 z-20 font-mono text-[10px] tracking-[0.18em] text-[#0B0E0D]/70 uppercase"
            aria-hidden="true"
          >
            0m · Ice cliff
          </span>

          {/* Live depth HUD */}
          <div className="pointer-events-none absolute top-3 right-3 z-30 rounded-xl border border-[#232A28] bg-[#0B0E0D]/75 px-3 py-2 text-right backdrop-blur-sm">
            <p className="font-mono text-[9px] tracking-[0.18em] text-[#9EE0B5] uppercase">
              Depth
            </p>
            <p className="font-mono text-sm text-white">{Math.round(penguinDepth)}m</p>
          </div>

          {/* Bubble trail while diving */}
          {phase === 'diving' && (
            <div
              className="pointer-events-none absolute z-10"
              style={{ left: '24%', top: penguinTop }}
              aria-hidden="true"
            >
              {BUBBLES.map((bubble, index) => (
                <span
                  key={index}
                  className="pp-bubble"
                  style={{
                    left: bubble.left,
                    width: bubble.size,
                    height: bubble.size,
                    animationDelay: `${bubble.delay}s`,
                    animationDuration: `${bubble.duration}s`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Stop line at the penguin's depth */}
          {(phase === 'diving' || phase === 'result') && (
            <div
              className="pointer-events-none absolute inset-x-0 z-10"
              style={{ top: penguinTop }}
              aria-hidden="true"
            >
              <div
                className="h-px w-full bg-[#9EE0B5]"
                style={{ boxShadow: '0 0 14px rgba(158,224,181,0.85)' }}
              />
              <span className="absolute -top-6 right-3 rounded-full border border-[#9EE0B5]/40 bg-[#071310]/85 px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#9EE0B5] uppercase">
                {Math.round(penguinDepth)}m
              </span>
            </div>
          )}

          {/* Penguin mascot */}
          <div
            className="absolute z-20 h-16 w-16 sm:h-20 sm:w-20"
            style={{
              left: '24%',
              top: penguinTop,
              transform: `translate(-50%, -50%) translateX(${liveLeap}px) rotate(${rotation}deg)`,
            }}
          >
            {imgFailed ? (
              <PenguinFallback />
            ) : (
              <img
                src="/mascot.svg"
                alt="Penguin mascot"
                draggable={false}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]"
              />
            )}
          </div>

          {/* Abyssal floor fade */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(4,12,10,0.7))' }}
            aria-hidden="true"
          />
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
              Total {formatNumber(totalDepth)}m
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
          {question && (phase === 'idle' || phase === 'diving') && (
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
                    htmlFor="pp-slider"
                    className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase"
                  >
                    Drag to guess
                  </label>
                  <input
                    id="pp-slider"
                    type="range"
                    min={question.min}
                    max={question.max}
                    step={1}
                    value={guess}
                    disabled={phase === 'diving'}
                    onChange={(event) => onSlider(Number(event.target.value))}
                    className="pp-range mt-3 w-full"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[10px] tracking-[0.12em] text-white/35">
                    <span>{question.min}</span>
                    <span>{question.max}</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pp-number"
                    className="font-mono text-[10px] tracking-[0.18em] text-white/45 uppercase"
                  >
                    Or type an exact number
                  </label>
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-[#232A28] bg-[#0B0E0D] px-4 py-2.5 transition focus-within:border-[#9EE0B5]/60">
                    <input
                      id="pp-number"
                      type="number"
                      inputMode="numeric"
                      min={question.min}
                      max={question.max}
                      step={1}
                      value={guessText}
                      disabled={phase === 'diving'}
                      onChange={(event) => onNumberChange(event.target.value)}
                      onBlur={onNumberBlur}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') handleDive()
                      }}
                      className="w-full bg-transparent text-lg font-bold text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    />
                    <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase">
                      {question.unit}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDive}
                disabled={phase === 'diving'}
                className={`${PRIMARY_BTN} mt-8`}
              >
                {phase === 'diving' ? 'Diving…' : 'DIVE!'}
              </button>
            </div>
          )}

          {/* Round result */}
          {phase === 'result' && lastResult && (
            <div className="mt-6 flex flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {lastResult.sonic
                    ? 'Sonic Bullseye!'
                    : lastResult.accuracy >= 80
                      ? 'Great dive!'
                      : lastResult.accuracy >= 45
                        ? 'Nice splash!'
                        : 'Splash landing!'}
                </h3>
                {lastResult.sonic && (
                  <span className="rounded-full border border-[#9EE0B5]/50 bg-[#9EE0B5]/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#9EE0B5] uppercase">
                    +250m bonus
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
                    Depth Gained
                  </dt>
                  <dd className="mt-1 text-2xl font-black text-[#9EE0B5]">
                    +{formatNumber(lastResult.depth)}m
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
                {round === questions.length - 1 ? 'See My Score →' : 'Next Dive →'}
              </button>
            </div>
          )}

          {/* Run summary */}
          {phase === 'summary' && (
            <div className="mt-6 flex flex-1 flex-col">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#9EE0B5] uppercase">
                Final Depth
              </p>
              <p className="mt-2 text-5xl font-black tracking-tight text-white sm:text-6xl">
                {formatNumber(totalDepth)}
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

export default PenguinDiveGame
