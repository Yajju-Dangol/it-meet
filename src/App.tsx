import Nav from './components/Nav'
import About from './sections/About'
import Events from './sections/Events'
import Faq from './sections/Faq'
import Footer from './sections/Footer'
import Hero from './sections/Hero'
import Legacy from './sections/Legacy'
import Register from './sections/Register'
import Sponsors from './sections/Sponsors'

function App() {
  return (
    <div className="min-h-svh bg-ink">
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
  )
}

export default App
