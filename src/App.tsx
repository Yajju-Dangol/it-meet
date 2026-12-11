import { useEffect, useRef, useState } from 'react'
import Nav from './components/Nav'
import { findEvent } from './data/events'
import EventPage from './pages/EventPage'
import About from './sections/About'
import Contact from './sections/Contact'
import Events from './sections/Events'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Legacy from './sections/Legacy'
import Location from './sections/Location'
import Register from './sections/Register'
import RopeCountdown from './sections/RopeCountdown'
import Sponsors from './sections/Sponsors'
import Timeline from './sections/Timeline'

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return hash
}

function App() {
  const hash = useHashRoute()
  const slug = hash.match(/^#\/events\/([\w-]+)/)?.[1]
  const currentEvent = slug ? findEvent(slug) : undefined
  const previousHash = useRef(hash)

  // Every event has its own page, so a route change has no anchor to scroll to.
  // Move the view by hand, but let normal in-page links keep their smooth scroll.
  useEffect(() => {
    const cameFromEventPage = previousHash.current.startsWith('#/events/')
    previousHash.current = hash

    const id = hash.replace(/^#\/?/, '')
    if (hash.startsWith('#/events/') || id === 'top') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    if (!cameFromEventPage) return

    document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [hash])

  return (
    <div className="min-h-svh bg-ink">
      <Nav />
      <main>
        {currentEvent ? (
          <EventPage event={currentEvent} />
        ) : (
          <>
            <Hero />
            <RopeCountdown />
            <About />
            <Legacy />
            <Timeline />
            <Events />
            <Location />
            <Sponsors />
            <Faq />
            <Contact />
            <Register />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
