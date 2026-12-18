import { useEffect, useRef, useState } from 'react'
import { NAV_GLASS, useLiquidGlass } from '../lib/liquid-glass'
import { scrollToTarget } from '../lib/smooth-scroll'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Events', href: '#events' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
] as const

/**
 * Floating liquid-glass navbar: logo pill on the left, one centred links pill
 * with a refractive shell and pointer glow, and the Register pill on the right.
 */
function Nav() {
  const logoRef = useRef<HTMLAnchorElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const registerRef = useRef<HTMLAnchorElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)

  // Every pill refracts its backdrop.
  useLiquidGlass(logoRef, NAV_GLASS, true)
  useLiquidGlass(shellRef, NAV_GLASS, true)
  useLiquidGlass(registerRef, NAV_GLASS, true)

  // Scroll spy: highlight the link for the section crossing the upper page.
  useEffect(() => {
    let frame = 0
    const ids = links.map((l) => l.href.slice(1))
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.42
      let current: number | null = null
      ids.forEach((id, i) => {
        const el = document.getElementById(id)
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.top <= line && r.bottom > line) current = i
      })
      setActive(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  const setGlow = (clientX: number, clientY: number, alpha: number) => {
    const inner = innerRef.current
    if (!inner) return
    const nr = inner.getBoundingClientRect()
    inner.style.setProperty('--gx', `${clientX - nr.left + inner.scrollLeft}px`)
    inner.style.setProperty('--gy', `${clientY - nr.top}px`)
    inner.style.setProperty('--ga', String(alpha))
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    setGlow(e.clientX, e.clientY, 0.22)
  }

  const onPointerLeave = () => {
    innerRef.current?.style.setProperty('--ga', '0')
  }

  const onItemClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    scrollToTarget(href)
  }

  return (
    <header className="site-nav-bar">
      <div className="site-nav-row">
        {/* Logo pill */}
        <a
          ref={logoRef}
          href="#top"
          aria-label="IT Meet 2026 home"
          className="site-nav-pill site-nav-logo pointer-events-auto"
          onClick={(e) => {
            e.preventDefault()
            scrollToTarget('#top')
          }}
        >
          <img src="/it-meet-white.svg" alt="IT Meet ’26" className="site-nav-logo-img" />
        </a>

        {/* Links pill: hidden below desktop, like the original bar */}
        <div ref={shellRef} className="site-nav site-nav-links pointer-events-auto hidden lg:block">
          <div
            ref={innerRef}
            className="site-nav-inner"
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
          >
            <div className="site-nav-glow" aria-hidden="true" />
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                data-active={active === i ? 'true' : undefined}
                className="site-nav-item"
                onClick={(e) => onItemClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Register pill */}
        <a
          ref={registerRef}
          href="#register"
          className="site-nav-pill site-nav-register pointer-events-auto"
          onClick={(e) => {
            e.preventDefault()
            scrollToTarget('#register')
          }}
        >
          Register
        </a>
      </div>
    </header>
  )
}

export default Nav
