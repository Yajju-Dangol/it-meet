import { useEffect, useRef, useState } from 'react'
import HalftoneWordmarkFooter from '../components/ui/halftone-wordmark-footer'

const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/KUITMEET/' },
  { label: 'Instagram', href: 'https://www.instagram.com/kuitmeet/' },
  { label: 'X', href: 'https://twitter.com/kuitmeet' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/kuitmeet/' },
] as const

const pages = [
  { label: 'About', href: '#about' },
  { label: 'Legacy', href: '#legacy' },
  { label: 'Events', href: '#events' },
  { label: 'Sponsors', href: '#sponsors' },
  { label: 'FAQ', href: '#faq' },
] as const

// Auto theme from the device preference is disabled for now. The site starts in
// light (bright) mode. Set this to true to follow the device theme again.
const FOLLOW_DEVICE_THEME = false

function Footer() {
  // Reads the theme already on <html>. The page starts in light (bright) mode.
  const [bright, setBright] = useState(() =>
    typeof document === 'undefined' ? true : document.documentElement.classList.contains('bright'),
  )
  // While following the device theme, stop once the footer toggle is used.
  const touched = useRef(false)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('bright', bright)
    root.dataset.theme = bright ? 'light' : 'dark'
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (meta) meta.content = bright ? '#499ad6' : '#080a0c'
  }, [bright])

  useEffect(() => {
    if (!FOLLOW_DEVICE_THEME) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      if (!touched.current) setBright(!e.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const onToggle = (next: boolean) => {
    touched.current = true
    setBright(next)
  }

  return (
    <HalftoneWordmarkFooter
      wordmark="IT MEET"
      label="IT Meet · KUCC"
      meta="© 2026 · Dhulikhel, Kavre, Nepal"
      columns={[
        { title: 'Page', links: [...pages] },
        { title: 'Follow', links: [...socials] },
        {
          title: 'Contact',
          links: [
            { label: 'itmeet@ku.edu.np', href: 'mailto:itmeet@ku.edu.np' },
            { label: '#Connect. Compute. Create' },
          ],
        },
      ]}
      preset="night"
      palette={{ background: 'transparent', ink: '#ffffff', warm: '#24e077' }}
      fontFamily="'Lexend', Arial, sans-serif"
      fontWeight={700}
      monoFamily="'Lexend', Arial, sans-serif"
      height="clamp(460px, 62vw, 640px)"
      themeToggle
      bright={bright}
      onBrightChange={onToggle}
    />
  )
}

export default Footer
