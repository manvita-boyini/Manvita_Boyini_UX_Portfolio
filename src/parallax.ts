const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Eased scroll to an element, used by the in-page buttons. */
export function scrollToSection(id: string, duration = 1200) {
  const target = document.getElementById(id)
  if (!target) return
  const startY = window.scrollY
  const endY = target.getBoundingClientRect().top + startY
  if (reduced()) { window.scrollTo(0, endY); return }
  const t0 = performance.now()
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const step = (now: number) => {
    const p = Math.min((now - t0) / duration, 1)
    window.scrollTo(0, startY + (endY - startY) * ease(p))
    if (p < 1) requestAnimationFrame(step)
    else history.replaceState(null, '', `#${id}`)
  }
  requestAnimationFrame(step)
}

/** Moves [data-parallax="speed"] elements at a different rate than the page. */
export function initParallax() {
  if (reduced()) return () => {}
  let ticking = false
  const update = () => {
    ticking = false
    const vh = window.innerHeight
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || '0')
      const parent = el.parentElement!
      const r = parent.getBoundingClientRect()
      if (r.bottom < -200 || r.top > vh + 200) return
      const offset = (r.top + r.height / 2 - vh / 2) * speed
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
    })
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()
  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
}
