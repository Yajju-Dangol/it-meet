import Nav from './components/Nav'
import About from './sections/About'
import Contact from './sections/Contact'
import Events from './sections/Events'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Legacy from './sections/Legacy'
import Location from './sections/Location'
import Merch from './sections/Merch'
import Register from './sections/Register'
import Sponsors from './sections/Sponsors'
import Timeline from './sections/Timeline'

function App() {
  return (
    <div className="min-h-svh">
      <Nav />
      <main>
        <Hero />
        <About />
        <Legacy />
        <Timeline />
        <Events />
        <Location />
        <Sponsors />
        <Faq />
        <Contact />
        <Register />
        <Merch />
      </main>
      <Footer />
    </div>
  )
}

export default App
