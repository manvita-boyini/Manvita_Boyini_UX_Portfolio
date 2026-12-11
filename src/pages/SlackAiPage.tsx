import type { MouseEvent, ReactNode } from 'react'
import slackAi from '../assets/images/slack4.mp4'
import process from '../assets/images/slackai/process.png'
import principles from '../assets/images/slackai/principles.png'
import blackmirror from '../assets/images/slackai/blackmirror.png'
import futurescone from '../assets/images/slackai/futurescone.png'
import affinity from '../assets/images/slackai/affinity.png'
import alert1 from '../assets/images/slackai/alert1.png'
import alert2 from '../assets/images/slackai/alert2.png'
import report from '../assets/images/slackai/report.png'
import flagged from '../assets/images/slackai/flagged.png'
import chat from '../assets/images/slackai/chat.png'
import summaries from '../assets/images/slackai/summaries.png'
import transparency from '../assets/images/slackai/transparency.png'
import './ClearPathPage.css'
// Reuses the cp- styles from ClearPathPage.css so all case studies share one layout.
type Item = [string, string]
const toc = [
  ['overview', 'Overview'], ['process', 'Process'], ['research', 'Research'], ['validation', 'Validation'],
  ['concepts', 'Concepts'], ['impact', 'Impact'], ['reflection', 'Reflection'],
]
const Img = ({ src, alt }: { src: string; alt: string }) => (
  <img className="cp-img" src={src} alt={alt} loading="lazy" />
)
const Trio = ({ items, cols }: { items: Item[]; cols?: number }) => (
  <div className="cp-trio" style={cols ? { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` } : undefined}>
    {items.map(([h, p]) => (
      <div className="cp-mi" key={h}><h4>{h}</h4><p>{p}</p></div>
    ))}
  </div>
)
const More = ({ children }: { children: ReactNode }) => (
  <p className="cp-l">{children}</p>
)
export default function SlackAiPage() {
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
        <span><a href="#projects" onClick={toHome}>Projects</a> / <b>Safety in Slack AI</b></span>
        <span>Manvita Boyini</span>
      </div>
      <header className="cp-hero">
        <span className="cp-chip">Sponsored by Salesforce · AI · Speculative design</span>
        <h1>Designing privacy and trust into Slack AI for students</h1>
        <div className="cp-meta">
          <div><span>Team</span>8-person team</div>
          <div><span>Timeline</span>6 weeks</div>
          <div><span>Sponsor</span>Salesforce</div>
          <div><span>My role</span>UX designer,<br />UX researcher</div>
        </div>
        <video className="cp-video" src={slackAi} aria-label="Slack AI privacy concepts" autoPlay muted loop playsInline preload="metadata" style={{ marginTop: 36, borderRadius: 0 }} />
      </header>
      <div className="cp-lay">
        <nav className="cp-toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} onClick={jump(id)}>{label}</a>)}
        </nav>
        <main className="cp-main">
          <section className="cp-sec" id="overview" style={{ paddingTop: 8 }}>
            <p className="cp-eb">Overview</p>
            <h2>How can Slack AI prioritize trust, privacy, and control for students?</h2>
            <p className="cp-l">Schools are rapidly adopting AI tools, but students often lack clarity on how their personal data is collected, stored, and used. Many institutions also lack clear guidelines for responsible AI use.</p>
            <p className="cp-l">Using Salesforce's principles of safety, transparency, and relevance, we explored potential privacy risks through speculative design and developed concepts that give students greater visibility and control over their data.</p>
            <div className="cp-call">Impact: Selected for presentation to Salesforce as a reference for future exploration, receiving positive feedback from design leadership for its forward-thinking approach.</div>
            <h3>Why Slack?</h3>
            <Trio items={[
              ['A gap in the portfolio', 'Most Salesforce products serve working professionals, leaving students underserved.'],
              ['Already used by students', 'Slack is active in schools, so AI features reach students without them understanding the data trade-offs.'],
              ['A chance to lead', 'Clear privacy defaults and intuitive controls could build trust with an overlooked group.'],
            ]} />
            <More>Students often interact with AI-powered features without fully understanding how their personal data is collected, stored, or used. By designing transparent, ethical systems, Salesforce can protect sensitive student information, build trust, and position itself as a proactive leader in safeguarding young users' digital experiences.</More>
          </section>
          <section className="cp-sec" id="process">
            <p className="cp-eb">Process</p>
            <h2>Four phases: Explore, Speculate, Ideate, Prototype.</h2>
            <p className="cp-l">We didn't have access to Slack AI yet, so we used speculative methods to anticipate problems before they happened.</p>
            <Trio cols={2} items={[
              ['Explore', 'Analyzed AI and data privacy trends in educational tools.'],
              ['Speculate', '“Black Mirror” brainstorming of worst-case futures.'],
              ['Ideate', 'Turned scenarios into speculative concepts and paper prototypes.'],
              ['Prototype', 'Wizard of Oz testing with students, then refined concepts.'],
            ]} />
            <Img src={process} alt="Design process diagram" />
          </section>
          <section className="cp-sec" id="research">
            <p className="cp-eb">Research</p>
            <h2>AI in education is growing fast, and privacy is the shared concern.</h2>
            <p className="cp-l">We looked at how communication tools in education use AI, and what we found:</p>
            <Trio items={[
              ['Meetings', 'AI most commonly summarizes meetings and transcribes conversations.'],
              ['Chatbots', 'Schools use AI chatbots for routine student queries.'],
              ['Grading', 'Some tools automate grading and speed up feedback.'],
              ['Monitoring', 'Some platforms explore AI to monitor student engagement.'],
              ['Compliance', 'All follow GDPR and CCPA privacy guidelines.'],
            ]} />
            <p className="cp-l">Then we looked into how Salesforce goes about integrating AI into its products.</p>
            <Img src={principles} alt="Salesforce Trusted AI Principles" />
            <h3>Black Mirror brainstorming exposed risks early.</h3>
            <p className="cp-l">We explored worst-case scenarios to understand how Slack AI could impact students, identifying risks such as biased feedback, over-reliance on AI, and data privacy concerns.</p>
            <More>We mapped these scenarios using a futures cone to explore possible, plausible, and probable outcomes, helping us identify potential risks and opportunities to address them early.</More>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
              <Img src={blackmirror} alt="Black Mirror brainstorming scenarios" />
              <Img src={futurescone} alt="Futures cone diagram" />
            </div>
          </section>
          <section className="cp-sec" id="validation">
            <p className="cp-eb">Validation</p>
            <h2>Wizard of Oz testing showed which fears students actually had.</h2>
            <p className="cp-l">Without Slack AI access, we used paper prototypes to simulate our risk scenarios with students who use Slack for coursework discussions.</p>
            <p className="cp-l">We clustered their feedback with affinity mapping and focused on the concerns that came up most often and felt most important.</p>
            <Img src={affinity} alt="Affinity map conclusions: seven student concerns" />
          </section>
          <section className="cp-sec" id="concepts">
            <p className="cp-eb">Final concepts</p>
            <h2>Three concepts that give students context and control.</h2>
            <h3>Concept 1: In-line privacy alerts</h3>
            <p className="cp-l">Gently flags messages that may contain personal or sensitive information, like health details or identifiers, before they're shared. It supports Salesforce's Responsible AI principles without interrupting the conversation.</p>
            <p className="cp-l">Students create their own alerts by setting keyword triggers for their projects. Because they set them up, they're more likely to engage.</p>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
              <Img src={alert1} alt="Privacy alert shown above the message composer" />
              <Img src={alert2} alt="Menu for enabling alerts and creating custom alerts" />
            </div>
            <h3>Concept 2: Transparency in AI's bias moderation</h3>
            <p className="cp-l">AI doesn't always grasp context, cultural nuance, or language variation, so it can flag content that isn't truly sensitive. This concept explains why something was flagged, which sets realistic expectations and builds trust in line with Salesforce's Transparent AI principle.</p>
            <More>Example: if two students discuss the history of US colonialism, the AI might mark it “sensitive” without understanding the context. Users can see why their comment was flagged.</More>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
              <Img src={flagged} alt="Dialog explaining why a message was flagged" />
              <Img src={report} alt="Dialog for reporting a wrong flag" />
            </div>
            <h3>Concept 3: Misinterpretation</h3>
            <Img src={chat} alt="Class chat where a student and professor tease each other" />
            <div className="cp-call">A student and professor were teasing each other in a class chat. An AI summarized it as the professor feeling hurt and the student responding dismissively.<small>A real example from one of our Slack channels.</small></div>
            <p className="cp-l">AI can easily misread tone and intent. We let users set a channel engagement style, such as relaxed, so summaries keep nuance, context, and humor. A relaxed setting changed the summary to match the playful exchange.</p>
            <p className="cp-l">We also proposed an alert that explains AI's limits with sarcasm and context, to reduce misunderstandings.</p>
            <div className="cp-g" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
              <Img src={summaries} alt="AI summary without context compared with a summary using a relaxed tone" />
              <Img src={transparency} alt="AI Transparency alert explaining limits with sarcasm and context" />
            </div>
            <h3>Future scope</h3>
            <Trio items={[
              ['Make tone flexible', 'Preset tones may feel too rigid. Users might avoid “professional” to keep flexibility, and presets can miss group nuance.'],
              ['Add the educator view', 'Instructors using AI to monitor progress could affect grades, so transparency with students is essential.'],
            ]} />
          </section>
          <section className="cp-sec" id="impact">
            <p className="cp-eb">Project impact</p>
            <h2>Shared with Salesforce, and echoed in a live product.</h2>
            <Trio items={[
              ['Selected as a reference', "Our project leads and Salesforce's design leadership responded positively, praising how the team handled a highly speculative brief."],
              ['A parallel in Figma', 'Figma Slides lets users set the tone of AI-generated content with a dial. It validated our direction that context improves AI output.'],
            ]} />
            <More>These ideas haven't been added to Slack AI's roadmap. Still, seeing a similar approach in a live product underscored how important context is in shaping accurate, nuanced AI behavior.</More>
          </section>
          <section className="cp-sec" id="reflection">
            <p className="cp-eb">Reflection</p>
            <h2>What I learned</h2>
            <Trio items={[
              ['Designing for trust means designing for uncertainty', "Trust isn't about perfect accuracy. It's about helping users understand how and why AI works, so we made its reasoning visible."],
              ['Balance transparency and cognitive load', 'I used progressive disclosure: clarity when needed, a calm interface otherwise.'],
              ['Context makes AI feel human', 'Small cues like tone, intent, and conversation style make AI outputs more trustworthy.'],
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
