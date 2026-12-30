import { useRef } from 'react'
import FlexCarousel from '../components/reactbits/FlexCarousel'
import { useScrub } from '../lib/scroll'
import { resultsReviews } from '../data/site'

export default function Flyers() {
  const ref = useRef<HTMLElement>(null)
  const at = useRef(0)
  // FlexCarousel has no position prop, so scrolling steps it through its own arrow-key controls.
  useScrub(ref, (p) => {
    const next = Math.round(p * (resultsReviews.length - 1))
    const el = ref.current?.querySelector('.flex-carousel')
    for (; el && at.current !== next; at.current += Math.sign(next - at.current)) {
      el.dispatchEvent(new KeyboardEvent('keydown', { key: next > at.current ? 'ArrowRight' : 'ArrowLeft' }))
    }
  })
  return (
    <section ref={ref} style={{ height: `${100 + resultsReviews.length * 40}vh` }} aria-label="Results and reviews">
      <div className="stick flyers">
        <h2>Results & reviews</h2>
        <div><FlexCarousel items={resultsReviews.map((a) => ({ ...a, alt: a.title }))} preset="liquid" intro="rise" cardHeight={innerWidth < 700 ? 0.34 : 0.55} gap={12} squeeze={0.2} captureWheel={false} /></div>
      </div>
    </section>
  )
}
