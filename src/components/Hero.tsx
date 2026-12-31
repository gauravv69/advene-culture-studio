import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { brand } from '../data/site'
import { HERO } from '../lib/scroll'
import Lamp from './Lamp'

gsap.registerPlugin(ScrollTrigger)

// the letter "a" (or the nearest first vowel) across writing systems
const LETTERS = 'a A α а अ অ ਅ અ ଅ அ అ ಅ അ ا א あ ア 아 啊 อ ອ အ ა Ա ա አ ᐊ'.split(' ')

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = root.current!, cv = canvas.current!, g = cv.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const pick = () => LETTERS[Math.floor(Math.random() * LETTERS.length)]
    let rows: HTMLCanvasElement[] = [], cell = 48, last = 0

    // each row is drawn once; afterwards only single letters are repainted
    const paint = (row: HTMLCanvasElement, i: number) => {
      const c = row.getContext('2d')!
      c.clearRect(i * cell, 0, cell, cell)
      c.font = `${cell * 0.55}px sans-serif`
      c.textAlign = 'center'; c.textBaseline = 'middle'
      c.fillStyle = `rgba(245,245,242,${i % 9 === 0 ? 0.4 : 0.13})`
      c.fillText(pick(), i * cell + cell / 2, cell / 2)
    }
    const draw = () => {
      const t = still ? 0 : gsap.ticker.time
      g.clearRect(0, 0, cv.width, cv.height)
      rows.forEach((row, r) => {
        if (!still && Math.random() < 0.15) paint(row, Math.floor(Math.random() * (row.width / cell)))
        const shift = (((t * (12 + (r % 4) * 8) * (r % 2 ? 1 : -1)) % row.width) + row.width) % row.width
        g.drawImage(row, shift, r * cell)
        g.drawImage(row, shift - row.width, r * cell)
      })
    }
    const tick = (time: number) => {
      const shown = el.style.visibility !== 'hidden'
      document.documentElement.classList.toggle('on-hero', scrollY < innerHeight * HERO * 0.7)
      if (!shown || still || time - last < (innerWidth < 700 ? 1 / 20 : 1 / 30)) return
      last = time
      draw()
    }
    const resize = () => {
      cv.width = innerWidth; cv.height = innerHeight
      cell = innerWidth < 700 ? 34 : 48
      rows = Array.from({ length: Math.ceil(innerHeight / cell) }, () => {
        const row = document.createElement('canvas')
        row.width = (Math.ceil(innerWidth / cell) + 2) * cell
        row.height = cell
        for (let i = 0; i < row.width / cell; i++) paint(row, i)
        return row
      })
      draw()
    }
    resize()
    addEventListener('resize', resize)
    gsap.ticker.add(tick)

    // scroll: details lift away, then a hole opens onto the page
    const ctx = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { start: 0, end: () => innerHeight * HERO, scrub: true, invalidateOnRefresh: true } })
        .to('.hero-copy', { y: -90, autoAlpha: 0, duration: 0.4, ease: 'none' })
        .to('.rig > *', { autoAlpha: 0, duration: 0.3, ease: 'none' }, 0.1)
        .to(cv, { scale: 1.4, duration: 0.75, ease: 'power1.in' }, 0.15)
        .fromTo(el, { '--hole': '-20vmax' }, { '--hole': '100vmax', duration: 0.7, ease: 'power2.in' }, 0.25)
        .set(el, { autoAlpha: 0 }, 1)
    }, el)

    return () => { ctx.revert(); gsap.ticker.remove(tick); removeEventListener('resize', resize) }
  }, [])

  return (
    <section ref={root} className="hero" aria-label="Introduction">
      <canvas ref={canvas} className="letters" aria-hidden="true" />
      <Lamp />
      <div className="hero-copy">
        <h1>{brand.name}</h1>
        <p>{brand.tagline}</p>
      </div>
    </section>
  )
}
