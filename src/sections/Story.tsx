import { useRef } from 'react'
import CardSwap, { Card, CardSwapHandle } from '../components/reactbits/CardSwap'
import ProfileCard from '../components/reactbits/ProfileCard'
import { brand, crew, services } from '../data/site'
import { useScrub } from '../lib/scroll'

export function About() {
  const ref = useRef<HTMLElement>(null)
  const words = brand.about.split(' ')
  useScrub(ref, (p) => {
    ref.current?.querySelectorAll<HTMLElement>('.word').forEach((el, i) => {
      el.style.opacity = String(Math.min(1, Math.max(0.12, p * words.length - i)))
    })
  })
  return (
    <section ref={ref} className="about" aria-label="About us">
      <div className="stick center">
        <h2>About us</h2>
        <p className="big">{words.map((w, i) => <span key={i} className="word">{w} </span>)}</p>
      </div>
    </section>
  )
}

const monogram = (name: string) => `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#2b2933"/><text x="200" y="245" font-family="sans-serif" font-size="130" font-weight="700" fill="#f5f5f2" text-anchor="middle">${name.split(' ').map((w) => w[0]).join('')}</text></svg>`,
)}`

// The text stays put while scrolling swaps the crew cards beside it.
export function Team({ dark }: { dark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const deck = useRef<CardSwapHandle>(null)
  const at = useRef(0)
  useScrub(ref, (p) => {
    const next = Math.round(p * (crew.length - 1))
    for (; at.current !== next; at.current += Math.sign(next - at.current)) {
      if (next > at.current) deck.current?.next()
      else deck.current?.prev()
    }
  })
  return (
    <section ref={ref} className="who" style={{ height: `${crew.length * 75}vh` }} aria-label="Who we are">
      <div className="stick">
        <div>
          <h2>Who we are</h2>
          <p>{brand.intro}</p>
          <p>{brand.founder}</p>
          <ul>{services.map(([t]) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="deck">
          <CardSwap ref={deck} autoplay={false} draggable={false} width={340} height={496} cardDistance={44} verticalDistance={42} theme={dark ? 'dark' : 'light'}>
            {crew.map((c, i) => {
              const avatar = c.photo || monogram(c.name)
              return (
                <Card key={c.name} style={{ background: 'transparent', border: 'none', boxShadow: 'none', padding: 0 }}>
                  <ProfileCard
                    name={c.name}
                    title={c.alias}
                    handle={c.role}
                    status={`${String(i + 1).padStart(2, '0')} / THE CREW`}
                    contactText="Contact"
                    avatarUrl={avatar}
                    holo={0.8}
                    glare={0.5}
                    tiltStrength={12}
                    parallax={8}
                    radius={16}
                    enableTilt
                    intro
                    showUserInfo
                    enableMobileTilt={false}
                    theme={dark ? 'dark' : 'light'}
                    onContactClick={() => window.open(brand.whatsapp, '_blank', 'noopener,noreferrer')}
                  />
                </Card>
              )
            })}
          </CardSwap>
        </div>
      </div>
    </section>
  )
}
