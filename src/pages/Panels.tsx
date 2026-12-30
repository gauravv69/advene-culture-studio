import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { X } from 'lucide-react'
import { brand, services, works } from '../data/site'
import { Footer, LetterBand, Reveal, Socials } from '../components/Footer'
import ProfileCard from '../components/reactbits/ProfileCard'

function Panel({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const go = useNavigate()
  useEffect(() => {
    document.title = `${title} | ${brand.name}`
    const ctx = gsap.context(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from(ref.current, { autoAlpha: 0, duration: 0.4 })
      gsap.from('.fly', { xPercent: 45, rotateY: -55, scale: 0.55, duration: 1, ease: 'expo.out' })
      gsap.from('.rise > *', { y: 28, autoAlpha: 0, stagger: 0.06, delay: 0.2, ease: 'power3.out' })
    }, ref)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && go('/')
    addEventListener('keydown', key)
    ref.current?.focus()
    return () => { ctx.revert(); removeEventListener('keydown', key) }
  }, [title, go])
  return (
    <main ref={ref} tabIndex={-1} className="panel" data-lenis-prevent>
      <Link to="/" className="close" aria-label="Close and return to the gallery"><X /></Link>
      {children}
    </main>
  )
}

export function Work() {
  const { id } = useParams()
  const i = works.findIndex((w) => w.id === id)
  const w = i >= 0 ? works[i] : null
  const [active, setActive] = useState(0)

  useEffect(() => { setActive(0) }, [id])
  useEffect(() => {
    if (!w?.gallery || w.gallery.length <= 1) return
    const t = setInterval(() => setActive((v) => (v + 1) % w.gallery!.length), 2500)
    return () => clearInterval(t)
  }, [w])

  if (!w) return <NotFound />
  const next = works[(i + 1) % works.length]
  const current = w.gallery?.length ? w.gallery[active % w.gallery.length] : w.image
  return (
    <Panel key={w.id} title={w.title}>
      <div className="split">
        <img className="fly work-hero-img" src={current} alt={`${w.title}, ${w.category.toLowerCase()} photography`} />
        <div className="rise">
          <h1>{w.title}</h1>
          <p>{w.text}</p>
          <dl><dt>Category</dt><dd>{w.category}</dd></dl>
          <a className="btn" href={brand.instagram} target="_blank" rel="noreferrer">View on Instagram</a>
          <Link className="next" to={`/work/${next.id}`}>Next piece: {next.title}</Link>
        </div>
      </div>
      {w.gallery && w.gallery.length > 0 && (
        <div className="work-gallery">
          {w.gallery.map((src, idx) => (
            <button key={src} type="button" className={idx === active ? 'active' : ''} onClick={() => setActive(idx)} aria-label={`View ${w.title} ${idx + 1}`}>
              <img src={src} alt={`${w.title} ${idx + 1}`} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </Panel>
  )
}

export const WorkIndex = () => (
  <Panel title="Work">
    <div className="rise wrap"><h1>Work</h1>
      {works.map((w) => <Link key={w.id} to={`/work/${w.id}`} className="row"><span>{w.title}</span><small>{w.category}</small></Link>)}
    </div>
  </Panel>
)

export function About({ dark }: { dark: boolean }) {
  const go = useNavigate()
  return (
    <Panel title="About">
      <div className="lit rise">
        <small>About us</small>
        <h1>{brand.tagline}</h1>
        <p>{brand.about}</p>
      </div>
      <LetterBand />
      <Reveal className="duo">
        <div>
          <h2>The people behind it</h2>
          <p>{brand.founder}</p>
          <p>{brand.intro}</p>
        </div>
        <ProfileCard name="Adwaita Patil" title="Founder, media strategist" handle="adveneculture" status="Advene Culture"
          avatarUrl="/img/about-perfil-02.webp" theme={dark ? 'dark' : 'light'} onContactClick={() => go('/contact')} />
      </Reveal>
      <div className="wide">
        <h2>What we do</h2>
        {services.map(([t, d], i) => (
          <Reveal key={t} className="service"><small>0{i + 1}</small><h3>{t}</h3><p>{d}</p></Reveal>
        ))}
      </div>
      <Footer />
    </Panel>
  )
}

export function Contact() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const msg = `Hi Advene Culture, I'm ${d.get('name')} (${d.get('email')}).\nI'm interested in: ${d.get('service')}\n${d.get('message')}`
    window.open(`${brand.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }
  return (
    <Panel title="Contact">
      <div className="lit rise">
        <small>Contact us</small>
        <h1>Let’s tell your story.</h1>
        <p>Have a project in mind, or just want to say hi? Drop us a message.</p>
      </div>
      <div className="duo contact rise">
        <div>
          <h2>Reach us directly</h2>
          <Socials />
        </div>
        <form onSubmit={send}>
          <fieldset>
            <legend>I’m interested in</legend>
            {services.map(([t], i) => <label key={t} className="chip"><input type="radio" name="service" value={t} defaultChecked={i === 0} /><span>{t}</span></label>)}
          </fieldset>
          <label className="field">Your name<input name="name" required autoComplete="name" /></label>
          <label className="field">Email address<input name="email" type="email" required autoComplete="email" /></label>
          <label className="field">Tell us about it<textarea name="message" rows={3} required /></label>
          <button className="btn">Continue to WhatsApp</button>
          <small>Opens WhatsApp with your message ready to send.</small>
        </form>
      </div>
      <Footer />
    </Panel>
  )
}

export const NotFound = () => (
  <Panel title="Page not found"><div className="rise wrap"><h1>Page not found</h1><Link className="btn" to="/">Return to the gallery</Link></div></Panel>
)
