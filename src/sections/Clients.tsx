import { useRef, useState } from 'react'
import CardSwap, { CardSwapHandle } from '../components/reactbits/CardSwap'
import { clients, sampleClients } from '../data/site'
import { useScrub } from '../lib/scroll'

const items = clients.map((c) => ({ title: `${c.name} · ${c.work}`, image: c.image }))

export function Clients({ dark }: { dark: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const deck = useRef<CardSwapHandle>(null)
  const at = useRef(0)
  const [active, setActive] = useState(0)
  useScrub(ref, (p) => {
    const next = Math.round(p * (clients.length - 1))
    if (next === at.current) return
    for (; at.current !== next; at.current += Math.sign(next - at.current)) {
      if (next > at.current) deck.current?.next()
      else deck.current?.prev()
    }
    setActive(next)
  })
  return (
    <section ref={ref} style={{ height: `${clients.length * 75}vh` }} aria-label="Clients">
      <div className="stick clients">
        <div>
          <h2>Our clients</h2>
          {sampleClients && <small>Sample layout. Client names coming soon.</small>}
          <ol>
            {clients.map((c, i) => (
              <li key={c.name} aria-current={i === active}><b>{c.name}</b><span>{c.work}</span>{i === active && <p>{c.detail}</p>}</li>
            ))}
          </ol>
        </div>
        <div className="deck">
          <CardSwap ref={deck} items={items} autoplay={false} draggable={false} width={420} height={310} theme={dark ? 'dark' : 'light'} />
        </div>
      </div>
    </section>
  )
}

