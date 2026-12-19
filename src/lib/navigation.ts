export type OriginRect = {
  top: number
  left: number
  width: number
  height: number
}

export type NavigateDetail = {
  to: string
  origin: OriginRect | null
}

export const NAVIGATE_EVENT = 'app:navigate'

const toRect = (r: DOMRect | OriginRect | null | undefined): OriginRect | null =>
  r ? { top: r.top, left: r.left, width: r.width, height: r.height } : null

/** Moves to another in-app path. The optional rect starts the paper transition. */
export function navigateTo(to: string, origin?: DOMRect | OriginRect | null) {
  window.dispatchEvent(
    new CustomEvent<NavigateDetail>(NAVIGATE_EVENT, {
      detail: { to, origin: toRect(origin) },
    }),
  )
}
