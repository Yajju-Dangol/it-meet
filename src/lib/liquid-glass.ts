import { useEffect, type RefObject } from 'react'

/**
 * Liquid glass refraction for any element with a rounded outline.
 *
 * Ported from the iOS 26 style glass demo: a rounded bezel profile bends the
 * backdrop through a generated displacement map (feDisplacementMap inside an
 * SVG filter applied with backdrop-filter), and a specular map adds the bright
 * edge highlight. No dependencies, no extra network requests.
 */
export type LiquidGlassConfig = {
  /** How deep the glass feels. Higher = stronger bend near the edge. */
  glassThickness: number
  /** Width of the curved bezel that does the bending, in px. */
  bezelWidth: number
  /** Index of refraction. 1.4 reads like real glass. */
  ior: number
  /** Multiplier on the computed displacement. */
  scaleRatio: number
  /** Blur of the backdrop before it is displaced, in px. */
  blur: number
  /** Strength of the white edge highlight. */
  specularOpacity: number
  /** Saturation of the refracted backdrop (0 = greyscale, 1 = unchanged). */
  specularSat: number
  /** Tint colour as "r,g,b". */
  tintColor: string
  /** Tint strength, 0..1 (used by the active tab lens). */
  tintOpacity: number
  innerShadow: string
  innerShadowBlur: number
  innerShadowSpread: number
  balancedSpecular?: boolean
}

/** Shell of a pill-shaped bar: deep bezel, subtle specular, almost clear. */
export const NAV_GLASS: LiquidGlassConfig = {
  glassThickness: 80,
  bezelWidth: 40,
  ior: 1.4,
  scaleRatio: 1,
  blur: 1,
  specularOpacity: 0,
  specularSat: 0,
  tintColor: '255,255,255',
  tintOpacity: 0,
  innerShadow: 'rgba(255,255,255,0)',
  innerShadowBlur: 0,
  innerShadowSpread: 0,
  balancedSpecular: false,
}

/** The sliding tab lens: thinner, sharper, with a soft white tint. */
export const SWITCHER_GLASS: LiquidGlassConfig = {
  ...NAV_GLASS,
  glassThickness: 30,
  scaleRatio: 1,
  blur: 0,
  specularOpacity: 0,
  specularSat: 0,
  tintColor: '255,255,255',
  tintOpacity: 0.16,
  balancedSpecular: true,
}

const SVG_NS = 'http://www.w3.org/2000/svg'

function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | number>,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag)
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v))
  return el
}

const surfaceFn = (x: number) => Math.pow(1 - Math.pow(1 - x, 4), 0.25)

function calcRefractionProfile(
  glassThickness: number,
  bezelWidth: number,
  ior: number,
  samples = 128,
): Float64Array {
  const eta = 1 / ior
  const refract = (nx: number, ny: number): [number, number] | null => {
    const dot = ny
    const k = 1 - eta * eta * (1 - dot * dot)
    if (k < 0) return null
    const sq = Math.sqrt(k)
    return [-(eta * dot + sq) * nx, eta - (eta * dot + sq) * ny]
  }
  const p = new Float64Array(samples)
  for (let i = 0; i < samples; i++) {
    const x = i / samples
    const y = surfaceFn(x)
    const dx = x < 1 ? 0.0001 : -0.0001
    const y2 = surfaceFn(x + dx)
    const deriv = (y2 - y) / dx
    const mag = Math.sqrt(deriv * deriv + 1)
    const ref = refract(-deriv / mag, -1 / mag)
    p[i] = ref ? ref[0] * ((y * bezelWidth + glassThickness) / ref[1]) : 0
  }
  return p
}

