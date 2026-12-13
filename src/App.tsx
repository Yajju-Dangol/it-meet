import { useEffect, useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Nav from './components/Nav'
import AsciiDitherMedia from './components/ui/background-ascii-dither'
import { startSmoothScroll, stopSmoothScroll } from './lib/smooth-scroll'
import About from './sections/About'
import Events from './sections/Events'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Legacy from './sections/Legacy'
import Register from './sections/Register'
import Sponsors from './sections/Sponsors'

function App() {
  // The page waits behind the first-load screen, so the stickers, the folder
  // art and the background field all start once, after the loader is gone.
  const [ready, setReady] = useState(false)

  // Smooth scroll for every in-page link.
  useEffect(() => {
    startSmoothScroll()
    return () => stopSmoothScroll()
  }, [])

  // The ASCII field sits in a pointer-events-none layer behind the page, so its
  // own pointermove cursor-resolve would never fire. Forward window moves to it.
  useEffect(() => {
    if (!ready) return
    const canvas = document.querySelector<HTMLCanvasElement>('.ascii-dither-bg canvas')
    if (!canvas) return
    const forward = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const event = new PointerEvent('pointermove', {
        clientX: rect.left + e.clientX,
        clientY: rect.top + e.clientY,
        bubbles: true,
      })
      canvas.dispatchEvent(event)
    }
    const leave = () => canvas.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true }))
    window.addEventListener('pointermove', forward, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', forward)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [ready])

  return (
    <div className="relative min-h-svh">
      {/* Blue first-load screen with the running penguin and the counter. */}
      {!ready && <LoadingScreen onDone={() => setReady(true)} />}

      {ready && (
        <>
          {/* Full-page ASCII dither background: animated noise field in ascii
              mode. height fills the fixed layer; pointer-events stay none so
              the page keeps receiving clicks/scroll. Glyphs inherit soft white. */}
          <div
            className="ascii-dither-bg pointer-events-none fixed inset-0 z-0 text-white/50"
            aria-hidden="true"
            {...{ 'data-glisse-backdrop': '' }}
          >
            <AsciiDitherMedia mode="ascii" cellSize={16} cursorRadius={150} />
          </div>

          <div className="relative z-10">
            <Nav />
            <main>
              <Hero />
              <About />
              <Legacy />
              <Events />
              <Sponsors />
              <Faq />
              <Register />
            </main>
            <Footer />
          </div>
        </>
      )}
    </div>
  )
}

export default App
