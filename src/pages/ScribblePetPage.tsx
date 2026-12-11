import type { MouseEvent, ReactNode } from 'react'
import scribblePet from '../assets/images/scribble2.mp4'
import designFrame1 from '../assets/images/scribble/design-frame-1.avif'
import designFrame2 from '../assets/images/scribble/design-frame-2.avif'
import astro from '../assets/images/scribble/astro.avif'
import contextualInquiry from '../assets/images/scribble/contextual-inquiry-2.jpg'
import findScribby from '../assets/images/scribble/find-scribby.gif'
import gameFlow1 from '../assets/images/scribble/game-flow-1.avif'
import gameFlow2 from '../assets/images/scribble/game-flow-2.avif'
import game1 from '../assets/images/scribble/game-1.gif'
import game2 from '../assets/images/scribble/game-2.gif'
import game3 from '../assets/images/scribble/game-3.gif'
import wacomPen from '../assets/images/scribble/wacom-pen.avif'
import wacomTablet from '../assets/images/scribble/wacom-tablet.avif'
import scribbyDry from '../assets/images/scribble/scribby-dry.gif'
import scribbyJump from '../assets/images/scribble/scribby-jump.gif'
import './ClearPathPage.css'
// Reuses the cp- styles from ClearPathPage.css so all case studies share one layout.
type Item = [string, string]
const PROTOTYPE_URL =
  'https://www.figma.com/proto/lOdl3CPZshcwHcEKzYKPBH/Capstone?node-id=555-854&t=zr7De6tjE55KyiCL-1&scaling=scale-down&content-scaling=fixed&page-id=501%3A7&starting-point-node-id=555%3A854&show-proto-sidebar=1'
