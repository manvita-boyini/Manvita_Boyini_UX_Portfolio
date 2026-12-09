import type { ReactNode } from 'react'

interface Props {
  href?: string
  children: ReactNode
}

/**
 * Pill button. Without an href (placeholder) it renders an inert span
 * with the same look, so nothing links to a made-up URL.
 */
export default function Button({ href, children }: Props) {
  if (!href) return <span className="btn" data-placeholder="link">{children}</span>
  const external = /^https?:\/\//.test(href)
  return (
    <a className="btn" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}
