import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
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
  const { pathname } = useLocation()
  const go = useNavigate()
  const home = pathname === '/'
  useSmoothScroll(!home)

  useEffect(() => {
    // the boot screen is plain HTML, so it shows before any script has loaded
    const boot = document.getElementById('boot')
    const t = setTimeout(() => { boot?.classList.add('done'); setTimeout(() => boot?.remove(), 700) }, Math.max(0, 900 - performance.now()))
    return () => clearTimeout(t)
  }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => {
    document.body.style.overflow = home ? '' : 'hidden'
    if (home) document.title = brand.name
  }, [home])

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
      <header className={home ? 'home' : ''}>
        <Link to="/" className="logo" onClick={() => (scroller.lenis ? scroller.lenis.scrollTo(0, { force: true }) : scrollTo(0, 0))}><b>{brand.name}</b><small>{brand.tagline}</small></Link>
        <nav>
          <button onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <Moon size={14} /> : <Sun size={14} />}</button>
          <Link to="/index">Work <sup>{works.length}</sup></Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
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
