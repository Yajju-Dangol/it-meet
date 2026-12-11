import Logo from './Logo'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Events', href: '#events' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
] as const

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 font-mono text-[11px] tracking-[0.16em] text-white/55 uppercase md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#register"
          className="rounded-full bg-mint px-5 py-2 text-sm font-semibold text-ink transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
        >
          Register
        </a>
      </div>
    </header>
  )
}

export default Nav
