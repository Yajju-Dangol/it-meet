import { Glass } from 'glisse'
import Logo from '../components/Logo'

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/KUITMEET/' },
  { label: 'Instagram', href: 'https://www.instagram.com/kuitmeet/' },
  { label: 'X', href: 'https://twitter.com/kuitmeet' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/kuitmeet/' },
] as const

const links = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Events', href: '#events' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
] as const

function Footer() {
  return (
    <footer className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <Glass
          style={{ borderRadius: 20 }}
          className="grid gap-12 p-8 sm:p-10 md:grid-cols-[1.2fr_1fr_1fr]"
        >
          <div>
            <Logo className="text-5xl" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              An annual, national-level IT event by Kathmandu University Computer Club.
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.18em] text-mint uppercase">
              #Connect. Compute. Create
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
              Contact
            </h2>
            <address className="mt-4 space-y-2 text-sm text-white/60 not-italic">
              <p>
                Kathmandu University
                <br />
                Dhulikhel, Kavre, Nepal
              </p>
              <p>
                <a href="mailto:itmeet@ku.edu.np" className="transition hover:text-mint">
                  itmeet@ku.edu.np
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
              Follow us on
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/60">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-mint"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase">
              Page
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/60">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-mint">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase md:col-span-3">
            <p>© 2026 IT Meet · KUCC</p>
            <p>Made in Dhulikhel</p>
          </div>
        </Glass>
      </div>
    </footer>
  )
}

export default Footer
