import { useEffect, useRef } from 'react'

type Props = {
  className?: string
}

type RGB = [number, number, number]

const INK = '#06090d'
const GLASS: RGB = [9, 26, 29]
/** Bluish-green light set: teal, azure, mint, cyan. */
const LAMPS: RGB[] = [
  [64, 226, 186],
  [86, 162, 240],
  [104, 248, 178],
  [70, 206, 216],
]

const ROWS = 22
const COLS = 26
const HALF_WIDTH = 7
const Z_FAR = 7

function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ]
}

/**
 * Frosted glass tiles lit from below by drifting light. Four lamps drift under
 * the glass and a fifth follows the pointer. Both the drawing and the pointer
 * listener stop while the section is off screen.
 */
function SpectrumFloor({ className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let width = 0
    let height = 0
    let raf = 0
    let running = false
    let onScreen = false
    let clock = 0

    const pointer = { x: 0, z: 1.5, live: false }
    const frost = new Float32Array(ROWS * COLS)
    for (let i = 0; i < frost.length; i++) {
      frost[i] = 0.74 + 0.42 * Math.abs(Math.sin(i * 12.9898))
    }

    const project = (x: number, z: number) => {
      const horizon = height * 0.15
      const focal = height * 0.34
      return {
        x: (x / z) * focal + width / 2,
        y: horizon + focal / z,
        focal,
      }
    }

    const lamps = (time: number, set: RGB[]) => {
      const list: { x: number; z: number; color: RGB; power: number }[] = []
      for (let i = 0; i < set.length; i++) {
        const phase = (i / set.length) * Math.PI * 2
        list.push({
          x: Math.sin(time * 0.22 + phase) * 3.1,
          z: 2.5 + Math.sin(time * 0.31 + phase * 1.7) * 1.35,
          color: set[i],
          power: 1,
        })
      }
      if (pointer.live) {
        list.push({ x: pointer.x, z: pointer.z, color: set[2], power: reduced ? 1 : 1.35 })
      }
      return list
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      if (width < 2 || height < 2) return

      const lights = lamps(time, LAMPS)

      // Light under the glass: soft blobs, added together.
      ctx.globalCompositeOperation = 'lighter'
      for (const lamp of lights) {
        const p = project(lamp.x, lamp.z)
        const radius = (p.focal / lamp.z) * 2.1
        if (radius < 4) continue
        const [r, g, b] = lamp.color
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
        glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.42 * lamp.power})`)
        glow.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, ${0.18 * lamp.power})`)
        glow.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, ${0.05 * lamp.power})`)
        glow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, width, height)
      }
      ctx.globalCompositeOperation = 'source-over'

      // The glass panes sit over that light, so the gaps read as bright seams.
      for (let row = 0; row < ROWS; row++) {
        const z0 = 0.72 * Math.pow(Z_FAR / 0.72, row / ROWS)
        const z1 = 0.72 * Math.pow(Z_FAR / 0.72, (row + 1) / ROWS)
        const a = project(0, z0)
        const b = project(0, z1)
        if (b.y > height + 8) continue

        const fog = 1 - Math.pow(z1 / Z_FAR, 0.75)

        for (let col = 0; col < COLS; col++) {
          const x0 = -HALF_WIDTH + (col / COLS) * HALF_WIDTH * 2
          const x1 = -HALF_WIDTH + ((col + 1) / COLS) * HALF_WIDTH * 2
          const mx = (x0 + x1) / 2
          const mz = (z0 + z1) / 2

          const left = project(x0, z0)
          const right = project(x1, z0)
          const rightFar = project(x1, z1)
          const leftFar = project(x0, z1)
          if (right.x < -20 || left.x > width + 20) continue

          let heat = 0
          let tint: RGB = LAMPS[0]
          let tintWeight = 0
          for (const lamp of lights) {
            const dx = mx - lamp.x
            const dz = mz - lamp.z
            const energy = (lamp.power / (1 + (dx * dx + dz * dz) * 5.5)) * frost[row * COLS + col]
            if (energy > 0) {
              heat += energy
              tint = mix(tint, lamp.color, Math.min(1, energy))
              tintWeight += energy
            }
          }
          heat = Math.min(1.15, heat)
          const hue = tintWeight > 0 ? tint : GLASS

          const glow = Math.min(1, Math.pow(heat, 1.5))
          const pane = mix(GLASS, hue, glow)
          const alpha = Math.min(0.98, (0.62 + heat * 0.4) * (0.35 + 0.65 * fog))

          ctx.beginPath()
          ctx.moveTo(left.x, a.y)
          ctx.lineTo(right.x, a.y)
          ctx.lineTo(rightFar.x, b.y)
          ctx.lineTo(leftFar.x, b.y)
          ctx.closePath()
          ctx.fillStyle = `rgba(${pane[0]}, ${pane[1]}, ${pane[2]}, ${alpha.toFixed(3)})`
          ctx.fill()

          ctx.strokeStyle = INK
          ctx.lineWidth = 1.6
          ctx.stroke()

          // Rim light along the near edge of the pane.
          if (heat > 0.08) {
            ctx.beginPath()
            ctx.moveTo(left.x, a.y)
            ctx.lineTo(right.x, a.y)
            ctx.strokeStyle = `rgba(${hue[0]}, ${hue[1]}, ${hue[2]}, ${Math.min(0.85, heat * 0.9 * fog).toFixed(3)})`
            ctx.lineWidth = 1.3
            ctx.stroke()
          }

        }
      }
    }

    const loop = (now: number) => {
      if (!running) return
      if (!clock) clock = now
      draw((now - clock) / 1000)
      raf = window.requestAnimationFrame(loop)
    }

    const start = () => {
      if (running || reduced) return
      running = true
      // Restart the drift from the same frame, so nothing jumps after a pause.
      clock = 0
      raf = window.requestAnimationFrame(loop)
    }

    const stop = () => {
      running = false
      window.cancelAnimationFrame(raf)
      raf = 0
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!running) draw(clock / 1000)
    }

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const px = event.clientX - rect.left
      const py = event.clientY - rect.top
      if (px < -80 || px > rect.width + 80 || py < -80 || py > rect.height + 80) {
        pointer.live = false
        return
      }
      const depth = Math.max(0.4, (py - rect.height * 0.15) / (rect.height * 0.34))
      pointer.z = Math.min(3.4, Math.max(0.85, 1 / depth))
      pointer.x = Math.max(-5.5, Math.min(5.5, ((px - rect.width / 2) * pointer.z) / (rect.height * 0.34)))
      pointer.live = true
    }

    const attachPointer = () => {
      window.addEventListener('pointermove', move, { passive: true })
      window.addEventListener('pointerdown', move, { passive: true })
    }

    const detachPointer = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', move)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    // Draw and listen only while the hero is on screen.
    const view = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((entry) => entry.isIntersecting)
        if (onScreen) {
          attachPointer()
          if (reduced) {
            draw(0)
          } else {
            start()
          }
        } else {
          detachPointer()
          pointer.live = false
          stop()
        }
      },
      { threshold: 0 },
    )
    view.observe(canvas)

    resize()

    return () => {
      observer.disconnect()
      view.disconnect()
      detachPointer()
      stop()
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}

export default SpectrumFloor
