import { useEffect, useRef } from 'react'
import { clients, sampleClients } from '../data/site'

export function Clients({ dark: _dark }: { dark: boolean }) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragScrollLeftRef = useRef(0)
  const loop = [...clients, ...clients]

  useEffect(() => {
    const el = viewportRef.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let last = performance.now()
    const speed = 55 // px/sec

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!draggingRef.current) {
        const half = el.scrollWidth / 2
        el.scrollLeft += speed * dt
        if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current
    if (!el || e.pointerType !== 'mouse') return
    draggingRef.current = true
    dragStartXRef.current = e.clientX
    dragScrollLeftRef.current = el.scrollLeft
    el.setPointerCapture(e.pointerId)
    el.classList.add('dragging')
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current
    if (!el || !draggingRef.current) return
    const dx = e.clientX - dragStartXRef.current
    el.scrollLeft = dragScrollLeftRef.current - dx
  }

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = viewportRef.current
    if (!el || !draggingRef.current) return
    draggingRef.current = false
    el.releasePointerCapture(e.pointerId)
    el.classList.remove('dragging')
  }

  return (
    <section className="clients-marquee" aria-label="Clients">
      <div className="cm-head">
        <h2>Our clients</h2>
        {sampleClients && <small>Sample layout. Client names coming soon.</small>}
      </div>
      <div
        ref={viewportRef}
        className="cm-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="cm-track">
          {loop.map((c, i) => (
            <article key={`${c.name}-${i}`} className="cm-card">
              <div className="cm-media">
                <img src={c.image} alt={c.name} loading="lazy" draggable={false} />
              </div>
              <div className="cm-meta">
                <div className="cm-top">
                  <b>{c.name}</b>
                  <span>{c.work}</span>
                </div>
                <p>{c.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

