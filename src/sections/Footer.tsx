import Logo from '../components/Logo'
import Mascot from '../components/Mascot'
import { socials } from '../data/socials'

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

function Footer() {
  return (
    <footer className="bg-navy/60 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-8 sm:gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
              <Mascot className="h-9 w-9" />
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/50">
              An annual, national-level IT event by Kathmandu University Computer Club.
            </p>
            <p className="mt-6 text-[13px] text-signal">#Connect. Compute. Create</p>
          </div>

          <div>
            <h2 className="text-[12px] text-white/40">Contact</h2>
            <address className="mt-4 space-y-2 text-[13px] text-white/60 not-italic">
              <p>
                Kathmandu University
                <br />
                Dhulikhel, Kavre, Nepal
              </p>
              <p>
                <a href="mailto:itmeet@ku.edu.np" className="transition-colors hover:text-white">
                  itmeet@ku.edu.np
                </a>
              </p>
              <p>
                <a href="tel:+97711415100" className="transition-colors hover:text-white">
                  +977 11 415 100
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="text-[12px] text-white/40">Follow us</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/60">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-[12px] text-white/40">Page</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/60">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12px] text-white/35 sm:mt-12">
          <p>© 2026 IT Meet · KUCC</p>
          <p>Made in Dhulikhel</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
