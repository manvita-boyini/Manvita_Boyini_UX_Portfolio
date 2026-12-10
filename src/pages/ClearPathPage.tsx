import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import hero from '../assets/images/clearpath/42f32fd5.png'
import problem from '../assets/images/clearpath/432bb374.png'
import process from '../assets/images/clearpath/18556fb1.png'
import int1a from '../assets/images/clearpath/int1a.jpg'
import int1b from '../assets/images/clearpath/int1b.jpg'
import int1c from '../assets/images/clearpath/int1c.jpg'
import int1d from '../assets/images/clearpath/int1d.jpg'
import int2 from '../assets/images/clearpath/4849617f.png'
import int3 from '../assets/images/clearpath/e8884f40.jpg'
import aff1 from '../assets/images/clearpath/34299ffc.png'
import aff2 from '../assets/images/clearpath/e6513d6f.png'
import aff3 from '../assets/images/clearpath/c18a737a.png'
import needs from '../assets/images/clearpath/777933c8.png'
import c1 from '../assets/images/clearpath/cfc382dd.png'
import c2 from '../assets/images/clearpath/26e452ae.png'
import c3 from '../assets/images/clearpath/95920015.png'
import palette from '../assets/images/clearpath/b873085d.png'
import ui from '../assets/images/clearpath/fbcbc488.png'
import themes from '../assets/images/clearpath/d6a89831.png'
import home from '../assets/images/clearpath/56ce39c5.png'
import arGif from '../assets/images/clearpath/01691df8.gif'
import onb from '../assets/images/clearpath/1f6cca07.gif'
import sched from '../assets/images/clearpath/ebd861b1.gif'
import notes from '../assets/images/clearpath/f4fecc27.png'
import toggle from '../assets/images/clearpath/f8fb6995.png'
import alt from '../assets/images/clearpath/dc1d7e3e.png'
import testvid from '../assets/images/clearpath/fe588552.mp4'
import './ClearPathPage.css'

type Item = [string, string]
const toc = [
  ['overview', 'Overview'], ['solution', 'Solution'], ['flows', 'Core flows'], ['research', 'Research'],
  ['concepts', 'Concepts'], ['visual', 'Visual design'], ['testing', 'Testing'], ['reflection', 'Reflection'],
]

const Img = ({ src, alt, style, phone }: { src: string; alt: string; style?: CSSProperties; phone?: boolean }) => (
  <img className={phone ? 'cp-img cp-phone' : 'cp-img'} src={src} alt={alt} loading="lazy" style={style} />
)
const Trio = ({ items }: { items: Item[] }) => (
  <div className="cp-trio">
    {items.map(([h, p]) => (
      <div className="cp-mi" key={h}><h4>{h}</h4><p>{p}</p></div>
    ))}
  </div>
)
const More = ({ children }: { children: ReactNode }) => (
  <div className="cp-more"><p>{children}</p></div>
)

