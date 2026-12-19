import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { navigateTo } from '../lib/navigation'
import { scrollToTarget } from '../lib/smooth-scroll'
import { SheenPillButton, SheenPillSurface } from './ui/sheen-pill-button'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Events', href: '#events' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
] as const

/**
 * Floating sheen-pill navbar: logo pill on the left, one pill holding all the
 * links in the centre, and the Register pill on the right.
 */
function Nav() {
  const [active, setActive] = useState<number | null>(null)
  const [scrolled, setScrolled] = useState(false)

  // Dynamic contrast: over the top of the page the pills are clear glass;
  // once the page scrolls they switch to a darker tint so the text keeps
  // strong contrast over the content below.
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 24)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [])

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

  return (
    <header className="site-nav-bar" data-scrolled={scrolled ? 'true' : undefined}>
      <div className="site-nav-row">
        {/* Logo pill */}
        <SheenPillButton
          aria-label="IT Meet 2026 home"
          width={84}
          height={50}
          className="pointer-events-auto"
          onClick={() => scrollToTarget('#top')}
        >
          <img
            src="/it-meet-white.svg"
            alt="IT Meet ’26"
            className="block h-[26px] w-auto"
          />
        </SheenPillButton>

        {/* Links: one pill holding every link, hidden below desktop */}
        <nav aria-label="Main" className="pointer-events-auto hidden lg:block">
          <SheenPillSurface width={508} height={46}>
            {links.map((link, i) => (
              <button
                key={link.href}
                type="button"
                aria-current={active === i ? 'page' : undefined}
                className={cn(
                  'flex h-[34px] cursor-pointer items-center justify-center rounded-full px-4 text-[12px] tracking-[0.1em] whitespace-nowrap uppercase transition-colors duration-200',
                  'text-white hover:text-white',
                  active === i &&
                    'bg-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_2px_rgba(0,0,0,0.12)]',
                )}
                onClick={() => scrollToTarget(link.href)}
              >
                {link.label}
              </button>
            ))}
          </SheenPillSurface>
        </nav>

        {/* Register pill */}
        <SheenPillButton
          width={130}
          height={50}
          className="pointer-events-auto"
          onClick={(e) => navigateTo('/weshieldcyber', e.currentTarget.getBoundingClientRect())}
        >
          <span className="text-[13px] uppercase tracking-[0.08em]">Register</span>
        </SheenPillButton>
      </div>
    </header>
  )
}

export default Nav
