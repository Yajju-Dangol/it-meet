import type { CSSProperties, ReactNode, RefObject } from 'react'

export interface GlassSurfaceProps {
  children?: ReactNode
  width?: number | string
  height?: number | string
  borderRadius?: number
  borderWidth?: number
  brightness?: number
  opacity?: number
  blur?: number
  displace?: number
  backgroundOpacity?: number
  saturation?: number
  distortionScale?: number
  redOffset?: number
  greenOffset?: number
  blueOffset?: number
  xChannel?: 'R' | 'G' | 'B'
  yChannel?: 'R' | 'G' | 'B'
  mixBlendMode?: string
  refraction?: boolean
  renderer?: 'auto' | 'svg' | 'mirror' | 'webgl'
  backdrop?: RefObject<HTMLElement | null> | HTMLElement
  shape?: string
  className?: string
  style?: CSSProperties
}

declare const GlassSurface: (props: GlassSurfaceProps) => ReactNode

export default GlassSurface