export default function ClearPathPage() {
  const toHome = (e: MouseEvent) => {
    e.preventDefault()
    window.location.hash = '#projects'
    setTimeout(() => document.getElementById('projects')?.scrollIntoView(), 50)
  }
  const jump = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="cp-pg">
      <div className="cp-top">
        <span><a href="#projects" onClick={toHome}>Projects</a> / <b>ClearPath</b></span>
        <span>Manvita Boyini</span>
      </div>

      <header className="cp-hero">
        <span className="cp-chip">Accessibility · Mobile · AR</span>
        <h1>Navigation designed to make wayfinding more accessible and inclusive</h1>
        <div className="cp-meta">
          <div><span>Collaborators</span>Falak Khurmi<br />Prangan Kashyap<br />Shreya Kohli</div>
          <div><span>Timeline</span>6 weeks</div>
          <div><span>Scope</span>Product design<br />User research</div>
          <div><span>My role</span>Concept lead,<br />interaction prototyping</div>
        </div>
        <Img src={hero} alt="ClearPath Navigation App cover" style={{ marginTop: 40 }} />
      </header>

      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How can navigation apps be more inclusive?</h2>
            <p className="cp-l">Our goal: design a navigation app for adults with Level 1 ASD that supports independence and lowers anxiety.</p>
            <Trio items={[
              ['Understand', 'Interviews with 4 users and 1 expert, plus papers and documentaries.'],
              ['Concept', 'Three ideas explored. AR navigation won.'],
              ['Test and iterate', 'Users tried the prototype. We shipped two improvements.'],
            ]} />
            <h3>Problem: maps assume everyone reads space the same way.</h3>
            <p className="cp-l">Traditional 2D maps can be difficult to understand, especially for people who struggle with spatial awareness. Unexpected route changes and missed turns can also create stress and anxiety, making independent navigation challenging.</p>
            <Img src={problem} alt="Problem statement" style={{ margin: '12px 0' }} />
            <More>ASD prevalence in the US has risen 178% since 2000. Individuals on the spectrum need a reliable, accessible way to navigate, but traditional apps fail to accommodate their needs, which hampers mobility and independence.</More>
            <h3>Opportunity: independence and consistency.</h3>
            <p className="cp-l">Two core values from our research shaped every decision.</p>
            <Trio items={[
              ['Independence', 'Empowers individuals to make independent decisions, navigate with confidence, and rely less on assistance from others.'],
              ['Consistency', 'Familiar routines create a sense of structure and predictability, helping reduce anxiety and make everyday navigation more comfortable.'],
              ['A real gap', 'Brain Power (AR) and Floreo (VR) focus on therapy and skill-building rather than helping individuals with ASD navigate real-world environments independently.'],
            ]} />
          </section>

          <section className="cp-sec" id="solution">
            <p className="cp-eb">Solution</p>
            <h2>Introducing ClearPath: an AR guide that helps you navigate town safely.</h2>
            <p className="cp-l">Instead of relying on traditional 2D maps, ClearPath uses augmented reality to provide real-time visual guidance, highlighting important landmarks, street signs, and traffic signals along the way.</p>
            <p className="cp-l">ClearPath is a mobile navigation app designed to help individuals with ASD navigate unfamiliar environments with greater confidence, independence, and ease.</p>
            <iframe className="cp-video" src="https://www.youtube-nocookie.com/embed/OuEwRlwlB58" title="ClearPath product walkthrough" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', marginTop: 28 }}>
              <Img src={home} alt="ClearPath home screen" phone /><Img src={arGif} alt="AR navigation view" phone /><Img src={notes} alt="Trip notes screen" phone />
            </div>
          </section>

          <section className="cp-sec" id="flows">
            <p className="cp-eb">Core flows</p>
            <h2>Four flows that build confidence before, during, and after a trip.</h2>
            <Img src={themes} alt="Three themes of the final design" style={{ margin: '12px 0' }} />
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(2,minmax(0,260px))', justifyContent: 'space-between', gap: '40px 20px' }}>
              {([
                [onb, 'Personalize', 'Customize sensory settings and share locations with trusted peers. A simple, minimal interface helps reduce visual clutter and prevent sensory overload.'],
                [sched, 'Plan ahead', 'Plan daily routines and upcoming trips in advance to create a sense of predictability. View important travel details for any selected date and time.'],
                [arGif, 'Navigate in AR', 'Choose routes based on footfall. Follow real-time AR guidance and access saved notes for a more familiar and comfortable journey.'],
                [notes, 'Capture moments', 'Save trip notes as text, photos, or audio to remember familiar landmarks and make future journeys easier.'],
              ] as const).map(([ph, h, p]) => (
                <div className="cp-fl" key={h}><Img src={ph} alt={h} phone /><h4>{h}</h4><p>{p}</p></div>
              ))}
            </div>
          </section>

          <section className="cp-sec" id="research">
            <p className="cp-eb">Research</p>
            <h2>We interviewed 5 people and studied what exists today.</h2>
            <p className="cp-l">We scoped to ASD Level 1: high-functioning, mobile, and living with learning disabilities. We asked about daily navigation, the apps people use, and the tricks that help.</p>
            <Img src={process} alt="Double Diamond design process" style={{ margin: '28px 0' }} />
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
              <Img src={int1a} alt="Interview with a user" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int1b} alt="Interview with a user" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int1c} alt="Interview with a user" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int1d} alt="Interview with a user" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int2} alt="Interview with a user" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
              <Img src={int3} alt="Interview with a user" style={{ aspectRatio: '16 / 10', objectFit: 'cover' }} />
            </div>
            <h3>An affinity map turned research into themes.</h3>
            <p className="cp-l">Built from primary research (users and an expert) and secondary research (papers and documentaries).</p>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
              <Img src={aff1} alt="Affinity map: spatial perception" style={{ borderRadius: 0 }} /><Img src={aff2} alt="Affinity map: social behavior" style={{ borderRadius: 0 }} /><Img src={aff3} alt="Affinity map: routines and learning" style={{ borderRadius: 0 }} /></div>
            <Img src={needs} alt="User needs diagram" style={{ margin: '28px auto', maxWidth: 660 }} />
            <h3>Market analysis: therapy tools, not travel tools.</h3>
            <Trio items={[
              ['Brain Power', 'Empowered Brain runs on AR smart glasses with real-time feedback for social skills.'],
              ['Floreo', 'VR therapy modules for social communication, daily living, and vocational skills.'],
              ['Our gap', 'Everyday navigation in the real world.'],
            ]} />
          </section>

          <section className="cp-sec" id="concepts">
            <p className="cp-eb">Concepts</p>
            <h2>Three concepts, one direction.</h2>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <div className="cp-mi"><h4>1 · Practice game</h4><p>How might we build repeatable routines that bring predictability? Practice daily tasks like cooking, laundry, and shopping. <b>Feedback:</b> use it to supplement traditional learning, not replace it.</p><Img src={c1} alt="Concept 1 storyboard" style={{ marginTop: 14 }} /></div>
              <div className="cp-mi"><h4>2 · AR navigation (chosen)</h4><p>How might we address the spatial challenges of ASD? Audio and visual cues adapt to the scenario in small chunks. <b>Feedback:</b> busy places can overload senses, so settings must be adjustable.</p><Img src={c2} alt="Concept 2 storyboard" style={{ marginTop: 14 }} /></div>
              <div className="cp-mi"><h4>3 · Trip journal</h4><p>How might we use visual cues to improve comprehension? Journal good and bad commute moments. <b>Feedback:</b> it helps recall routes. It became Trip Notes.</p><Img src={c3} alt="Concept 3 storyboard" style={{ marginTop: 14 }} /></div>
            </div>
            <h3>Why AR navigation?</h3>
            <Trio items={[
              ['Simpler to use', 'A more direct way to interact than a game or VR.'],
              ['Stays connected', "It doesn't isolate users from the world around them."],
              ['Adapts to context', 'Cues change with the scenario, in small chunks.'],
            ]} />
          </section>

          <section className="cp-sec" id="visual">
            <p className="cp-eb">Visual design</p>
            <h2>Soft, calm, dark colors help users focus for longer.</h2>
            <p className="cp-l">Research by GA Architects found calm, dark interiors help people with autism concentrate. We applied it to the app's palette.</p>
            <Trio items={[
              ['Calm palette', 'Soft, dark tones create a focused, soothing space.'],
              ['4.5:1+ contrast', 'Color sensitivity can trigger anxiety, so all text meets this ratio.'],
              ['Glassmorphism', 'A light, soft style during navigation reduces visual strain.'],
            ]} />
            <Img src={palette} alt="Color palette and type" style={{ margin: '28px 0' }} />
            <Img src={ui} alt="Design principles" style={{ margin: '28px 0' }} />
          </section>

          <section className="cp-sec" id="testing">
            <p className="cp-eb">Testing</p>
            <h2>Users tried it, and told us what to fix.</h2>
            <p className="cp-l">First-time users tested the prototype. We acted on two pieces of feedback.</p>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(2,minmax(0,260px))', justifyContent: 'space-between', gap: '40px 20px' }}>
              <div className="cp-fl"><Img src={alt} alt="Alternate routes screen" phone /><h4>Insight 1: users want options.</h4><p>We added alternate routes so users can choose how to reach a destination.</p></div>
              <div className="cp-fl"><Img src={toggle} alt="Toggle view screen" phone /><h4>Insight 2: buildings are distracting.</h4><p>A toggle view defocuses surroundings with monotone overlays, so users can focus on the task at hand.</p></div>
            </div>
            <h3>Watch users try it for the first time.</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 32, marginTop: 28 }}>
              <video className="cp-video" src={testvid} aria-label="Users trying ClearPath for the first time" controls playsInline preload="metadata" style={{ maxWidth: 360, aspectRatio: '506 / 888', margin: 0, flex: '0 0 auto', width: '100%' }} />
              <div className="cp-call" style={{ margin: 0, flex: "1 1 260px" }}>
                “You’re telling me, this app right here can like tell when there’s no cars and tell you to go? This is like something out of Harry Potter! Wow, this is cool!”
                <small>First-time tester</small>
              </div>
            </div>
          </section>

          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I learned</h2>
            <Trio items={[
              ['No one-size-fits-all', 'ASD is diverse and complex, so personalized accommodations are necessary.'],
              ['Phones scale', 'People are more likely to have a phone than a service dog or other aids.'],
              ['Every element matters', 'Colors and components had to convey the message without overwhelming users.'],
            ]} />
            <h3>What's next</h3>
            <Trio items={[
              ['Validate more', 'Each person on the spectrum has unique needs, so we need further testing.'],
              ['Audio-first fallback', 'Where camera-based AR is unsafe, use guided audio with environmental analysis.'],
              ['More filters', 'Include disabilities commonly diagnosed alongside autism.'],
            ]} />
          </section>
        </main>
      </div>

      <footer className="cp-foot">
        <span>© Manvita Boyini</span>
        <span style={{ display: 'flex', gap: 20 }}>
          <a href="https://www.behance.net/Manvita_Boyini" target="_blank" rel="noopener noreferrer">Behance</a>
          <a href="https://medium.com/@manvitaboyini" target="_blank" rel="noopener noreferrer">Medium</a>
          <a href="https://www.linkedin.com/in/manvita-boyini-440936213/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </span>
      </footer>
    </div>
  )
}
