import GlassSurface from './GlassSurface'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Events', href: '#events' },
  { label: 'Mini-Game', href: '#minigame' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
] as const

/** Shared glass settings for the floating navbar bubbles. */
const bubble = {
  height: 52,
  borderRadius: 999,
  backgroundOpacity: 0.08,
  saturation: 1.4,
  distortionScale: -140,
} as const

function Nav() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 sm:top-5">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        {/* Bubble 1: logo */}
        <GlassSurface width="auto" {...bubble} refraction={false} className="nav-glass pointer-events-auto shrink-0">
          <a
            href="#top"
            aria-label="IT Meet 2026 home"
            className="flex h-full items-center justify-center px-4 sm:px-6"
          >
            <img
              src="/it-meet-dark.svg"
              alt="IT Meet ’26"
              className="nav-logo-dark h-8 w-auto sm:h-9"
            />
            <img
              src="/it-meet-bright.svg"
              alt=""
              aria-hidden="true"
              className="nav-logo-bright h-8 w-auto sm:h-9"
            />
          </a>
        </GlassSurface>

        {/* Wrapper carries the responsive hide: GlassSurface's own CSS sets
            display on its root, which overrides Tailwind's `hidden`. */}
        <div className="hidden shrink-0 lg:block">
        <GlassSurface width={600} {...bubble} refraction={false} className="nav-glass pointer-events-auto">
          <nav
            aria-label="Sections"
            className="flex h-full items-center justify-center gap-5 px-6 font-mono text-[11px] tracking-[0.2em] text-white uppercase"
          >
            {links.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        </GlassSurface>
        </div>

        {/* Bubble 3: Register, as its own glass bubble + button */}        <GlassSurface
          width="auto"
          height={52}
          borderRadius={999}
          backgroundOpacity={0.18}
          saturation={1.6}
          distortionScale={-120}
          refraction={false}
          className="nav-glass nav-glass-register pointer-events-auto shrink-0"
        >
          <a
            href="#register"
            className="flex h-full items-center justify-center px-4 text-sm font-semibold whitespace-nowrap text-white transition hover:text-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint sm:px-6"
          >
            Register
          </a>
        </GlassSurface>
      </div>
    </header>
  )
}

export default Nav
