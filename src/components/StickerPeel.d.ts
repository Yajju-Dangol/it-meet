import type { CSSProperties } from 'react'

export type StickerFinish = 'gloss' | 'matte' | 'holo'
export type StickerInitialPosition = 'center' | { x: number; y: number }

export type StickerPeelProps = {
  imageSrc: string
  width?: number
  rotate?: number
  peelDirection?: number
  peelBackHoverPct?: number
  peelBackActivePct?: number
  curlRadius?: number
  finish?: StickerFinish
  backColor?: string
  lightingIntensity?: number
  shadowIntensity?: number
  followPointer?: boolean
  draggable?: boolean
  swing?: number
  friction?: number
  bounce?: number
  intro?: boolean
  initialPosition?: StickerInitialPosition
  onDragStart?: () => void
  onDragEnd?: () => void
  onTap?: () => void
  dpr?: number
  className?: string
  style?: CSSProperties
}

declare const StickerPeel: (props: StickerPeelProps) => import('react').ReactElement | null
export default StickerPeel
