import { useEffect, useState } from 'react'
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

function Footer() {
  // Bright is the primary theme: <html class="bright"> ships in index.html, so
  // the page paints blue before React mounts and the toggle switches to dark.
  const [bright, setBright] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('bright', bright)
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (meta) meta.content = bright ? '#499ad6' : '#080a0c'
    return () => {
      root.classList.remove('bright')
    }
  }, [bright])

  return (
    <HalftoneWordmarkFooter
      wordmark="IT MEET"
      label="Organized by KUCC"
      meta="IT Meet · © 2026 · Dhulikhel, Kavre, Nepal"
      brandImage="/animation-mascot.svg"
      brandImageAlt="IT Meet ’26 penguin mascot"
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
      fontFamily="'Archivo Black', 'Arial Black', sans-serif"
      fontWeight={400}
      monoFamily="'Archivo Black', 'Arial Black', sans-serif"
      height="clamp(460px, 62vw, 640px)"
      themeToggle
      bright={bright}
      onBrightChange={setBright}
    />
  )
}

export default Footer
