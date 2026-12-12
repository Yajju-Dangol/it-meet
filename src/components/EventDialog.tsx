import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import type { EventItem } from '../data/events'

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)'

type Box = { top: number; left: number; width: number; height: number }

type EventDialogProps = {
  event: EventItem
  from: Box
  onClose: () => void
}

function centerBox(): Box {
  const width = Math.min(880, window.innerWidth - 24)
  const height = Math.min(window.innerHeight - 32, 760)
  return {
    left: (window.innerWidth - width) / 2,
    top: (window.innerHeight - height) / 2,
    width,
    height,
  }
}

function EventDialog({ event, from, onClose }: EventDialogProps) {
  const [to] = useState(centerBox)
  const [closing, setClosing] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const leaving = useRef(false)

  const close = useCallback(() => {
    if (leaving.current) return
    leaving.current = true
    setClosing(true)
    window.setTimeout(onClose, 200)
  }, [onClose])

  useEffect(() => {
    closeRef.current?.focus()

    const onKeyDown = (keyEvent: KeyboardEvent) => {
      if (keyEvent.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeyDown)

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previous
    }
  }, [close])

  const vars = {
    '--from-top': `${from.top}px`,
    '--from-left': `${from.left}px`,
    '--from-width': `${from.width}px`,
    '--from-height': `${from.height}px`,
    '--to-top': `${to.top}px`,
    '--to-left': `${to.left}px`,
    '--to-width': `${to.width}px`,
    '--to-height': `${to.height}px`,
  } as CSSProperties

  return createPortal(
    <div className="fixed inset-0 z-[100]" style={vars}>
      <div
        onClick={close}
        aria-hidden="true"
        className="event-backdrop absolute inset-0 bg-ink/80 backdrop-blur-sm"
        style={{ animation: 'event-backdrop-in 240ms ease-out both' }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`event-${event.slug}-title`}
        className="event-panel absolute overflow-hidden border border-white/10 bg-navy shadow-[0_40px_120px_-30px_rgba(0,0,0,0.85)]"
        style={{
          top: to.top,
          left: to.left,
          width: to.width,
          height: to.height,
          borderRadius: 24,
          animation: closing
            ? 'event-panel-close 200ms ease-in forwards'
            : `event-panel-open 460ms ${EASE} both`,
        }}
      >
        <div
          className="event-cover absolute inset-x-0 top-0"
          style={{
            height: 208,
            padding: 14,
            animation: `event-cover-open 460ms ${EASE} 40ms both`,
          }}
        >
          <div
            className="event-cover-inner relative h-full overflow-hidden"
            style={{
              borderRadius: 16,
              background: 'linear-gradient(158deg, #08202b 0%, #12604f 58%, #3ed598 100%)',
              animation: `event-cover-radius 460ms ${EASE} 40ms both`,
            }}
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />

            <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-full border border-white/25 bg-ink/40 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-white uppercase backdrop-blur-sm">
                  {event.tag}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={`Close ${event.name}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-ink/40 text-white backdrop-blur-sm transition hover:bg-ink/70"
                >
                  <span aria-hidden="true" className="text-lg leading-none">
                    ×
                  </span>
                </button>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.18em] text-mint uppercase">
                  {event.meta}
                </p>
                <h2
                  id={`event-${event.slug}-title`}
                  className="event-title mt-2 font-black tracking-[-0.03em] text-white"
                  style={{
                    fontSize: 'clamp(1.7rem, 3.6vw, 2.4rem)',
                    lineHeight: 1.05,
                    animation: `event-title-open 460ms ${EASE} 40ms both`,
                  }}
                >
                  {event.name}
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div
          className="event-body absolute inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-white/10 bg-navy"
          style={{
            top: 208,
            animation: `event-body-open 460ms ${EASE} 40ms both`,
          }}
        >
          <div className="space-y-6 px-5 pt-6 pb-6 sm:px-7">
            <p className="max-w-[62ch] text-sm leading-relaxed text-white/70">
              {event.description[0]}
            </p>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
              {event.format.map((row) => (
                <div key={row.label} className="bg-navy px-4 py-3">
                  <dt className="font-mono text-[9px] tracking-[0.16em] text-white/45 uppercase">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm text-white">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h3 className="font-mono text-[9px] tracking-[0.18em] text-white/45 uppercase">
                How it runs
              </h3>
              <ol className="mt-3 space-y-3 border-l border-white/15 pl-5">
                {event.rounds.map((round) => (
                  <li key={round.title} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[24px] h-2 w-2 rounded-full bg-mint ring-4 ring-navy"
                    />
                    <p className="text-sm font-semibold text-white">{round.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-white/55">{round.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-sm text-white/55">
                Prize <span className="ml-1 font-semibold text-mint">{event.prize}</span>
              </p>
              <a
                href="#register"
                onClick={close}
                className="rounded-full bg-mint px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-white"
              >
                Register for {event.name}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default EventDialog
