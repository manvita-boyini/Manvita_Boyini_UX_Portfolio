import { useEffect, useState } from 'react'
import { initParallax } from './parallax'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import DesignPhilosophy from './components/DesignPhilosophy'
import ClosingBand from './components/ClosingBand'
import Footer from './components/Footer'
import ClearPathPage from './pages/ClearPathPage'
import BrewContentPage from './pages/BrewContentPage'
import SlackAiPage from './pages/SlackAiPage'
import ScribblePetPage from './pages/ScribblePetPage'

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash)
  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash)
      if (window.location.hash.startsWith('#/')) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const onClearPath = route === '#/projects/clearpath'
  const onBrew = route === '#/projects/ai-marketing-tool'
  const onSlack = route === '#/projects/safety-in-slack-ai'
  const onScribble = route === '#/projects/scribble-pet'
  useEffect(() => (onClearPath || onBrew || onSlack || onScribble ? undefined : initParallax()), [onClearPath, onBrew, onSlack, onScribble])
  if (onClearPath) return <ClearPathPage />
  if (onBrew) return <BrewContentPage />
  if (onSlack) return <SlackAiPage />
  if (onScribble) return <ScribblePetPage />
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
