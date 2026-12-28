import { MouseEvent, ReactNode, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { HugeiconsIcon } from '@hugeicons/react'
import { InstagramIcon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { brand, services } from '../data/site'
import { scroller } from '../lib/scroll'

// Add other profiles here (Facebook, LinkedIn, YouTube...) once you have the real links.
const socials = [
  { name: 'Instagram', note: '@adveneculture', href: brand.instagram, icon: InstagramIcon },
  { name: 'WhatsApp', note: '+91 99232 00206', href: brand.whatsapp, icon: WhatsappIcon },
]

export const Socials = () => (
  <ul className="socials">
    {socials.map((s) => (
      <li key={s.name}>
        <a href={s.href} target="_blank" rel="noreferrer">
          <HugeiconsIcon icon={s.icon} size={22} />
          <span><b>{s.name}</b><small>{s.note}</small></span>
        </a>
      </li>
    ))}
  </ul>
)

/** Fades its content up the first time it is scrolled into view. */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

const letters = 'a अ α а அ ا あ 아 ಅ অ א ա ა አ అ അ અ ਅ '.repeat(8)
export const LetterBand = () => (
  <div className="band" aria-hidden="true"><div>{letters}</div><div>{letters}</div></div>
)

export function Footer() {
  const top = (e: MouseEvent<HTMLButtonElement>) => {
    const panel = e.currentTarget.closest('.panel')
    if (panel) panel.scrollTo({ top: 0, behavior: 'smooth' })
    else if (scroller.lenis) scroller.lenis.scrollTo(0)
    else window.scrollTo(0, 0)
  }
  return (
    <footer className="foot">
      <LetterBand />
      <Reveal className="foot-cta">
        <h2>{brand.tagline}</h2>
        <Link className="btn" to="/contact">Start a project</Link>
      </Reveal>
      <Reveal className="foot-grid">
        <div><h3>Explore</h3><Link to="/">Home</Link><Link to="/index">All work</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Services</h3>{services.map(([t]) => <span key={t}>{t}</span>)}</div>
        <div><h3>Follow us</h3><Socials /></div>
      </Reveal>
      <Reveal className="foot-stage"><p aria-hidden="true">{brand.name}</p></Reveal>
      <div className="foot-base">
        <small>© {Math.max(2027, new Date().getFullYear())} {brand.name}. All rights reserved.</small>
        <button onClick={top}>Back to top <ArrowUp size={14} /></button>
      </div>
    </footer>
  )
}