const toc = [
  ['overview', 'Overview'], ['frame', 'Design frame'], ['research', 'Research'],
  ['games', 'Three games'], ['story', 'Scribby story'], ['testing', 'User testing'], ['reflection', 'Reflection'],
]
/** trim: percent of the image width that is empty canvas on its left, pulled outside the column so artwork aligns with the text. */
const Ph = ({ label, src, maxWidth, trim }: { label: string; src: string; maxWidth?: number | string; trim?: number }) => (
  <img className="cp-img" src={src} alt={label} loading="lazy" style={{ ...(maxWidth ? { maxWidth } : {}), ...(trim ? { marginLeft: `-${trim}%` } : {}) }} />
)
const Trio = ({ items }: { items: Item[] }) => (
  <div className="cp-trio">
    {items.map(([h, p]) => (
      <div className="cp-mi" key={h}><h4>{h}</h4><p>{p}</p></div>
    ))}
  </div>
)
const Fig = ({ label, src, title, text, maxWidth }: { label: string; src: string; title: string; text: string; maxWidth?: number }) => (
  <div className="cp-fl">
    <Ph label={label} src={src} maxWidth={maxWidth} />
    <h4>{title}</h4>
    <p>{text}</p>
  </div>
)
const More = ({ children }: { children: ReactNode }) => (
  <p className="cp-l">{children}</p>
)
export default function ScribblePetPage() {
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
        <span><a href="#projects" onClick={toHome}>Projects</a> / <b>Scribble Pet</b></span>
        <span>Manvita Boyini</span>
      </div>
      <header className="cp-hero">
        <span className="cp-chip">Capstone · Game design · UX research</span>
        <h1>Scribby: learning a drawing tablet through play</h1>
        <div className="cp-meta">
          <div><span>Project</span>Individual capstone</div>
          <div><span>Timeline</span>8 months</div>
          <div><span>Scope</span>Research, game design,<br />prototyping</div>
          <div><span>My role</span>UX designer,<br />UX researcher</div>
        </div>
        <video className="cp-video" src={scribblePet} aria-label="Scribby game demo" autoPlay muted loop playsInline preload="metadata" style={{ marginTop: 36 }} />
      </header>
      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How can we stop beginners from abandoning their first drawing tablet?</h2>
            <p className="cp-l">Non-screen tablets from brands like Wacom and Huion are affordable and sturdy, which makes them a popular first purchase. But hand-eye coordination is hard, so new users end up learning the tablet instead of learning to draw. They get frustrated and quit.</p>
            <div className="cp-call">The goal: reduce the learning curve so artists moving from traditional to digital media enjoy the process and keep going.</div>
            <Trio items={[
              ['Understand', 'Contextual inquiry with 4 users across a tablet, an iPad, and paper.'],
              ['Learn from games', "Studied how Astro's Playroom and research on edugames teach through play."],
              ['Design', 'A tech demo with three games and a story, Scribby, to build muscle memory.'],
            ]} />
            <p style={{ margin: '8px 0 0' }}>
              <a className="cp-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Try the prototype →</a>
            </p>
          </section>

          <section className="cp-sec" id="frame">
            <p className="cp-eb">Design frame</p>
            <h2>Framing the design space kept me focused on the why.</h2>
            <Trio items={[
              ['Scope', 'First-time users of non-screen tablets: hobby artists who want a cost-effective start.'],
              ['Limits', 'Focused on the Wacom tablet. Enhance the experience without changing the tablet itself.'],
              ['Why it matters', 'A steep learning curve hurts satisfaction and long-term engagement.'],
            ]} />
            <div className="cp-call">How might we improve engagement by reducing the learning curve of a non-screen tablet for a first-time user?</div>
            <h3>My first frame was wrong, and feedback showed it.</h3>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
              <Fig label="Design frame 1" src={designFrame1} maxWidth={260} title="Frame 1: a resource bank" text="A software aid that gathers tutorials for overwhelmed beginners. Feedback from Prof. Colin: it missed the core pain points and pulled the project into a different space." />
              <Fig label="Design frame 2" src={designFrame2} maxWidth={260} title="Frame 2: the tablet itself" text="Users lack the skill to make art, but the real problem is understanding how the tablet works and staying motivated to learn it through repetition." />
            </div>
          </section>

          <section className="cp-sec" id="research">
            <p className="cp-eb">Research</p>
            <h2>Watching people draw revealed where the gaps are.</h2>
            <h3>Primary research: contextual inquiry</h3>
            <p className="cp-l">I watched 4 users (1 professional, 2 amateurs, 1 beginner) draw while thinking aloud, and asked about their background, skill level, and tools.</p>
            <p className="cp-l">I changed my plan after the first sessions. Most artists who started on Wacom had since moved to iPads, so each participant drew on a tablet, an iPad, and paper. That let them compare the three directly.</p>
            <Ph label="Contextual inquiry photos" src={contextualInquiry} />
            <p className="cp-cap">Contextual inquiry sessions</p>
            <h3>What I found</h3>
            <Trio items={[
              ['Pressure is hard', "Users needed several tries to get used to the pen's pressure sensitivity."],
              ['Even experts struggled', 'Long-time Photoshop users were frustrated by a non-screen tablet.'],
              ['Hand-eye coordination', 'Looking at one surface while drawing on another was vexing for beginners.'],
              ['Features go unused', "Beginners and professionals both used only part of the software's capabilities."],
              ['Slow to learn', 'About a month for the basics, close to a year to master.'],
            ]} />
            <div className="cp-call">The real barrier is motivation. Most users lost interest after a week without improvement and abandoned the skill.</div>
            <h3>Secondary research: how the tablet works</h3>
            <p className="cp-l">I used my own Wacom tablet, noted the problems I hit, and read user manuals and the r/wacom community to understand the technology.</p>
            <Trio items={[
              ['Screen mapping', 'Aligns the tablet surface with the display, so a point on the tablet matches a point on screen.'],
              ['The pen', 'An electromagnetic grid powers a battery-free pen that reports position, pressure, and tilt in real time.'],
            ]} />
            <More>Screen mapping mimics drawing on paper, gives precise absolute positioning, adjusts by software, and reduces eye strain by letting users look at the screen. The pen's pressure sensitivity varies line thickness, opacity, and texture. Customizable buttons handle actions like undo, and the lightweight, battery-free design cuts hand fatigue.</More>
            {/* Same two equal columns as the text above, so each image lines up with its text (trim is a percent of the column). Measured tablet bodies: 506/542px vs 415/582px wide, so the tablet image is 1/1.31 = 76.3% of its column to make both bodies render the same size. */}
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', alignItems: 'end' }}>
              <Ph label="How a Wacom tablet works" src={wacomTablet} maxWidth="76.3%" trim={2.8} />
              <Ph label="How a Wacom pen works" src={wacomPen} trim={2.7} />
            </div>
            <h3>Inspiration: learning through play</h3>
            <p className="cp-l">The PlayStation 5 ships with Astro's Playroom, a free game that teaches the controller's haptics and triggers through play. I imagined the same for a drawing tablet: a game that teaches the device, not drawing technique, and builds muscle memory.</p>
            <Ph label="Astro's Playroom" src={astro} />
            <Trio items={[
              ['Viola et al., 2021', 'Edugames boost motivation and cognitive skills like memory and problem-solving.'],
              ['Brett et al., 2022', 'An RPG-style game taught adult beginners musical notation through rote learning.'],
              ['Fowler, 2013', "A method that uses eye tracking to measure learning and fun in children's games."],
            ]} />
            <More>Together, these suggested that interactive games can make repetitive practice enjoyable and less intimidating, which helps new users keep exploring instead of quitting.</More>
          </section>

          <section className="cp-sec" id="games">
            <p className="cp-eb">Design</p>
            <h2>Three games, each teaching one tablet skill.</h2>
            <p className="cp-l">The games are adapted from ones people already know, so users keep their eyes on the screen instead of glancing down at the tablet. That builds muscle memory and eases the loss of hand-eye coordination.</p>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <Fig label="GIF: game idea 1" src={game1} title="1 · Know the boundaries" text="A Whac-A-Mole-style game: tap targets across the screen to learn how far the tablet reaches." />
              <Fig label="GIF: game idea 2" src={game2} title="2 · Explore pressure" text="Press to move a blob to the endpoint. Pressure sets its speed and path, and its streaks show the stroke." />
              <Fig label="GIF: game idea 3" src={game3} title="3 · Combine both" text="A Flappy Bird-style game: pressure controls height while the pen steers around obstacles." />
            </div>
            <h3>Feedback changed the game flow.</h3>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <Fig label="Game flow 1" src={gameFlow1} title="Flow 1: levels with gates" text="The game detects the device, sets difficulty from warm-up drawings, runs levels, and ends with a redraw and analysis. Feedback: blocking progress until a skill is mastered could cost motivation." />
              <Fig label="Game flow 2" src={gameFlow2} title="Flow 2: continuous play" text="I removed levels. A plotline carries users forward, they can fail as often as they like, and a final assessment points to what to replay." />
            </div>
          </section>

          <section className="cp-sec" id="story">
            <p className="cp-eb">The story</p>
            <h2>Scribby, a pet that ties the skills together.</h2>
            <p className="cp-l">The player imagines being an artist working on a project. They trace images so the game can gauge their level. Then they hear a noise, go to look, and meet Scribby. The goal: catch him, give him a bath, and dry him.</p>
            <div className="cp-g" style={{ gridTemplateColumns: '1fr' }}>
              <Fig label="Find Scribby" src={findScribby} title="Find Scribby" text="He hides around the scene. Finding him teaches how far a hand can move across the tablet, since it maps to the screen." />
              <Fig label="Scribby Jump" src={scribbyJump} title="Scribby Jump" text="He leaps from platform to platform to escape the shower. More pen pressure means a longer jump, so players learn to control it." />
              <Fig label="Scribby Dry" src={scribbyDry} title="Scribby Dry" text="Control the hairdryer with pressure. Press too hard and he runs away, so players combine both skills." />
            </div>
            <p style={{ margin: '8px 0 0' }}>
              <a className="cp-btn" href={PROTOTYPE_URL} target="_blank" rel="noopener noreferrer">Try the prototype →</a>
            </p>
          </section>

          <section className="cp-sec" id="testing">
            <p className="cp-eb">User testing</p>
            <h2>Feedback from the users</h2>
            <Trio items={[
              ['1 · Study it over time', 'A long-term observational study might help better analyze the impact of this game.'],
              ['2 · More drawing games', 'Adding more drawing-based games would help users move on to the next stage of mastering the tablet.'],
              ['3 · More detailed analytics', "The user analytics could be more detailed. Users would like to see where exactly they're going wrong and how to improve it."],
            ]} />
          </section>

          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I learned</h2>
            <Trio items={[
              ['Being OK with not knowing', 'I knew why I wanted to solve this but never how. That uncertainty was uncomfortable, and it made explaining my idea hard at first.'],
              ['Pushing past a wall', "At the end of the third semester my answer was wrong and I'd strayed too far. I avoided the project for a while, then came back."],
              ['Ideas come from anywhere', 'Watching my 8-year-old cousin respond to a math game made me dig into gamified learning, which became the answer.'],
            ]} />
            <p className="cp-l">I'm carrying this mindset into my job search: not knowing what's next is uneasy, but another opportunity is waiting.</p>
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