function generateDisplacementMap(
  w: number,
  h: number,
  radius: number,
  bezelWidth: number,
  profile: Float64Array,
  maxDisp: number,
): string {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (!ctx) return ''
  const img = ctx.createImageData(w, h)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    d[i] = 128
    d[i + 1] = 128
    d[i + 2] = 0
    d[i + 3] = 255
  }
  const r = radius
  const rSq = r * r
  const r1Sq = (r + 1) ** 2
  const rBSq = Math.max(r - bezelWidth, 0) ** 2
  const wB = w - r * 2
  const hB = h - r * 2
  const S = profile.length
  for (let y1 = 0; y1 < h; y1++) {
    for (let x1 = 0; x1 < w; x1++) {
      const x = x1 < r ? x1 - r : x1 >= w - r ? x1 - r - wB : 0
      const y = y1 < r ? y1 - r : y1 >= h - r ? y1 - r - hB : 0
      const dSq = x * x + y * y
      if (dSq > r1Sq || dSq < rBSq) continue
      const dist = Math.sqrt(dSq)
      if (dist === 0) continue
      const fromSide = r - dist
      // Keep the outermost pixels unrefracted so the displaced backdrop
      // never leaves a transparent (dark) rim along the rounded edge.
      if (fromSide < 2.5) continue
      const op =
        dSq < rSq ? 1 : 1 - (dist - Math.sqrt(rSq)) / (Math.sqrt(r1Sq) - Math.sqrt(rSq))
      if (op <= 0) continue
      const cos = x / dist
      const sin = y / dist
      const bi = Math.min(((fromSide / bezelWidth) * S) | 0, S - 1)
      const disp = profile[bi] || 0
      const dX = (-cos * disp) / maxDisp
      const dY = (-sin * disp) / maxDisp
      const idx = (y1 * w + x1) * 4
      d[idx] = (128 + dX * 127 * op + 0.5) | 0
      d[idx + 1] = (128 + dY * 127 * op + 0.5) | 0
    }
  }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL()
}

function generateSpecularMap(
  w: number,
  h: number,
  radius: number,
  bezelWidth: number,
  balanced: boolean,
): string {
  const angle = Math.PI / 3
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')
  if (!ctx) return ''
  const img = ctx.createImageData(w, h)
  const d = img.data
  d.fill(0)
  const r = radius
  const rSq = r * r
  const r1Sq = (r + 1) ** 2
  const rBSq = Math.max(r - bezelWidth, 0) ** 2
  const wB = w - r * 2
  const hB = h - r * 2
  const sv = [Math.cos(angle), Math.sin(angle)]
  for (let y1 = 0; y1 < h; y1++) {
    for (let x1 = 0; x1 < w; x1++) {
      const x = x1 < r ? x1 - r : x1 >= w - r ? x1 - r - wB : 0
      const y = y1 < r ? y1 - r : y1 >= h - r ? y1 - r - hB : 0
      const dSq = x * x + y * y
      if (dSq > r1Sq || dSq < rBSq) continue
      const dist = Math.sqrt(dSq)
      if (dist === 0) continue
      const fromSide = r - dist
      const op =
        dSq < rSq ? 1 : 1 - (dist - Math.sqrt(rSq)) / (Math.sqrt(r1Sq) - Math.sqrt(rSq))
      if (op <= 0) continue
      const cos = x / dist
      const sin = -y / dist
      const dot = balanced ? 1 : Math.abs(cos * sv[0] + sin * sv[1])
      const edge = Math.sqrt(Math.max(0, 1 - (1 - fromSide) ** 2))
      const coeff = dot * edge
      const col = (255 * coeff) | 0
      const alpha = (col * coeff * op) | 0
      const idx = (y1 * w + x1) * 4
      d[idx] = col
      d[idx + 1] = col
      d[idx + 2] = col
      d[idx + 3] = alpha
    }
  }
  ctx.putImageData(img, 0, 0)
  return c.toDataURL()
}

