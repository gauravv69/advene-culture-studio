import { PointerEvent, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { spotlight } from './spotlight'

/** A hanging lamp you can grab and swing, switched by a pull cord. */
export default function Lamp() {
  const root = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const drag = useRef<{ what: 'lamp' | 'cord'; x: number; y: number } | null>(null)
  const s = useRef({ a: 0, va: 0, r: 0, vr: 0, pull: 0, vp: 0, sway: 0, vs: 0, level: 0, on: false, dirty: true })
  s.current.on = on

  useEffect(() => {
    const el = root.current!
    const q = <T extends HTMLElement>(c: string) => el.querySelector<T>(c)!
    const lamp = q('.lamp'), wire = q('.wire'), cord = q('.cord'), glow = q<HTMLCanvasElement>('.glow')
    const light = spotlight(glow)
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const resize = () => { light.resize(); s.current.dirty = true }
    resize()
    addEventListener('resize', resize)
    let last = 0

    const tick = (time: number, ms: number) => {
      if (el.parentElement!.style.visibility === 'hidden') return
      const o = s.current, W = innerWidth, H = innerHeight, rest = H * 0.17
      const dt = Math.min(ms / 1000, 1 / 30)
      if (drag.current?.what !== 'lamp') {
        // pendulum on a slightly elastic cable
        o.va += (-(2600 / (rest + o.r)) * Math.sin(o.a) - o.va * (still ? 6 : 0.55)) * dt
        o.a += o.va * dt
        o.vr += (-90 * o.r - 6 * o.vr) * dt
        o.r += o.vr * dt
      }
      if (drag.current?.what !== 'cord') { o.vp += (-220 * o.pull - 11 * o.vp) * dt; o.pull += o.vp * dt }
      o.vs += (-45 * o.sway - 1.8 * o.vs - o.va * 6) * dt // the chain trails the lamp
      o.sway += o.vs * dt
      o.level += ((o.on ? 1 : 0) - o.level) * Math.min(1, dt * 9)
      const moving = Math.abs(o.va) + Math.abs(o.vr) / 100 + Math.abs(o.vp) / 100 + Math.abs(o.vs) > 0.003
      const lit = o.level > 0.01 && !still && time - last > 1 / 30
      if (!moving && !lit && !o.dirty && !drag.current && Math.abs((o.on ? 1 : 0) - o.level) < 0.01) return
      last = time
      o.dirty = false
      const len = rest + o.r
      const x = Math.sin(o.a) * len, y = Math.cos(o.a) * len
      const radius = Math.min(1, W / H) * 0.11 * H
      light.draw(still ? 0 : time, x / H, y / H, o.a, o.level)
      wire.style.transform = `rotate(${-o.a}rad) scaleY(${(len - radius * 0.95) / 100})` // stops at the top cap
      lamp.style.setProperty('--r', `${radius}px`)
      lamp.style.transform = `translate(${x}px,${y}px) rotate(${-o.a}rad)`
      // the cord hangs from the tip of the side arm (150, -80 in the drawing)
      const cx = x + radius * (1.5 * Math.cos(o.a) - 0.8 * Math.sin(o.a))
      const cy = y - radius * (1.5 * Math.sin(o.a) + 0.8 * Math.cos(o.a))
      cord.style.height = `${radius * 0.85 + o.pull}px`
      cord.style.transform = `translate(${cx}px,${cy}px) rotate(${o.sway}rad)`
      const poolX = x + (H * 0.845 - y) * Math.tan(o.a)
      el.parentElement!.style.setProperty('--hit', Math.max(0, 1 - Math.abs(poolX) / (W * 0.45)).toFixed(3))
    }
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); removeEventListener('resize', resize) }
  }, [])

  const down = (what: 'lamp' | 'cord') => (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { what, x: e.clientX, y: e.clientY }
  }
  const move = (e: PointerEvent) => {
    const d = drag.current, o = s.current
    if (!d) return
    o.dirty = true
    if (d.what === 'cord') { o.pull = Math.max(0, Math.min(110, e.clientY - d.y)); return }
    const rest = innerHeight * 0.17, dx = e.clientX - innerWidth / 2, dy = Math.max(30, e.clientY)
    const a = Math.max(-1, Math.min(1, Math.atan2(dx, dy)))
    o.va = (a - o.a) * 12
    o.a = a
    o.r = Math.max(-rest * 0.4, Math.min(innerHeight * 0.25, Math.hypot(dx, dy) - rest))
    o.vr = 0
  }
  const up = () => {
    if (drag.current?.what === 'cord' && s.current.pull > 35) setOn((v) => !v)
    drag.current = null
    s.current.dirty = true
  }

  return (
    <div ref={root} className={`rig ${on ? 'on' : ''}`}>
      <canvas className="glow" aria-hidden="true" />
      <div className="wire" aria-hidden="true" />
      <div className="lamp" role="img" aria-label="Hanging lamp. Drag to swing it." onPointerDown={down('lamp')} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <svg viewBox="-170 -130 340 170" aria-hidden="true">
          <defs>
            <linearGradient id="metal" x1="0" x2="1">
              <stop offset="0" stopColor="#0b0b0d" /><stop offset=".3" stopColor="#55555e" /><stop offset=".45" stopColor="#26262c" /><stop offset="1" stopColor="#08080a" />
            </linearGradient>
            <linearGradient id="chrome" x1="0" x2="1">
              <stop offset="0" stopColor="#55555c" /><stop offset=".3" stopColor="#fff" /><stop offset=".65" stopColor="#77777f" /><stop offset="1" stopColor="#c9c9cf" />
            </linearGradient>
          </defs>
          {/* side arm that carries the pull cord, clear of the light */}
          <path d="M18 -86 C70 -104 135 -106 150 -80" fill="none" stroke="url(#chrome)" strokeWidth="5" strokeLinecap="round" />
          <circle cx="150" cy="-80" r="6" fill="url(#chrome)" />
          <ellipse className="dark" rx="100" ry="23" fill="#101013" />
          <path d="M-103 0 C-103 -50 -66 -74 -26 -76 H26 C66 -74 103 -50 103 0 A103 24 0 0 0 -103 0Z" fill="url(#metal)" stroke="#ffffff30" />
          <rect x="-24" y="-96" width="48" height="22" rx="7" fill="url(#metal)" stroke="#ffffff30" />
          <rect x="-28" y="-78" width="56" height="6" rx="3" fill="url(#chrome)" />
          <ellipse rx="101.5" ry="23.5" fill="none" stroke="url(#chrome)" strokeWidth="4" />
        </svg>
      </div>
      <div className="cord">
        <button aria-pressed={on} aria-label="Pull the cord to switch the light" onPointerDown={down('cord')} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          onClick={(e) => { if (e.detail === 0) setOn((v) => !v) }}>A</button>
        {!on && <small>Pull the cord</small>}
      </div>
    </div>
  )
}
