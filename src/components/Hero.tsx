import portrait from '../assets/images/portrait.webp'
import Button from './Button'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="label">Safety in AI · Generative AI · Accessibility · EdTech · Gamification · Onboarding</div>
      <h1>Manvita Boyini is a Product Designer creating accessible, safe and trustworthy AI and EdTech experiences</h1>
      <div className="about" id="about">
        <img className="portrait" alt="Portrait of Manvita Boyini" src={portrait} width={560} height={560} />
        <div>
          <div className="label">About</div>
          <p>
            I’m a product designer based in Houston who enjoys turning complex user problems into logical, inclusive
            solutions. My process involves breaking down issues into actionable tasks, so every decision ties back to a
            clear user need and a measurable result.
          </p>
          <div className="cta">
            <Button href="#projects">View projects</Button>
            <Button href="#philosophy">Design philosophy</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
