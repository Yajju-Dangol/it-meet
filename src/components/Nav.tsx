import { useState } from 'react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Events', href: '#events' },
  { label: 'Merch', href: '#merch' },
  { label: 'Location', href: '#location' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[var(--hero-bg)]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="shrink-0" aria-label="IT Meet 2026, back to top">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 text-[13px] text-white/55 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#register"
            className="rounded-sm bg-signal px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 text-white lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute inset-x-0 top-0 h-0.5 bg-current transition ${open ? 'translate-y-1.5 rotate-45' : ''}`}
              />
              <span
                className={`absolute inset-x-0 top-1.5 h-0.5 bg-current transition ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`absolute inset-x-0 top-3 h-0.5 bg-current transition ${open ? '-translate-y-1.5 -rotate-45' : ''}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="border-t border-white/10 bg-[var(--hero-bg)] px-5 pb-5 lg:hidden">
          <ul className="grid grid-cols-2 gap-x-6 text-[14px] text-white/65">
            {links.map((link) => (
              <li key={link.href} className="border-b border-white/10">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Nav
