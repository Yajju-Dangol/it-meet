import Lenis from 'lenis'

let lenis: Lenis | null = null
let frame = 0
let stopClick: (() => void) | null = null

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const find = (target: string | HTMLElement) =>
  typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target

/** Scrolls to a section with the smooth scroll when it is on, natively if not. */
export function scrollToTarget(target: string | HTMLElement) {
  const node = find(target)
  if (!node) return
  if (lenis) {
    lenis.scrollTo(node, { offset: 0, duration: 1.1 })
    return
  }
  node.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.1 })
    return
  }
  window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })
}

/**
 * Starts the smooth scroll once and keeps every in-page anchor on it, so the
 * navbar, the hero buttons and the footer all move the same way.
 */
export function startSmoothScroll() {
  if (lenis || reduceMotion()) return

  lenis = new Lenis({ duration: 1.1, smoothWheel: true })

  const raf = (time: number) => {
    lenis?.raf(time)
    frame = requestAnimationFrame(raf)
  }
  frame = requestAnimationFrame(raf)

  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = (event.target as HTMLElement | null)?.closest?.('a[href^="#"]')
    const hash = anchor?.getAttribute('href')
    if (!hash || hash === '#') return
    const node = document.querySelector(hash)
    if (!node) return
    event.preventDefault()
    scrollToTarget(node as HTMLElement)
  }

  document.addEventListener('click', onClick)
  stopClick = () => document.removeEventListener('click', onClick)
}

/** Pauses or resumes the smooth scroll (used while a modal is open). */
export function setSmoothScrollPaused(paused: boolean) {
  if (!lenis) return
  if (paused) lenis.stop()
  else lenis.start()
}

export function stopSmoothScroll() {
  stopClick?.()
  stopClick = null
  cancelAnimationFrame(frame)
  frame = 0
  lenis?.destroy()
  lenis = null
}
