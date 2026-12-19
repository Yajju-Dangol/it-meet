import { useEffect, useState, type ComponentType } from 'react'
import { createShader } from 'glimm'
import { GlimmProvider, useGlimm } from 'glimm/react'
import LoadingScreen from './components/LoadingScreen'
import Nav from './components/Nav'
import AsciiDitherMedia from './components/ui/background-ascii-dither'
import { NAVIGATE_EVENT, type NavigateDetail } from './lib/navigation'
import { startSmoothScroll, stopSmoothScroll } from './lib/smooth-scroll'
import AcousticNight from './pages/AcousticNight'
import BloodDonation from './pages/BloodDonation'
import CareerFair from './pages/CareerFair'
import EmpowerHer from './pages/EmpowerHer'
import GamingEvents from './pages/GamingEvents'
import IdeaPitching from './pages/IdeaPitching'
import ItQuiz from './pages/ItQuiz'
import MockPlacement from './pages/MockPlacement'
import PanelDiscussion from './pages/PanelDiscussion'
import ProjectExhibition from './pages/ProjectExhibition'
import WeShieldCyber from './pages/WeShieldCyber'
import About from './sections/About'
import Events from './sections/Events'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Legacy from './sections/Legacy'
import Sponsors from './sections/Sponsors'

const EVENT_PAGES: Record<string, ComponentType> = {
  '/empowerher': EmpowerHer,
  '/ideapitching': IdeaPitching,
  '/gamingevents': GamingEvents,
  '/weshieldcyber': WeShieldCyber,
  '/projectexhibition': ProjectExhibition,
  '/paneldiscussion': PanelDiscussion,
  '/mockplacement': MockPlacement,
  '/careerfair': CareerFair,
  '/blooddonation': BloodDonation,
  '/itquiz': ItQuiz,
  '/acousticnight': AcousticNight,
}

// Site palette from index.css, in the order shown on the brand swatches:
// navy, white, mint, sky. Glimm fits the sweep gradient through these colours.
const PALETTE = ['#192e3a', '#ffffff', '#24e077', '#459ad5']

// One shared sweep for every view change: loader to landing, landing to an
// event, event back to landing, and browser back/forward. The band spans the
// full viewport edge to edge, with a gentle curve so the reveal reads like one
// frame lifting to open the next.
const SWEEP = {
  palette: PALETTE,
  direction: 'ttb',
  easing: 'easeInOutCubic',
  sweepMs: 1050,
  outroMs: 240,
  midpoint: 0.52,
  bandTight: 18,
  waveAmount: 0.3,
} as const

// The loader hands over to the landing page. The incoming view is already
// painted behind the loader, so the band leads immediately with a fast start
// (easeOutQuart) instead of the slow ease-in used between content pages. This
// removes the dead beat on phones after the counter reaches 100.
const LOADER_SWEEP = {
  ...SWEEP,
  easing: 'easeOutQuart',
  sweepMs: 950,
  bandTight: 14,
} as const

function AppInner() {
  // The page mounts and paints behind the first-load screen, so its images,
  // stickers and background field are ready the moment the loader is swept away.
  const [ready, setReady] = useState(false)
  const [path, setPath] = useState(() => window.location.pathname)
  const { sweep } = useGlimm()

  // Smooth scroll for every in-page link.
  useEffect(() => {
    startSmoothScroll()
    return () => stopSmoothScroll()
  }, [])

  // Let the first-load screen go behind the sweep instead of fading out alone.
  const onLoaded = () => {
    sweep(() => setReady(true), LOADER_SWEEP)
  }

  // In-app navigation: push the path at the sweep midpoint.
  useEffect(() => {
    const onNavigate = (event: Event) => {
      const { to } = (event as CustomEvent<NavigateDetail>).detail
      if (window.location.pathname === to) return
      sweep(
        () => {
          window.history.pushState({}, '', to)
          window.scrollTo(0, 0)
          setPath(to)
        },
        SWEEP,
      )
    }
    const onPop = () => {
      const to = window.location.pathname
      sweep(
        () => {
          window.scrollTo(0, 0)
          setPath(to)
        },
        SWEEP,
      )
    }
    window.addEventListener(NAVIGATE_EVENT, onNavigate)
    window.addEventListener('popstate', onPop)
    return () => {
      window.removeEventListener(NAVIGATE_EVENT, onNavigate)
      window.removeEventListener('popstate', onPop)
    }
  }, [sweep])

  // Restore the base title when leaving an event page.
  useEffect(() => {
    if (!EVENT_PAGES[path]) document.title = 'IT Meet 2026'
  }, [path])

  // The ASCII field sits in a pointer-events-none layer behind the page, so its
  // own pointermove cursor-resolve would never fire. Forward window moves to it.
  useEffect(() => {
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
  }, [])

  const EventPage = EVENT_PAGES[path]

  return (
    <div className="relative min-h-svh">
      {/* Blue first-load screen with the running penguin and the counter. */}
      {!ready && <LoadingScreen onDone={onLoaded} />}

      {/* Full-page ASCII dither background: animated noise field in ascii
          mode. height fills the fixed layer; pointer-events stay none so the
          page keeps receiving clicks/scroll. Glyphs inherit soft white. */}
      {/* Not marked data-glisse-backdrop: glass cards bend their own live
          backdrop in CSS, so no WebGL lens loop follows this canvas. */}
      <div
        className="ascii-dither-bg pointer-events-none fixed inset-0 z-0 text-white/20"
        aria-hidden="true"
      >
        <AsciiDitherMedia mode="ascii" cellSize={16} cursorRadius={150} />
      </div>

      {/* White paper-grain texture + soft top sheen: gives the blue field a
          premium finish. Sits above the ASCII layer, below the content. */}
      <div
        className="bg-white-texture pointer-events-none fixed inset-0 z-0 opacity-25"
        aria-hidden="true"
      />

      <div className="relative z-10">
        {EventPage ? (
          <EventPage />
        ) : (
          <>
            <Nav />
            <main>
              <Hero />
              <About />
              <Legacy />
              <Events />
              <Sponsors />
              <Faq />
            </main>
            <Footer />
          </>
        )}
      </div>

    </div>
  )
}

function App() {
  return (
    <GlimmProvider
      {...SWEEP}
      shaderFactory={(opts) => createShader({ ...opts, curve: 0.16, span: 1 })}
    >
      <AppInner />
    </GlimmProvider>
  )
}

export default App
