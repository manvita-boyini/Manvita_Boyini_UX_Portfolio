import portrait from '../assets/images/portrait.webp'
import Button from './Button'
import './Hero.css'
export default function Hero() {
  return (
    <section className="hero">
      <div className="about" id="about">
        <div className="badge" aria-label="Designer ID card for Manvita Boyini">
          <div className="badge-clip" aria-hidden="true">
            <span className="hole" />
            <span className="slot" />
            <span className="hole" />
          </div>
          <div className="badge-card">
            <div className="badge-top">
              <div className="badge-title">THE<br />DESIGNER</div>
              <div className="badge-drop">DROP : 26</div>
            </div>
            <div className="badge-sub">PRESIDENT OF COOL DESIGNERS CLUB</div>
            <img className="portrait" alt="Portrait of Manvita Boyini" src={portrait} width={560} height={560} />
            <dl className="badge-fields">
              <div><dt>Name</dt><dd>Manvita Boyini</dd></div>
              <div><dt>Occupation</dt><dd>Product Designer</dd></div>
              <div><dt>Base</dt><dd>Houston, TX</dd></div>
            </dl>
            <div className="badge-foot">
              <span>THE HOLDER OF THIS CARD DESIGNS ACCESSIBLE, SAFE &amp; TRUSTWORTHY EXPERIENCES.</span>
              <strong>UX-26</strong>
            </div>
          </div>
        </div>
        <div>
          <div className="label">Safety in AI · Generative AI · Accessibility · EdTech · Gamification · Onboarding</div>
          <h1>Manvita Boyini is a Product Designer creating accessible, safe and trustworthy AI and EdTech experiences</h1>
          <div className="label about-label">About</div>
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
