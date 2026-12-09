import type { Project } from '../data/projects'
import Button from './Button'
import './ProjectCard.css'

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <div className={p.flip ? 'project flip' : 'project'}>
      <div className="meta">
        <div className="tag">{p.tag}</div>
        <h3>{p.title}</h3>
        <div className="role">{p.role}</div>
        <p>{p.description}</p>
        <Button href={p.href}>{p.ctaLabel}</Button>
      </div>
      {p.image && /\.mp4(\?|$)/.test(p.image.src) ? (
        <video className="shot" aria-label={p.image.alt} src={p.image.src} width={p.image.width} height={p.image.height} autoPlay muted loop playsInline preload="metadata" />
      ) : p.image ? (
        <img className="shot" alt={p.image.alt} src={p.image.src} width={p.image.width} height={p.image.height} loading="lazy" />
      ) : (
        <div className="ph">Project image / mockup</div>
      )}
    </div>
  )
}
