import { clients, sampleClients } from '../data/site'

export function Clients({ dark: _dark }: { dark: boolean }) {
  const loop = [...clients, ...clients]
  return (
    <section className="clients-marquee" aria-label="Clients">
      <div className="cm-head">
        <h2>Our clients</h2>
        {sampleClients && <small>Sample layout. Client names coming soon.</small>}
      </div>
      <div className="cm-viewport">
        <div className="cm-track">
          {loop.map((c, i) => (
            <article key={`${c.name}-${i}`} className="cm-card">
              <div className="cm-media">
                <img src={c.image} alt={c.name} loading="lazy" />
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

