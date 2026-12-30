import { useEffect, useRef } from 'react'
import { art } from './art'
import { useScrub } from '../lib/scroll'

const ease = (v: number) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t) }

// Headline slides in from both sides, a curved ribbon of work sweeps across, then settles into a grid.
export function Motion() {
  const ref = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const shown = art.slice(0, 6)
  const draw = (p: number) => {
    progress.current = p
    const el = ref.current
    if (!el) return
    const W = innerWidth, H = innerHeight
    const [left, right] = el.querySelectorAll<HTMLElement>('.motion-word')
    const inT = 1 - ease(p / 0.25), gone = 1 - ease((p - 0.55) / 0.15)
    left.style.transform = `translateX(${-inT * W}px)`
    right.style.transform = `translateX(${inT * W}px)`
    left.style.opacity = right.style.opacity = String(gone)
    const cols = W < 700 ? 2 : 3, rows = Math.ceil(shown.length / cols)
    const maxCh = (H * 0.78 - (rows - 1) * 14) / rows
    const cw = Math.min(W * (W < 700 ? 0.42 : 0.25), 320, maxCh / 1.25), ch = cw * 1.25
    const t = (p - 0.12) / 0.5, b = ease((p - 0.62) / 0.24)
    el.querySelectorAll<HTMLElement>('.motion-card').forEach((card, i) => {
      const s = -2.6 + Math.min(1, Math.max(0, t)) * 2.6 + i * 0.26
      const mix = (from: number, to: number) => from + (to - from) * b
      const x = mix(s * W * 0.55, ((i % cols) - (cols - 1) / 2) * (cw + 14))
      const y = mix(-Math.sin(s * 1.7) * H * 0.2, (Math.floor(i / cols) - (rows - 1) / 2) * (ch + 14))
      card.style.width = `${cw}px`
      card.style.height = `${ch}px`
      card.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${mix(Math.cos(s * 1.8) * 160, 0)}px) rotateY(${mix(-s * 38, 0)}deg) rotate(${mix(-s * 9, 0)}deg)`
    })
  }
  useScrub(ref, draw)
  useEffect(() => {
    const redraw = () => draw(progress.current)
    addEventListener('resize', redraw)
    return () => removeEventListener('resize', redraw)
  })
  return (
    <section ref={ref} className="motion" aria-label="Our work in motion">
      <div className="stick">
        <h2 className="motion-word">Stories in</h2>
        <h2 className="motion-word">motion</h2>
        {shown.map((a) => /\.(mp4|webm)$/i.test(a.src)
          ? <video key={a.src} className="motion-card" src={a.src} autoPlay loop muted playsInline preload="metadata" aria-label={a.title} />
          : <img decoding="async" fetchPriority="low" key={a.src} className="motion-card" src={a.src} alt={a.title} />
        )}
      </div>
    </section>
  )
}