function buildFilter(
  id: string,
  w: number,
  h: number,
  radius: number,
  cfg: LiquidGlassConfig,
): SVGFilterElement {
  const bezel = Math.min(cfg.bezelWidth, radius - 1, Math.min(w, h) / 2 - 1)
  const profile = calcRefractionProfile(cfg.glassThickness, bezel, cfg.ior, 128)
  const maxDisp = Math.max(...Array.from(profile, Math.abs)) || 1
  const dispUrl = generateDisplacementMap(w, h, radius, bezel, profile, maxDisp)
  const specUrl = generateSpecularMap(w, h, radius, bezel * 2.5, !!cfg.balancedSpecular)
  const scale = maxDisp * cfg.scaleRatio
  const pad = cfg.balancedSpecular ? 0.36 : 0
  const fx = Math.round(-w * pad)
  const fy = Math.round(-h * pad)
  const fw = Math.round(w * (1 + pad * 2))
  const fh = Math.round(h * (1 + pad * 2))

  const filter = svgEl('filter', {
    id,
    x: fx,
    y: fy,
    width: fw,
    height: fh,
    filterUnits: 'userSpaceOnUse',
    primitiveUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
  })
  const blur = svgEl('feGaussianBlur', {
    in: 'SourceGraphic',
    stdDeviation: cfg.blur,
    edgeMode: 'duplicate',
    result: 'blurred',
  })
  const dispImg = svgEl('feImage', {
    href: dispUrl,
    x: 0,
    y: 0,
    width: w,
    height: h,
    result: 'disp_map',
  })
  const dispMap = svgEl('feDisplacementMap', {
    in: 'blurred',
    in2: 'disp_map',
    scale,
    xChannelSelector: 'R',
    yChannelSelector: 'G',
    result: 'displaced',
  })
  // With no specular highlight, output the refracted backdrop directly.
  // Blending the greyscale specular mask here would tint the bezel grey.
  if (cfg.specularOpacity <= 0) {
    filter.append(blur, dispImg, dispMap)
    return filter
  }
  const sat = svgEl('feColorMatrix', {
    in: 'displaced',
    type: 'saturate',
    values: cfg.specularSat,
    result: 'displaced_sat',
  })
  const spec = svgEl('feImage', {
    href: specUrl,
    x: 0,
    y: 0,
    width: w,
    height: h,
    result: 'spec_layer',
  })
  const comp = svgEl('feComposite', {
    in: 'displaced_sat',
    in2: 'spec_layer',
    operator: 'in',
    result: 'spec_masked',
  })
  const tr = svgEl('feComponentTransfer', { in: 'spec_layer', result: 'spec_faded' })
  tr.appendChild(svgEl('feFuncA', { type: 'linear', slope: cfg.specularOpacity }))
  const b1 = svgEl('feBlend', {
    in: 'spec_masked',
    in2: 'displaced',
    mode: 'normal',
    result: 'with_sat',
  })
  const b2 = svgEl('feBlend', { in: 'spec_faded', in2: 'with_sat', mode: 'normal' })
  filter.append(blur, dispImg, dispMap, sat, spec, comp, tr, b1, b2)
  return filter
}

/**
 * Applies live liquid glass refraction to the referenced element while
 * `enabled` is true. The filter is rebuilt on resize and removed on cleanup.
 * Pass a module-level config constant so the effect stays stable.
 */
export function useLiquidGlass(
  ref: RefObject<HTMLElement | null>,
  config: LiquidGlassConfig,
  enabled: boolean,
): void {
  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return

    const svg = svgEl('svg', { width: 0, height: 0, 'aria-hidden': 'true' })
    svg.style.cssText =
      'position:fixed;top:0;left:0;width:0;height:0;pointer-events:none;z-index:-1;'
    document.body.appendChild(svg)

    let raf = 0
    const rebuild = () => {
      raf = 0
      const w = Math.round(el.offsetWidth)
      const h = Math.round(el.offsetHeight)
      if (w < 4 || h < 4) return
      const cssR = parseFloat(getComputedStyle(el).borderTopLeftRadius || '0')
      const radius = Math.max(2, Math.min(cssR || 24, w / 2, h / 2))
      const id = 'lg-' + Math.random().toString(36).slice(2, 10)
      while (svg.firstChild) svg.removeChild(svg.firstChild)
      svg.appendChild(buildFilter(id, w, h, radius, config))
      el.style.backdropFilter = `url(#${id})`
      el.style.setProperty('-webkit-backdrop-filter', `url(#${id})`)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(rebuild)
    }

    rebuild()
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    window.addEventListener('resize', schedule)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', schedule)
      svg.remove()
      el.style.backdropFilter = ''
      el.style.setProperty('-webkit-backdrop-filter', '')
    }
  }, [ref, config, enabled])
}
