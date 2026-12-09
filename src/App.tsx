import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import DesignPhilosophy from './components/DesignPhilosophy'
import ClosingBand from './components/ClosingBand'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="wrap">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <DesignPhilosophy />
        <ClosingBand />
      </main>
      <Footer />
    </div>
  )
}
