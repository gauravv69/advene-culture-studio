import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'
import Hero from './components/Hero'
import Near from './components/Near'
import { About as AboutSection, Team } from './sections/Story'
import { Motion } from './sections/Motion'
import { Clients } from './sections/Clients'
import { Footer } from './components/Footer'
import { HERO, scroller, useSmoothScroll } from './lib/scroll'
import { brand, flyers, works } from './data/site'

// three.js, ogl and the inner pages are separate downloads, fetched only when needed
const Corridor = lazy(() => import('./components/Corridor'))
const Flyers = lazy(() => import('./sections/Flyers'))
const pages = () => import('./pages/Panels')
const About = lazy(() => pages().then((m) => ({ default: m.About })))
const Contact = lazy(() => pages().then((m) => ({ default: m.Contact })))
const NotFound = lazy(() => pages().then((m) => ({ default: m.NotFound })))
const Work = lazy(() => pages().then((m) => ({ default: m.Work })))
const WorkIndex = lazy(() => pages().then((m) => ({ default: m.WorkIndex })))

export default function App() {
  const [dark, setDark] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hideHeader, setHideHeader] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const { pathname } = useLocation()
  const go = useNavigate()
  const home = pathname === '/'
  useSmoothScroll(!home)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])
  useEffect(() => { setMenuOpen(false); setHideHeader(false) }, [pathname])
  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < 60) {
        setHideHeader(false)
      } else if (y - lastY > 6) {
        setHideHeader(true)
      } else if (lastY - y > 6) {
        setHideHeader(false)
      }
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // the boot screen is plain HTML, so it shows before any script has loaded
    // 5600ms = 4 full 1.4s cycles so "A" stays for >5s and ends back on "A"
    const boot = document.getElementById('boot')
    const t = setTimeout(() => { boot?.classList.add('done'); setTimeout(() => boot?.remove(), 700) }, Math.max(0, 5600 - performance.now()))
    return () => clearTimeout(t)
  }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => {
    document.body.style.overflow = home && !menuOpen ? '' : 'hidden'
    if (home) document.title = brand.name
  }, [home, menuOpen])

  const dateLabel = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const timeLabel = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  const goTop = () => (scroller.lenis ? scroller.lenis.scrollTo(0, { force: true }) : scrollTo(0, 0))

  return (
    <>
      <div style={{ height: `${HERO * 100}vh` }} />
      <main>
        <AboutSection />
        <Team dark={dark} />
        <Motion />
        <Near height={`${works.length * 100}vh`}><Corridor dark={dark} paused={!home} onOpen={(id) => go(`/work/${id}`)} onLoaded={() => {}} /></Near>
        <Near height={`${100 + (flyers.length || works.length) * 40}vh`}><Flyers /></Near>
        <Clients dark={dark} />
        <Footer />
      </main>
      <Hero />
      <header className={`${home ? 'home' : ''}${menuOpen ? ' menu-open' : ''}${hideHeader ? ' m-hide' : ''}`.trim()}>
        <Link to="/" className="logo" onClick={goTop}><b>{brand.name}</b><small>{brand.tagline}</small></Link>
        <div className="m-clock" aria-hidden="true">
          <span>{dateLabel}</span>
          <i className="m-hex" />
          <span>{timeLabel}</span>
        </div>
        <button type="button" className="m-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav>
          <button onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <Moon size={14} /> : <Sun size={14} />}</button>
          <Link to="/index">Work <sup>{works.length}</sup></Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      <div className={`m-menu${menuOpen ? ' open' : ''}`} role="dialog" aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        <div className="m-links">
          <Link to="/" tabIndex={menuOpen ? 0 : -1} onClick={() => { setMenuOpen(false); goTop() }}>
            <span>HOME</span>
            <small>{'{ Our creative headquarters }'}</small>
          </Link>
          <Link to="/about" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
            <span>ABOUT</span>
            <small>{'{ The brains behind the madness }'}</small>
          </Link>
          <Link to="/index" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
            <span>WORK</span>
            <small>{'{ Stuff we’re proud of }'}</small>
          </Link>
          <Link to="/contact" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
            <span>CONTACT</span>
            <small>{'{ Your move. We are listening }'}</small>
          </Link>
        </div>
        <div className="m-foot">
          <a href={brand.instagram} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>[ INSTAGRAM ]</a>
          <button type="button" tabIndex={menuOpen ? 0 : -1} onClick={() => setDark(!dark)}>{dark ? 'LIGHT' : 'DARK'}</button>
          <a href={brand.whatsapp} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>[ WHATSAPP ]</a>
        </div>
      </div>
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={null} />
        <Route path="/index" element={<WorkIndex />} />
        <Route path="/work/:id" element={<Work />} />
        <Route path="/about" element={<About dark={dark} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
    </>
  )
}
